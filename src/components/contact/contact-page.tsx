import { ContactHero } from "./contact-hero";
import { ContactMainSection } from "./contact-main";
import { ContactQuote } from "./contact-quote";

export function ContactPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_30%_15%,#2b1b42_0,#171028_45%,#100a1b_100%)] text-white">
      <main>
        <ContactHero />
        <ContactQuote />
        <ContactMainSection />
      </main>
    </div>
  );
}
