import { Fragment } from "react";

/**
 * Accessible word-splitting heading.
 * Each word is wrapped in a mask so GSAP can slide it into view.
 * Screen readers receive the full string through aria-label.
 */
export default function SplitText({
  text,
  as: Tag = "h2",
  className = "",
  id,
}) {
  const lines = String(text).split("\n");
  return (
    <Tag
      id={id}
      className={`split ${className}`}
      data-split
      aria-label={text.replace(/\n/g, " ")}
    >
      {lines.map((line, lineIndex) => {
        const words = line.split(" ");
        return (
          <span className="split-line" key={`${line}-${lineIndex}`} aria-hidden="true">
            {words.map((word, wordIndex) => (
              <Fragment key={`${word}-${wordIndex}`}>
                <span className="split-word">
                  <span className="split-inner">{word}</span>
                </span>
                {wordIndex < words.length - 1 ? " " : ""}
              </Fragment>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}
