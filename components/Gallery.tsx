"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/content/projects";

type Props = {
  rows: Img[][];
  /** "justified": each row fills the width at one height. "grid": three even columns. */
  layout?: "justified" | "grid";
  captions?: boolean;
  /** Load the first image right away (it is at the top of the page). */
  lead?: boolean;
};

export default function Gallery({ rows, layout = "justified", captions = false, lead = false }: Props) {
  const images = rows.flat();
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  const step = useCallback(
    (by: number) => setCurrent((c) => (c === null ? c : (c + by + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (current !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [current]);

  const active = current === null ? null : images[current];

  return (
    <>
      <div className={`gallery ${layout}`}>
        {rows.map((row, r) => {
          const total = row.reduce((sum, i) => sum + i.width / i.height, 0);
          return (
            <div className="row" key={r}>
              {row.map((image) => {
                const n = images.indexOf(image);
                const ratio = image.width / image.height;
                const share = layout === "grid" ? 33 : Math.ceil((ratio / total) * 100);
                return (
                  <figure key={image.src} style={layout === "justified" ? { flexGrow: ratio / total } : undefined}>
                    <button onClick={() => setCurrent(n)} aria-label={`View larger: ${image.alt}`}>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes={`(max-width: 700px) ${layout === "grid" ? 50 : 100}vw, ${share}vw`}
                        preload={lead && n === 0}
                      />
                    </button>
                    {captions && <figcaption>{image.alt}</figcaption>}
                  </figure>
                );
              })}
            </div>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Image viewer"
        onClose={() => setCurrent(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        {active && (
          <>
            <Image key={active.src} src={active.src} alt={active.alt} width={active.width} height={active.height} sizes="100vw" />
            <p>{active.alt}</p>
            <button className="close" onClick={() => dialog.current?.close()}>close</button>
            <button className="prev" aria-label="Previous image" onClick={() => step(-1)}>←</button>
            <button className="next" aria-label="Next image" onClick={() => step(1)}>→</button>
          </>
        )}
      </dialog>
    </>
  );
}
