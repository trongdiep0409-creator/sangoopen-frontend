"use client";

import { useState } from "react";

export default function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <div className="faq-item" key={item.q}>
          <button className="faq-q" onClick={() => setOpen(open === index ? -1 : index)}>
            <span>{item.q}</span>
            <span>{open === index ? "−" : "+"}</span>
          </button>
          {open === index && <div className="faq-a">{item.a}</div>}
        </div>
      ))}
    </div>
  );
}
