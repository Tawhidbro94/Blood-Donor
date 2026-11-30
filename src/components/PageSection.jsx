import { useEffect } from "react";

// Reusable page wrapper: takes a title prop and any children
export default function PageSection({ title, children }) {
  useEffect(() => {
    document.title = `${title} | Blood Donor`;
  }, [title]);

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">{title}</h1>
      {children}
    </section>
  );
}
