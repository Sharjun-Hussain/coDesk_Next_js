import { Fragment } from "react";

/** Section heading. "\n" in `text` starts a new line. */
export default function SplitText({ text, as: Tag = "h2", className = "", id }) {
  return (
    <Tag id={id} className={className} data-reveal>
      {String(text)
        .split("\n")
        .map((line, index) => (
          <Fragment key={line}>
            {index > 0 && " "}
            <span className="title-line">{line}</span>
          </Fragment>
        ))}
    </Tag>
  );
}
