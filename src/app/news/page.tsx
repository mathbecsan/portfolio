import type { Metadata } from "next";
import BauhausScrollOrnament from "@/components/BauhausScrollOrnament";
import SiteNav from "@/components/SiteNav";
import NewsFeed from "@/components/NewsFeed";

export const metadata: Metadata = {
  title: "News — Mathias Becerra",
  description: "Awards, fellowships, programs and milestones from Mathias Becerra.",
};

export default function NewsPage() {
  return (
    <main style={{ background: "#0b0b0b", minHeight: "100vh" }}>
      <SiteNav current="News" />
      <NewsFeed />
      <BauhausScrollOrnament hideOnMobile />
    </main>
  );
}
