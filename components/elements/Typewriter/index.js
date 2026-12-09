import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../../../hooks/useInView";

// Types each word, pauses, deletes it, then moves to the next one.
export default function Typewriter({ words, className = "" }) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (reduced) return undefined;
    const word = words[index % words.length];
    let delay = deleting ? 45 : 90;
    if (!deleting && text === word) delay = 1600;
    else if (deleting && text === "") delay = 300;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(
          deleting
            ? word.slice(0, text.length - 1)
            : word.slice(0, text.length + 1)
        );
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, reduced, words]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {reduced ? words[0] : text}
        <span className="inline-block w-[3px] h-[0.9em] ml-1 align-[-0.05em] bg-primary-red animate-blink" />
      </span>
    </span>
  );
}
