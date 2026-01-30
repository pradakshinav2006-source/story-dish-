import React, { useEffect, useState } from "react";

export default function StaggeredText({ text, delay = 0, colors }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  return (
    <span className="inline-block">
      {text.split(" ").map((word, wIdx) => (
        <span key={wIdx} className="inline-block mr-1">
          {word.split("").map((char, cIdx) => (
            <span
              key={cIdx}
              className={`inline-block transition-all duration-500 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              } ${colors ? colors[wIdx] : ""}`}
              style={{ transitionDelay: `${cIdx * 50 + wIdx * 200}ms` }}
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
