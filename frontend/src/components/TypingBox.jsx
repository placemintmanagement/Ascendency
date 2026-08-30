import React, { useEffect, useRef } from "react";

// Renders the passage character-by-character with live typing feedback.
export default function TypingBox({ passage, index, entries, active }) {
  const activeRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (activeRef.current && containerRef.current) {
      const el = activeRef.current;
      const c = containerRef.current;
      const top = el.offsetTop - c.offsetTop;
      if (top > c.scrollTop + c.clientHeight - 80 || top < c.scrollTop) {
        c.scrollTo({ top: top - 60, behavior: "smooth" });
      }
    }
  }, [index]);

  return (
    <div
      ref={containerRef}
      data-testid="typing-passage"
      className="relative max-h-[42vh] overflow-y-auto px-1 font-mono-hud text-2xl leading-[2.1] tracking-wide sm:text-[1.7rem]"
    >
      {passage.split("").map((char, i) => {
        let cls = "text-slate-600";
        let shake = "";
        if (i < index) {
          const entry = entries[i];
          cls = entry?.correct
            ? "text-avred-100"
            : "text-red-400 bg-red-500/20 rounded-sm";
          if (!entry?.correct) shake = "shake";
        } else if (i === index && active) {
          cls = "text-cream border-b-2 border-avred-400 caret-blink bg-avred-400/10";
        }
        return (
          <span
            key={i}
            ref={i === index ? activeRef : null}
            className={`${cls} ${shake} transition-colors duration-75`}
          >
            {char}
          </span>
        );
      })}
    </div>
  );
}
