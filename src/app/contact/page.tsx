import type { Metadata } from "next";
import BauhausScrollOrnament from "@/components/BauhausScrollOrnament";
import SiteNav from "@/components/SiteNav";
import ContactHero from "@/components/ContactHero";
import ContactPostcard from "@/components/ContactPostcard";

export const metadata: Metadata = {
  title: "Contact — Mathias Becerra",
  description: "Send Mathias a postcard, book a call, or reach out by email.",
};

export default function ContactPage() {
  return (
    <main style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <SiteNav current="Contact" />
      <ContactHero />
      <ContactPostcard />
      <BauhausScrollOrnament hideOnMobile />
    </main>
  );
}
