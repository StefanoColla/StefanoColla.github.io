interface SectionTitleProps {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionTitle({
  number,
  eyebrow,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="section-title">
      <div className="section-eyebrow">
        <span>{number}</span>
        <span>{eyebrow}</span>
      </div>

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
}