type ProofStripProps = {
  items: string[];
};

export function ProofStrip({ items }: ProofStripProps) {
  return (
    <section className="proof-strip">
      <div className="container--content proof-strip__row">
        {items.map((item) => (
          <div key={item} className="proof-strip__item">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
