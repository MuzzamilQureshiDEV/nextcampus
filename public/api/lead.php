<?php
/**
 * Avenir Uni consultation form: emails each lead to LEAD_TO.
 * Sends through the mailbox over SMTP when smtp-config.php has its password (see smtp-config.example.php),
 * otherwise falls back to the server's mail().
 * Runs on Hostinger (PHP). The website POSTs JSON here from /src/lib/submit.ts.
 */

const LEAD_TO = 'admin@aveniruni.com';
const MAIL_FROM = 'admin@aveniruni.com';          // the mailbox that sends (and receives) the leads
const ALLOWED_ORIGINS = ['https://aveniruni.com', 'https://www.aveniruni.com'];
const RATE_LIMIT = 5;                             // submissions per IP ...
const RATE_WINDOW = 600;                          // ... per 10 minutes

const FIELDS = [                                  // key => [label, max length]
    'name'            => ['Name', 80],
    'whatsapp'        => ['WhatsApp', 30],
    'city'            => ['City', 100],
    'qualification'   => ['Last qualification', 100],
    'programLevel'    => ['Program level', 100],
    'intake'          => ['Preferred intake', 100],
    'university'      => ['University', 150],
    'message'         => ['Message', 1000],
    'consentWhatsApp' => ['Agreed to WhatsApp contact', 10],
    'page'            => ['Page', 300],
];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function respond(int $code, array $body): void
{
    http_response_code($code);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['success' => false, 'message' => 'Method not allowed']);
}

// Only accept submissions sent from the website itself.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!in_array($origin, ALLOWED_ORIGINS, true)) {
    respond(403, ['success' => false, 'message' => 'Forbidden']);
}

$raw = file_get_contents('php://input', false, null, 0, 16384);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    respond(400, ['success' => false, 'message' => 'Invalid request']);
}

// Honeypot: bots fill every field; pretend success and send nothing.
if (!empty($data['nc_trap_x7'])) {
    respond(200, ['success' => true]);
}

// Clean and validate every field: plain strings, trimmed, no control characters, length-capped.
$lead = [];
foreach (FIELDS as $key => [$label, $max]) {
    $value = $data[$key] ?? '';
    if (!is_string($value)) {
        respond(400, ['success' => false, 'message' => 'Invalid request']);
    }
    $value = trim(preg_replace('/[^\P{C}\n]/u', '', $value) ?? '');
    if ($key !== 'message') {
        $value = preg_replace('/\s+/u', ' ', $value);
    }
    if (mb_strlen($value) > $max) {
        respond(400, ['success' => false, 'message' => 'Invalid request']);
    }
    $lead[$key] = $value;
}
if (mb_strlen($lead['name']) < 2 || !preg_match('/^\+?[0-9 ()-]{7,30}$/', $lead['whatsapp'])) {
    respond(422, ['success' => false, 'message' => 'Please check your name and WhatsApp number']);
}

// Simple per-IP rate limit, stored outside the web root.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$bucket = sys_get_temp_dir() . '/avenir_lead_' . hash('sha256', $ip);
$now = time();
$hits = array_filter(
    is_file($bucket) ? (array) json_decode((string) file_get_contents($bucket), true) : [],
    static fn ($t) => is_int($t) && $t > $now - RATE_WINDOW
);
if (count($hits) >= RATE_LIMIT) {
    respond(429, ['success' => false, 'message' => 'Too many requests, please try again later']);
}
$hits[] = $now;
file_put_contents($bucket, json_encode(array_values($hits)), LOCK_EX);

