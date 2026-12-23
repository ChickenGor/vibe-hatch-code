"use client";

export default function ProjectWork({ value, onChange, error }) {
  const input = 'w-full resize-y rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] p-2.5 text-[13px] leading-relaxed text-[var(--text-main)] outline-none focus:border-[var(--input-focus)]';
  return (
    <section className="space-y-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[13px] font-semibold">Project memory</h3>
        <span className="text-[11px] text-[var(--text-dim)]">Shared with your AI team</span>
      </div>
      <p className="text-[12px] leading-relaxed text-[var(--text-muted)]">
        Goals, users, constraints, and rejected options that the team should remember.
      </p>
      <textarea
        aria-label="Project memory"
        className={input}
        rows={4}
        maxLength={8000}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Who is this for? What must the team remember?"
      />
      {error && <p role="alert" className="text-[12px] text-[var(--tone-error-fg)]">{error}</p>}
    </section>
  );
}
