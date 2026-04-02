export default function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-16">
      <p className="text-accent text-sm font-bold tracking-[0.2em] uppercase mb-2">{subtitle}</p>
      <h2 className="text-4xl font-extrabold text-white tracking-tighter">{title}</h2>
    </div>
  );
}