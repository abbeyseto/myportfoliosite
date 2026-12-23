import React from "react";

type Props = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export default function SectionFrame({
  id,
  className = "",
  children,
}: Readonly<Props>) {
  return (
    <section id={id} className={`pf-section theme-surface ${className}`}>
      <div className="pf-section-inner">{children}</div>
    </section>
  );
}
