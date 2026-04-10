import Link from "next/link";

type FinalCtaProps = {
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function FinalCta({
  title,
  description,
  primaryHref = "/contact",
  primaryLabel = "Schedule a demo",
  secondaryHref = "/demo",
  secondaryLabel = "See the platform",
}: FinalCtaProps) {
  return (
    <section className="final-cta section">
      <div className="container--content final-cta__band">
        <div className="final-cta__copy">
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="button-row">
          <Link href={primaryHref} className="button button--primary">
            {primaryLabel}
          </Link>
          <Link href={secondaryHref} className="button button--secondary">
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
