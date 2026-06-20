import PageHeader from './PageHeader';

export default function ComingSoon({ title, subtitle, icon: Icon }) {
  return (
    <div>
      <PageHeader title={title} subtitle={subtitle} />
      <div className="bg-app-card border border-app-border rounded-2xl p-12 flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 flex items-center justify-center mb-4">
          <Icon size={26} className="text-violet-400" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-1">This module is in progress</h3>
        <p className="text-app-muted max-w-md">
          {title} isn't wired up yet in this build. It's already in the nav and routing, so
          dropping in the real feature later is a drop-in, not a rebuild.
        </p>
      </div>
    </div>
  );
}
