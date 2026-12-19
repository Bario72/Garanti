import Image from "next/image";

type Step = { title: string; text: string; img?: string; alt?: string };

export default function Steps({ items }: { items: Step[] }) {
  return (
    <div className="steps">
      {items.map((s, i) => (
        <div className="step" key={s.title}>
          <div className="step-no">{i + 1}</div>
          <div className={s.img ? "step-body has-img" : "step-body"}>
            <div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
            {s.img && (
              <Image
                className="step-img"
                src={s.img}
                alt={s.alt ?? s.title}
                width={800}
                height={600}
                sizes="(min-width: 768px) 240px, calc(100vw - 110px)"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
