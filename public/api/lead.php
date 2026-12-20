<?php
/**
 * Avenir Uni consultation form: emails each lead to LEAD_TO using the hosting server's mail().
 * Runs on Hostinger (PHP). The website POSTs JSON here from /src/lib/submit.ts.
 */

const LEAD_TO = 'admin@aveniruni.com';
const MAIL_FROM = 'admin@aveniruni.com';          // must be an address on this domain for SPF to pass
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

$subject = '=?UTF-8?B?' . base64_encode('New consultation request: ' . $lead['name']) . '?=';
$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    'From: Avenir Uni Website <' . MAIL_FROM . '>',
    'X-Mailer: AvenirUni-Lead',
]);

if (!mail(LEAD_TO, $subject, $body, $headers, '-f' . MAIL_FROM)) {
    error_log('[avenir-lead] mail() failed');
    respond(500, ['success' => false, 'message' => 'Could not send right now']);
}

respond(200, ['success' => true]);
