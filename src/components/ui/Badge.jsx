const Badge = ({ label, variant = 'default' }) => {
  const variants = {
    default: 'bg-slate-700/60 text-slate-300 border border-slate-600/50',
    blue: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
    green: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  };

  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${variants[variant]}`}
    >
      {label}
    </span>
  );
};

export default Badge;
