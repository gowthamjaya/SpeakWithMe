export default function EmptyState({ icon: Icon, title, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-10">
      <Icon size={36} className="text-app-muted/40 mb-4" />
      <p className="text-app-muted mb-5">{title}</p>
      {action}
    </div>
  );
}
