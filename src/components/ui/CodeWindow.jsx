const CodeWindow = ({ title = 'developer.js', avatar, lines = [] }) => (
  <div className="w-full max-w-md rounded-xl overflow-hidden border border-slate-700/80 bg-slate-900/90 shadow-2xl backdrop-blur">
    <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-700/60 bg-slate-800/60">
      <span className="w-3 h-3 rounded-full bg-rose-500/80" />
      <span className="w-3 h-3 rounded-full bg-amber-500/80" />
      <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
      <div className="flex items-center gap-2 ml-3 min-w-0">
        {avatar && (
          <img src={avatar} alt="" className="w-5 h-5 rounded-full object-cover flex-shrink-0" />
        )}
        <span className="text-xs text-slate-400 font-mono truncate">{title}</span>
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-[13px] leading-relaxed font-mono">
        <tbody>
          {lines.map((line, i) => (
            <tr key={i} className="hover:bg-slate-800/40">
              <td className="text-right pr-4 pl-4 text-slate-600 select-none w-10 align-top">
                {i + 1}
              </td>
              <td className="pr-4 whitespace-pre text-slate-300 align-top">{line}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default CodeWindow;
