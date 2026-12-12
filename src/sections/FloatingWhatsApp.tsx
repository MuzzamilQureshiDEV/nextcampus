import { ExpandButton } from "../components/ui/ExpandButton";
import { WhatsAppIcon } from "../components/ui/BrandIcons";
import { waLink } from "../lib/whatsapp";
import { track } from "../lib/analytics";

export function FloatingWhatsApp() {
  return (
    <div
      className="fixed right-4 z-40 sm:right-6"
      style={{ bottom: "max(1rem, calc(env(safe-area-inset-bottom) + 0.75rem))" }}
    >
      <ExpandButton
        tone="whatsapp"
        size={56}
        href={waLink()}
        external
        label="Chat on WhatsApp"
        onClick={() => track("contact_whatsapp", { location: "floating" })}
        icon={<WhatsAppIcon className="h-7 w-7" />}
      />
    </div>
  );
}
