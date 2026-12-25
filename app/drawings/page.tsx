import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import Page from "@/components/Page";
import { projects } from "@/content/projects";

export const metadata: Metadata = { title: "Drawings" };

// Captions (alt text) that mark an image as a drawing.
const DRAWING = /plan|section|elevation|axonometric|detail|map|build-up|envelope|signal/i;

export default function Drawings() {
  const drawings = projects
    .filter((p) => p.kind === "studio")
    .flatMap((p) => p.rows.flat())
    .filter((i) => DRAWING.test(i.alt) && i.width / i.height < 2.6 && !/model|counter/i.test(i.alt));
  return (
    <Page>
      <h1 className="sr-only">Drawings</h1>
      <Gallery layout="grid" rows={[drawings]} />
    </Page>
  );
}
