import Link from "next/link";
import Logo from "@/components/Logo";
import Slideshow from "@/components/Slideshow";
import { slides } from "@/content/projects";

export default function Home() {
  return (
    <main className="home">
      <Slideshow slides={slides} />
      <div className="home-content">
        <h1><Logo /></h1>
        <div>
          <p>Space • Architecture • Community</p>
          <Link href="/works" className="enter">Enter</Link>
        </div>
        <a href="mailto:mattlui0117@gmail.com">Contact</a>
      </div>
    </main>
  );
}
