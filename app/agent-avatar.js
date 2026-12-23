"use client";

const svgProps = {
  viewBox: '0 0 32 32',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

const AgentGlyph = ({ agentId }) => {
  switch (agentId) {
    case 'atlas':
      return (
        <>
          <path d="M16 9.5V6" />
          <circle cx="16" cy="4.3" r="1.3" fill="currentColor" stroke="none" />
          <rect x="5.5" y="9.5" width="21" height="17.5" rx="7.5" />
          <circle cx="12" cy="17.3" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="20" cy="17.3" r="1.4" fill="currentColor" stroke="none" />
          <path d="M13.3 21.6c1.5 1.2 3.9 1.2 5.4 0" />
        </>
      );
    case 'mira':
      return (
        <>
          <path d="M16 2.8l1.1 2.3 2.3 1.1-2.3 1.1L16 9.6l-1.1-2.3-2.3-1.1 2.3-1.1L16 2.8Z" strokeWidth="1.6" />
          <rect x="5.5" y="10" width="21" height="17" rx="8.2" />
          <path d="M10.7 17.4c.7-1 2.1-1 2.8 0" />
          <path d="M18.5 17.4c.7-1 2.1-1 2.8 0" />
          <path d="M14.1 22.2c1.3 1 2.5 1 3.8 0" />
        </>
      );
    case 'kai':
      return (
        <>
          <path d="M10 9.5V6.6" />
          <circle cx="10" cy="5.2" r="1.2" fill="currentColor" stroke="none" />
          <path d="M22 9.5V6.6" />
          <circle cx="22" cy="5.2" r="1.2" fill="currentColor" stroke="none" />
          <rect x="5.5" y="9.5" width="21" height="17" rx="5.5" />
          <rect x="8.5" y="13.8" width="15" height="6" rx="3" />
          <circle cx="12.6" cy="16.8" r="1.15" fill="currentColor" stroke="none" />
          <circle cx="19.4" cy="16.8" r="1.15" fill="currentColor" stroke="none" />
          <path d="M13 23.3h6" />
        </>
      );
    case 'noor':
      return (
        <>
          <circle cx="23.6" cy="6.5" r="3.1" strokeWidth="1.8" />
          <path d="m26 8.9 2.2 2.2" strokeWidth="1.8" />
          <rect x="5.5" y="10" width="21" height="16.5" rx="7.8" />
          <circle cx="12.2" cy="17.3" r="1.35" fill="currentColor" stroke="none" />
          <circle cx="19.6" cy="17.3" r="1.35" fill="currentColor" stroke="none" />
          <path d="M17.9 13.9h4" />
          <path d="M13.5 22.2c1.5-.8 3.3-.7 4.8.2" />
        </>
      );
    default:
      return (
        <>
          <rect x="6.5" y="10" width="19" height="16" rx="6" />
          <circle cx="12.3" cy="17.4" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="19.7" cy="17.4" r="1.3" fill="currentColor" stroke="none" />
          <path d="M13.4 22c1.5.9 3.7.9 5.2 0" />
        </>
      );
  }
};

export const agentIdFromOwner = (owner) => {
  const normalized = String(owner || '').trim().toLowerCase();
  return ['atlas', 'mira', 'kai', 'noor'].includes(normalized) ? normalized : null;
};

export default function AgentAvatar({ agentId, size = 28, className = '' }) {
  const knownAgent = ['atlas', 'mira', 'kai', 'noor'].includes(agentId);
  const glyphSize = Math.max(12, Math.round(size * 0.78));
  return (
    <span
      data-agent={knownAgent ? agentId : undefined}
      className={`inline-flex shrink-0 items-center justify-center border ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: Math.max(6, Math.round(size * 0.3)),
        backgroundColor: knownAgent ? 'var(--agent-bg)' : 'var(--choice-bg)',
        borderColor: knownAgent ? 'var(--agent-border)' : 'var(--glass-border)',
        color: knownAgent ? 'var(--agent-fg)' : 'var(--text-muted)',
      }}
      aria-hidden="true"
    >
      <svg {...svgProps} width={glyphSize} height={glyphSize}>
        <AgentGlyph agentId={knownAgent ? agentId : 'generic'} />
      </svg>
    </span>
  );
}
