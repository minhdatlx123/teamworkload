import { useMemo } from 'react';

export function DonutChart({ percent, size = 72, doneColor = '#22c55e', restColor = '#263041' }) {
  const safe = Math.max(0, Math.min(100, percent));
  return (
    <div
      className="donut"
      style={{
        width: size,
        height: size,
        background: `conic-gradient(${doneColor} ${safe}%, ${restColor} ${safe}% 100%)`,
      }}
    >
      <span>{safe}%</span>
    </div>
  );
}

export function InteractiveDonut({ labels, data, colors, activeLabel, onSelect }) {
  const total = data.reduce((a, b) => a + b, 0) || 1;
  const segments = useMemo(() => {
    let start = -Math.PI / 2;
    return data.map((value, index) => {
      const slice = (value / total) * Math.PI * 2;
      const end = start + slice;
      const path = describeArc(150, 130, 102, start, end);
      const segment = { path, value, label: labels[index], color: colors[index] };
      start += slice;
      return segment;
    });
  }, [labels, data, colors, total]);

  const activeIndex = Math.max(0, labels.indexOf(activeLabel));
  const activeValue = activeLabel ? data[activeIndex] : total;
  const activeText = activeLabel || 'Tất cả';

  return (
    <div className="interactive-chart">
      <svg className="donut-svg" viewBox="0 0 560 280" role="img" aria-label="Task status donut chart">
        <circle cx="150" cy="130" r="106" fill="#243044" />
        {segments.map(segment => (
          <path
            key={segment.label}
            d={segment.path}
            fill={segment.color}
            opacity={!activeLabel || activeLabel === segment.label ? 1 : 0.28}
            className="donut-segment"
            onClick={() => onSelect(activeLabel === segment.label ? null : segment.label)}
          />
        ))}
        <circle cx="150" cy="130" r="58" fill="#111827" />
        <text x="150" y="125" textAnchor="middle" className="chart-total">{activeValue}</text>
        <text x="150" y="148" textAnchor="middle" className="chart-caption">{activeText}</text>
        {labels.map((label, index) => (
          <g key={label} className="chart-legend-row" onClick={() => onSelect(activeLabel === label ? null : label)}>
            <rect x="352" y={68 + index * 31} width="13" height="13" rx="4" fill={colors[index]} opacity={!activeLabel || activeLabel === label ? 1 : 0.35} />
            <text x="374" y={79 + index * 31} className="chart-legend-text">{label} ({data[index]})</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function BarChart({ labels, data, colors, activeLabel, onSelect }) {
  const max = Math.max(...data, 1);
  return (
    <div className="bar-chart">
      {labels.map((label, index) => (
        <div key={label} className="bar-item" onClick={() => onSelect?.(activeLabel === label ? null : label)}>
          <div className="bar-track" style={{ background: `${colors[index]}16`, opacity: !activeLabel || activeLabel === label ? 1 : 0.36 }}>
            <div className="bar-fill" style={{ height: `${(data[index] / max) * 100}%`, minHeight: data[index] ? 8 : 0, background: colors[index] }} />
          </div>
          <div className="bar-label">{label}</div>
        </div>
      ))}
    </div>
  );
}

export function LineChart({ labels, data, color = '#6366f1', activeIndex, onSelect }) {
  const width = 760;
  const height = 300;
  const pad = 34;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = Math.max(max - min, 1);
  const points = data.map((value, index) => {
    const x = pad + (index / Math.max(labels.length - 1, 1)) * (width - pad * 2);
    const y = height - pad - ((value - min) / range) * (height - pad * 2);
    return { x, y, value, label: labels[index] };
  });
  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
  const fillPath = `${linePath} L ${points.at(-1)?.x || pad} ${height - pad} L ${pad} ${height - pad} Z`;

  return (
    <div className="line-chart">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Workload line chart">
        <defs>
          <linearGradient id="line-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.30" />
            <stop offset="100%" stopColor={color} stopOpacity="0.03" />
          </linearGradient>
          <filter id="line-glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {[0, 1, 2, 3, 4].map(row => (
          <line key={row} x1={pad} x2={width - pad} y1={pad + row * ((height - pad * 2) / 4)} y2={pad + row * ((height - pad * 2) / 4)} className="line-grid" />
        ))}
        <path d={fillPath} fill="url(#line-fill)" />
        <path d={linePath} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" filter="url(#line-glow)" />
        {points.map((point, index) => (
          <g key={point.label} className={`line-point ${activeIndex === index ? 'active' : ''}`} onClick={() => onSelect?.(activeIndex === index ? null : index)}>
            <circle cx={point.x} cy={point.y} r={activeIndex === index ? 8 : 5} />
            {activeIndex === index && (
              <g>
                <rect x={point.x - 32} y={point.y - 42} width="64" height="28" rx="9" className="line-tooltip" />
                <text x={point.x} y={point.y - 24} textAnchor="middle" className="line-tooltip-text">{point.value}</text>
              </g>
            )}
          </g>
        ))}
        {points.map(point => (
          <text key={point.label} x={point.x} y={height - 8} textAnchor="middle" className="line-label">{point.label}</text>
        ))}
      </svg>
    </div>
  );
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  if (endAngle - startAngle >= Math.PI * 2 - 0.001) {
    return [
      `M ${cx} ${cy}`,
      `m ${-r}, 0`,
      `a ${r},${r} 0 1,0 ${r * 2},0`,
      `a ${r},${r} 0 1,0 ${-r * 2},0`,
    ].join(' ');
  }
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= Math.PI ? '0' : '1';
  return [
    `M ${cx} ${cy}`,
    `L ${start.x} ${start.y}`,
    `A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
    'Z',
  ].join(' ');
}

function polarToCartesian(cx, cy, r, angle) {
  return {
    x: cx + r * Math.cos(angle),
    y: cy + r * Math.sin(angle),
  };
}