// Build the email.
$rows = '';
foreach (FIELDS as $key => [$label]) {
    if ($lead[$key] === '') {
        continue;
    }
    $rows .= '<tr><th align="left" style="padding:8px 12px;background:#f6f8fb;border:1px solid #e2e8f0;white-space:nowrap">'
        . htmlspecialchars($label) . '</th><td style="padding:8px 12px;border:1px solid #e2e8f0">'
        . nl2br(htmlspecialchars($lead[$key])) . '</td></tr>';
}
$when = (new DateTime('now', new DateTimeZone('Asia/Karachi')))->format('D, d M Y, g:i A') . ' (PKT)';
$waDigits = preg_replace('/\D/', '', $lead['whatsapp']);
$body = '<!doctype html><html><body style="font-family:Arial,sans-serif;color:#0b2545">'
    . '<h2 style="margin:0 0 12px">New consultation request</h2>'
    . '<table cellspacing="0" style="border-collapse:collapse;font-size:14px">' . $rows
    . '<tr><th align="left" style="padding:8px 12px;background:#f6f8fb;border:1px solid #e2e8f0">Submitted</th>'
    . '<td style="padding:8px 12px;border:1px solid #e2e8f0">' . htmlspecialchars($when) . '</td></tr></table>'
    . '<p style="margin-top:16px"><a href="https://wa.me/' . $waDigits . '" style="color:#0b7373;font-weight:bold">Reply on WhatsApp</a></p>'
    . '</body></html>';

$text = "New consultation request\n\n";
foreach (FIELDS as $key => [$label]) {
    if ($lead[$key] !== '') {
        $text .= $label . ': ' . $lead[$key] . "\n";
    }
}
$text .= 'Submitted: ' . $when . "\n\nReply on WhatsApp: https://wa.me/" . $waDigits . "\n";

$subject = 'New consultation request: ' . $lead['name'];

$config = is_file(__DIR__ . '/smtp-config.php') ? include __DIR__ . '/smtp-config.php' : null;
if (is_array($config) && !empty($config['password'])) {
    // Preferred: drop the lead straight into the inbox; if IMAP is unavailable, send it over SMTP.
    $error = imap_deliver($config, MAIL_FROM, LEAD_TO, $subject, $text, $body);
    if ($error !== null) {
        error_log('[avenir-lead] ' . $error . ', trying SMTP');
        $error = smtp_send($config, MAIL_FROM, LEAD_TO, $subject, $text, $body);
    }
    if ($error !== null) {
        error_log('[avenir-lead] SMTP failed: ' . $error);
        respond(502, ['success' => false, 'message' => 'Could not send right now']);
    }
} else {
    // Fallback when no mailbox password is configured: the server's mail(), which may land in spam.
    $headers = implode("\r\n", [
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'From: Avenir Uni Website <' . MAIL_FROM . '>',
    ]);
    if (!mail(LEAD_TO, encode_header($subject), $body, $headers, '-f' . MAIL_FROM)) {
        error_log('[avenir-lead] mail() failed');
        respond(500, ['success' => false, 'message' => 'Could not send right now']);
    }
}

respond(200, ['success' => true]);

function encode_header(string $text): string
{
    return '=?UTF-8?B?' . base64_encode($text) . '?=';
}

/** Minimal SMTP client (implicit TLS, AUTH LOGIN). Returns null on success, or the error. */
function smtp_send(array $cfg, string $from, string $to, string $subject, string $text, string $html): ?string
{
    $host = $cfg['host'] ?? 'smtp.hostinger.com';
    $port = (int) ($cfg['port'] ?? 465);
    $sock = @stream_socket_client("ssl://$host:$port", $errno, $errstr, 15);
    if (!$sock) {
        return "connect: $errstr ($errno)";
    }
    stream_set_timeout($sock, 15);

    $read = static function () use ($sock): string {
        $out = '';
        while (($line = fgets($sock, 1024)) !== false) {
            $out .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') {
                break;
            }
        }
        return $out;
    };
    $cmd = static function (?string $line, int $expect) use ($sock, $read): ?string {
        if ($line !== null) {
            fwrite($sock, $line . "\r\n");
        }
        $reply = $read();
        return (int) substr($reply, 0, 3) === $expect ? null : trim($reply);
    };

    $domain = substr(strrchr($from, '@'), 1);
    $message = preg_replace('/^\./m', '..', build_message($from, $to, $subject, $text, $html));

    $steps = [
        [null, 220],
        ["EHLO $domain", 250],
        ['AUTH LOGIN', 334],
        [base64_encode($cfg['username']), 334],
        [base64_encode($cfg['password']), 235],
        ["MAIL FROM:<$from>", 250],
        ["RCPT TO:<$to>", 250],
        ['DATA', 354],
        [$message . "\r\n.", 250],
    ];
    foreach ($steps as $i => [$line, $expect]) {
        $err = $cmd($line, $expect);
        if ($err !== null) {
            fclose($sock);
            return ($i === 4 ? 'auth' : 'step ' . $i) . ': ' . $err;
        }
    }
    fwrite($sock, "QUIT\r\n");
    fclose($sock);
    return null;
}

