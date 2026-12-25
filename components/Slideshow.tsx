"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Img } from "@/content/projects";

export default function Slideshow({ slides }: { slides: Img[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="slides" aria-hidden="true">
      {slides.map((s, i) => {
        // Only load the current slide and the one after it.
        const near = i <= index + 1;
        return (
          <div key={s.src} className={i === index ? "slide active" : "slide"}>
            {near && <Image src={s.src} alt="" fill sizes="100vw" preload={i === 0} />}
          </div>
        );
      })}
    </div>
  );
}
