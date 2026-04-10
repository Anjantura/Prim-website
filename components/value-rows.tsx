type ValueItem = {
  title: string;
  body: string;
};

type ValueRowsProps = {
  items: ValueItem[];
};

export function ValueRows({ items }: ValueRowsProps) {
  return (
    <div className="value-rows">
      {items.map((item) => (
        <article key={item.title} className="value-row">
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </article>
      ))}
    </div>
  );
}
