import Link from "next/link";

type Props = {
  eyebrow?: string;
  title: string;
  desc?: string;
  href?: string;
  cta?: string;
};

export default function SectionHeading({ eyebrow, title, desc, href, cta }: Props) {
  return (
    <div className="section-head">
      <div className="copy">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2>{title}</h2>
        {desc && <p>{desc}</p>}
      </div>
      {href && cta && <Link href={href} className="btn light-ghost">{cta}</Link>}
    </div>
  );
}
