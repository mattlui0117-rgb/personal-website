import type { Metadata } from "next";
import Page from "@/components/Page";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <Page>
      <div className="prose about">
        <h1>About</h1>
        <p>Matthew Lui studied at the Architectural Association, Diploma (MArch), ARB/RIBA Part II, in Diploma 6 and Diploma 22. Matthew was nominated for the RSUA Bronze Medal.</p>
        <p>The work reveals a design sensibility drawn to speculative ideas, expressive structures and new forms of collective life, with an interest in combining technical resolution with thermal, visual and acoustic comfort.</p>
        <h2>Experience</h2>
        <p>AECOM, façade engineering<br />TDO Architecture, London<br />Todd Architects, Belfast</p>
        <h2>Contact</h2>
        <p><a className="more" href="mailto:mattlui0117@gmail.com">mattlui0117@gmail.com</a></p>
      </div>
    </Page>
  );
}
