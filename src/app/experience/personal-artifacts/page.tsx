import type { Metadata } from "next";
import SiteNav, { PageHero } from "@/components/SiteNav";
import ArtifactWall from "./ArtifactWall";

export const metadata: Metadata = {
  title: "Personal Artifacts — Mathias Becerra",
  description: "A collage of posters, prints, reels, class builds and keepsakes by Mathias Becerra: the work behind the MATHBECSAN story.",
};

export default function PersonalArtifactsPage() {
  return (
    <main style={{ background: "var(--ink)", minHeight: "100vh" }}>
      <SiteNav current="Projects" />
      <PageHero
        eyebrow="Field"
        title="Personal Artifacts"
        intro="Posters, prints, reels, class builds and keepsakes: the pieces behind the MATHBECSAN story that don't have a full case study yet."
        accent="var(--cream)"
        crumbs={[{ label: "Projects", href: "/projects" }, { label: "Personal Artifacts" }]}
      />
      <ArtifactWall />
    </main>
  );
}
