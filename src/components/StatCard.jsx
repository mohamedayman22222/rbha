export function StatCard({ icon: Icon, label, value, iconBg, iconColor, delta, deltaDir }) {
  return (
    <div className="card stat-card fade-up">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <div className="stat-icon" style={{ background: iconBg, color: iconColor }}>
          <Icon size={18} />
        </div>
      </div>
      <div className="stat-value nums">{value}</div>
      {delta && <span className={`stat-delta ${deltaDir === 'down' ? 'delta-down' : 'delta-up'}`}>{delta}</span>}
    </div>
  );
}

export function MiniBarChart({ data, unit = '' }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 140, padding: '4px 4px 0' }}>
      {data.map((d) => (
        <div key={d.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 11, color: 'var(--text-faint)' }} className="nums">{d.value}{unit}</span>
          <div
            style={{
              width: '100%',
              height: `${(d.value / max) * 90 + 6}px`,
              background: 'linear-gradient(180deg, var(--color-primary), var(--color-primary-dark))',
              borderRadius: 8,
            }}
          />
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600 }}>{d.label}</span>
        </div>
      ))}
    </div>
  );
}
