import type { Metadata } from "next";
import BauhausScrollOrnament from "@/components/BauhausScrollOrnament";
import SiteNav from "@/components/SiteNav";
import BlogMarquee from "@/components/BlogMarquee";

export const metadata: Metadata = { title: "Blog — Mathias Becerra" };

export default function BlogPage() {
  return (
    <main style={{ background: "#fff", minHeight: "100vh" }}>
      <SiteNav current="Blog" />
      <div className="below-site-nav">
        <BlogMarquee />
      </div>
      <BauhausScrollOrnament showAfter={0} hideOnMobile />
    </main>
  );
}
