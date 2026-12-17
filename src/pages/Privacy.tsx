import { useEffect } from "react";
import { site } from "../config";

// TODO: have this policy reviewed before launch. It's a plain-language starting point, not legal advice.
export default function Privacy() {
  useEffect(() => {
    document.title = "Privacy Policy | Avenir Uni";
  }, []);

  return (
    <section className="bg-white pt-32 pb-20 sm:pt-40">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-xs font-extrabold tracking-[0.16em] text-teal-dark uppercase">Legal</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-navy">Privacy Policy</h1>
        <div className="mt-8 space-y-6 leading-relaxed [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy">
          <p>This page explains what information {site.name} collects through this website and how we use it.</p>
          <h2>What we collect</h2>
          <p>
            When you fill in the consultation form we collect your name, WhatsApp number, city, last qualification,
            program level, preferred intake and any message you choose to send.
          </p>
          <h2>How we use it</h2>
          <p>
            We use your details only to contact you about studying in Malaysia, mainly on WhatsApp, as you agreed on
            the form. We do not sell your information.
          </p>
          <h2>Services we use</h2>
          <p>
            Form submissions are processed by our form provider. If analytics are enabled we use Google Analytics and
            the Meta Pixel to understand how visitors use the site.
          </p>
          <h2>Your choices</h2>
          <p>
            You can ask us to update or delete your information at any time by contacting us at {site.email} or on
            WhatsApp at {site.whatsappDisplay}.
          </p>
          <p className="text-sm text-ink/80">Last updated: [DATE]</p>
        </div>
      </div>
    </section>
  );
}
