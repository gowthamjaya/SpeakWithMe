export default function PageHeader({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl lg:text-3xl font-bold text-white">{title}</h1>
      {subtitle && <p className="text-app-muted mt-1">{subtitle}</p>}
    </div>
  );
}
