import React from "react";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  index?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  index,
}: Readonly<Props>) {
  const alignmentClass =
    align === "center" ? "text-center items-center" : "text-left";

  return (
    <div className={`pf-section-head ${alignmentClass}`}>
      <div className="pf-section-index">
        {index ? <span>{index}</span> : null}
        <span>{eyebrow}</span>
      </div>
      <h2 className="pf-section-title">{title}</h2>
      {description ? <p className="pf-section-desc">{description}</p> : null}
    </div>
  );
}
