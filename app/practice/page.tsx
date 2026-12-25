import type { Metadata } from "next";
import Page from "@/components/Page";
import ProjectGrid from "@/components/ProjectGrid";
import { practice } from "@/content/projects";

export const metadata: Metadata = { title: "Practice" };

export default function Practice() {
  return (
    <Page>
      <div className="prose">
        <h1>Practice</h1>
        <p>Professional experience across three practices in architecture and façade engineering: AECOM, TDO Architecture and Todd Architects.</p>
      </div>
      <ProjectGrid projects={practice} />
    </Page>
  );
}