/** The lead as a standard multipart/alternative email (plain text + HTML, quoted-printable). */
function build_message(string $from, string $to, string $subject, string $text, string $html): string
{
    $domain = substr(strrchr($from, '@'), 1);
    $boundary = 'b' . bin2hex(random_bytes(12));
    $qp = static fn (string $s): string => quoted_printable_encode(str_replace(["\r\n", "\n"], ["\n", "\r\n"], $s));
    $message = implode("\r\n", [
        'Date: ' . date('r'),
        "From: Avenir Uni Website <$from>",
        "To: <$to>",
        "Reply-To: <$from>",
        'Subject: ' . encode_header($subject),
        'Message-ID: <' . bin2hex(random_bytes(12)) . "@$domain>",
        'MIME-Version: 1.0',
        "Content-Type: multipart/alternative; boundary=\"$boundary\"",
        '',
        "--$boundary",
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: quoted-printable',
        '',
        $qp($text),
        "--$boundary",
        'Content-Type: text/html; charset=UTF-8',
        'Content-Transfer-Encoding: quoted-printable',
        '',
        $qp($html),
        "--$boundary--",
    ]);
    return $message;
}

/**
 * Puts the lead straight into the mailbox's INBOX (IMAP APPEND, logged in as the mailbox owner).
 * Mail sent from the shared web server's IP gets junked by the spam filter; this skips it. Returns null or the error.
 */
function imap_deliver(array $cfg, string $from, string $to, string $subject, string $text, string $html): ?string
{
    $host = $cfg['imap_host'] ?? 'imap.hostinger.com';
    $sock = @stream_socket_client("ssl://$host:993", $errno, $errstr, 15);
    if (!$sock) {
        return "imap connect: $errstr ($errno)";
    }
    stream_set_timeout($sock, 15);
    $tagged = static function (string $tag) use ($sock): string {
        $out = '';
        while (($line = fgets($sock, 2048)) !== false) {
            $out .= $line;
            if (strncmp($line, "$tag ", strlen($tag) + 1) === 0) {
                break;
            }
        }
        return $out;
    };
    $quote = static fn (string $s): string => '"' . addcslashes($s, '"\\') . '"';

    fgets($sock, 2048); // greeting
    fwrite($sock, 'a1 LOGIN ' . $quote($cfg['username']) . ' ' . $quote($cfg['password']) . "\r\n");
    if (!preg_match('/^a1 OK/m', $tagged('a1'))) {
        fclose($sock);
        return 'imap login failed';
    }
    $message = build_message($from, $to, $subject, $text, $html) . "\r\n";
    fwrite($sock, 'a2 APPEND INBOX {' . strlen($message) . "}\r\n");
    $cont = fgets($sock, 2048);
    if ($cont === false || $cont[0] !== '+') {
        fclose($sock);
        return 'imap append refused: ' . trim((string) $cont);
    }
    fwrite($sock, $message . "\r\n");
    $ok = preg_match('/^a2 OK/m', $tagged('a2'));
    fwrite($sock, "a3 LOGOUT\r\n");
    fclose($sock);
    return $ok ? null : 'imap append failed';
}
