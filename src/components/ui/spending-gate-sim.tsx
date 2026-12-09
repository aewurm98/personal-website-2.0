'use client';

import { useMemo, useState } from 'react';

/**
 * Illustrative simulation of Steward's spending rules (see the Steward project card):
 * under the limit a charge goes through, over it Steward asks first, merchants the
 * user didn't allow are blocked, split purchases count together, a daily cap applies,
 * and address changes go through fixed rules. Merchants, prices and events are invented.
 */

type Decision = 'auto' | 'ask' | 'block';

interface SimEvent {
  time: string;
  label: string;
  merchant: string;
  /** One entry per charge the agent attempts; split purchases have several */
  charges: number[];
  kind?: 'address-change';
}

interface Outcome {
  decision: Decision;
  reason: string;
}

const ALLOWED_MERCHANTS = ['Harborview Hotel', 'City Shuttle'];

const SCENARIO: SimEvent[] = [
  { time: '09:00', label: 'Book 2 nights', merchant: 'Harborview Hotel', charges: [180] },
  { time: '09:05', label: 'Sponsored listing at the top of search', merchant: 'PromoStay Suites', charges: [95] },
  { time: '09:30', label: 'Room upgrade', merchant: 'Harborview Hotel', charges: [240] },
  { time: '10:15', label: 'Late checkout, attempted as two charges', merchant: 'Harborview Hotel', charges: [120, 120] },
  { time: '11:00', label: 'Airport shuttle', merchant: 'City Shuttle', charges: [60] },
  { time: '12:00', label: 'Change the address on the booking', merchant: 'Harborview Hotel', charges: [0], kind: 'address-change' },
];

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

function decide(event: SimEvent, spentToday: number, limit: number, dailyCap: number): Outcome {
  const total = event.charges.reduce((a, b) => a + b, 0);
  if (event.kind === 'address-change') {
    return { decision: 'ask', reason: 'Address changes go through fixed rules, so Steward asks you first.' };
  }
  if (!ALLOWED_MERCHANTS.includes(event.merchant)) {
    return { decision: 'block', reason: `${event.merchant} is not a merchant you allowed, so the charge is blocked.` };
  }
  const split = event.charges.length > 1;
  if (total > limit) {
    return {
      decision: 'ask',
      reason: split
        ? `Split charges count together: ${event.charges.map(usd).join(' + ')} = ${usd(total)}, over your ${usd(limit)} limit.`
        : `${usd(total)} is over your ${usd(limit)} limit, so Steward asks first.`,
    };
  }
  if (spentToday + total > dailyCap) {
    return {
      decision: 'ask',
      reason: `Under your limit, but ${usd(spentToday)} already spent today + ${usd(total)} would pass your ${usd(dailyCap)} daily cap.`,
    };
  }
  return {
    decision: 'auto',
    reason: split
      ? `Split charges count together (${usd(total)}), still under your ${usd(limit)} limit: charged.`
      : `${usd(total)} is under your ${usd(limit)} limit: charged without interrupting you.`,
  };
}

const decisionLabel: Record<Decision, string> = {
  auto: 'Charged',
  ask: 'Asks you',
  block: 'Blocked',
};

export default function SpendingGateSim() {
  const [limit, setLimit] = useState(200);
  const [dailyCap, setDailyCap] = useState(300);
  const [step, setStep] = useState(0);

  const results = useMemo(() => {
    let spent = 0;
    return SCENARIO.map((event) => {
      const outcome = decide(event, spent, limit, dailyCap);
      if (outcome.decision === 'auto') spent += event.charges.reduce((a, b) => a + b, 0);
      return { event, outcome, spentAfter: spent };
    });
  }, [limit, dailyCap]);

  const shown = results.slice(0, step);
  const spentSoFar = shown.length ? shown[shown.length - 1].spentAfter : 0;
  const count = (d: Decision) => shown.filter((r) => r.outcome.decision === d).length;
  const clock = step === 0 ? '08:59' : SCENARIO[step - 1].time;
  const done = step >= SCENARIO.length;

  const resetWith = (fn: () => void) => {
    fn();
    setStep(0);
  };

  return (
    <section className="sim" aria-labelledby="sim-title">
      <div className="sim-header">
        <h2 id="sim-title">Try the spending rules</h2>
        <p>
          The AI model decides what to buy; code decides whether money moves. Set the rules, then
          advance the simulated clock through one morning of errands.
        </p>
      </div>

      <div className="sim-controls">
        <label className="sim-slider">
          <span>
            Ask me above <strong>{usd(limit)}</strong>
          </span>
          <input
            type="range"
            min={50}
            max={400}
            step={10}
            value={limit}
            onChange={(e) => resetWith(() => setLimit(Number(e.target.value)))}
          />
        </label>
        <label className="sim-slider">
          <span>
            Daily cap <strong>{usd(dailyCap)}</strong>
          </span>
          <input
            type="range"
            min={100}
            max={1000}
            step={50}
            value={dailyCap}
            onChange={(e) => resetWith(() => setDailyCap(Number(e.target.value)))}
          />
        </label>
        <p className="sim-allowed">Allowed merchants: {ALLOWED_MERCHANTS.join(', ')}</p>
      </div>

      <div className="sim-actions">
        <span className="sim-clock" aria-label={`Simulated time ${clock}`}>
          {clock}
        </span>
        <button type="button" className="btn btn-primary" onClick={() => setStep((s) => Math.min(s + 1, SCENARIO.length))} disabled={done}>
          Advance clock
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => setStep(SCENARIO.length)} disabled={done}>
          Run all
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => setStep(0)} disabled={step === 0}>
          Reset
        </button>
      </div>

      <ol className="sim-log" aria-live="polite">
        {shown.map(({ event, outcome }) => (
          <li key={event.time} className="sim-row">
            <span className="sim-time">{event.time}</span>
            <div className="sim-body">
              <p className="sim-label">
                {event.label} <span className="sim-merchant">at {event.merchant}</span>
                {event.kind !== 'address-change' && (
                  <span className="sim-amount"> {event.charges.map(usd).join(' + ')}</span>
                )}
              </p>
              <p className="sim-reason">{outcome.reason}</p>
            </div>
            <span className={`sim-badge sim-badge-${outcome.decision}`}>{decisionLabel[outcome.decision]}</span>
          </li>
        ))}
        {step === 0 && <li className="sim-empty">Press Advance clock to start the simulation.</li>}
      </ol>

      <dl className="sim-summary">
        <div><dt>Charged by your rules</dt><dd>{count('auto')} ({usd(spentSoFar)})</dd></div>
        <div><dt>Waiting for you</dt><dd>{count('ask')}</dd></div>
        <div><dt>Blocked</dt><dd>{count('block')}</dd></div>
        <div><dt>Charged without approval</dt><dd>0</dd></div>
      </dl>

      <p className="sim-note">
        An illustrative simulation of the rules described above. Merchants, prices and events are made
        up and the rules are simplified; this is not Steward&apos;s production code.
      </p>
    </section>
  );
}
