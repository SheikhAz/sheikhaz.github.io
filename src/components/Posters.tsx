import type { Project } from '../data/portfolio';

const chip = 'rounded px-1.5 py-[2px] text-[8px] font-medium';

function EnterGym() {
  const rows: [string, string, string][] = [
    ['AI face scan', 'Checked in', '₹1,200'],
    ['QR pass', 'Checked in', '₹900'],
    ['GPS fence', 'Due', '₹1,500'],
  ];
  return (
    <div
      className="h-full p-4"
      style={{
        backgroundColor: 'var(--card1-grid-bg)',
        backgroundImage: 'linear-gradient(var(--card1-grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--card1-grid-line) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      <span className="rounded px-2 py-1 font-mono text-[10px] font-medium tracking-widest text-white" style={{ background: 'var(--card1-accent)' }}>SAAS</span>
      <div className="mt-4 rounded-md border border-hairline bg-white p-3 text-left shadow-sm">
        <div className="flex justify-between border-b border-hairline pb-2 text-[9px] font-semibold text-ink">
          <span>Today&apos;s check-ins</span>
          <span style={{ color: 'var(--card1-accent)' }}>GST billing</span>
        </div>
        {rows.map(([method, status, amount]) => (
          <div key={method} className="flex items-center gap-2 border-b border-hairline py-2 text-[9px] text-ink-2 last:border-0">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: status === 'Due' ? 'var(--card1-accent)' : '#5E9B7A' }} />
            <span className="flex-1">{method}</span>
            <span className={`${chip} bg-slate-100 text-slate-500`}>{status}</span>
            <span className="w-10 text-right font-mono tabular-nums text-ink">{amount}</span>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex gap-1.5">
        <span className={`${chip} bg-slate-200/80 text-slate-600`}>WhatsApp alerts</span>
        <span className={`${chip} bg-slate-200/80 text-slate-600`}>Multi-tenant</span>
      </div>
    </div>
  );
}

function MlLab() {
  const rows = ['Smart Beverage Recommender', 'Mall Customer Segmentation', 'CoC Upgrade Calculator'];
  return (
    <div
      className="h-full p-4"
      style={{ backgroundColor: 'var(--card2-navy)', backgroundImage: 'repeating-linear-gradient(transparent 0 21px, var(--card2-rule) 21px 22px)' }}
    >
      <span className="rounded-full px-2.5 py-1 font-mono text-[10px] font-medium tracking-widest text-white" style={{ background: 'var(--card2-coral)' }}>ML LAB</span>
      <div className="mt-4 space-y-2">
        {rows.map((r, i) => (
          <div key={r} className="flex items-center gap-2 rounded-md bg-[#EEF0F8] px-2.5 py-2 text-left text-[10px] font-medium text-[#1B2450]">
            <span className="h-4 w-4 rounded-sm" style={{ background: ['var(--card2-coral)', 'var(--card2-gold)', '#8A96C4'][i] }} />
            <span className="flex-1">{r}</span>
            <span aria-hidden>→</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 font-mono text-[8px] text-white/70">
        <span>SCORE</span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[82%] rounded-full" style={{ background: 'var(--card2-gold)' }} />
        </div>
      </div>
    </div>
  );
}

function AzzInvoice() {
  const rows: [string, number][] = [['GST 18%', 78], ['Udhaar ledger', 54], ['Thermal PDF', 92]];
  return (
    <div
      className="h-full p-4 text-left max-[768px]:p-2.5"
      style={{ backgroundColor: 'var(--card3-marigold)', backgroundImage: 'repeating-linear-gradient(transparent 0 23px, var(--card3-rule) 23px 24px)', color: 'var(--card3-ink)' }}
    >
      <span className="rounded px-2 py-1 font-mono text-[9px] tracking-widest text-[#F5C54A]" style={{ background: 'var(--card3-ink)' }}>BILLING</span>
      <p className="mt-6 font-serif text-[58px] leading-none tabular-nums max-[768px]:mt-1 max-[768px]:text-[34px]">₹4,850</p>
      <p className="mt-1 font-mono text-[9px] uppercase tracking-widest opacity-70">Invoice total</p>
      <div className="mt-5 space-y-2.5 max-[768px]:mt-1 max-[768px]:space-y-0.5">
        {rows.map(([label, pct]) => (
          <div key={label} className="flex items-center gap-2 text-[9px] font-medium">
            <span className="w-20">{label}</span>
            <span className="h-[5px] flex-1" style={{ background: `repeating-linear-gradient(90deg, var(--card3-ink) 0 3px, transparent 3px 6px) left / ${pct}% 100% no-repeat` }} />
            <span aria-hidden>✓</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Poster({ id }: { id: Project['id'] }) {
  if (id === 'entergym') return <EnterGym />;
  if (id === 'mllab') return <MlLab />;
  return <AzzInvoice />;
}