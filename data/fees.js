/* ===========================================================================
   data/fees.js — the numbers behind the fee estimator.

   Everything here is INDICATIVE and the tool says so loudly. These are the
   shape of a real quote, not a quote: a firm cannot price a matter it has not
   scoped, and a demo that implies otherwise would be worse than one with no
   estimator at all.

   Rates are USD per hour, blended per band because the mix of partner and
   associate time is what actually drives the figure.
   =========================================================================== */

export const bands = [
  { id: 'simple',   hours: [20, 45],   blended: 420 },
  { id: 'standard', hours: [60, 140],  blended: 520 },
  { id: 'complex',  hours: [180, 420], blended: 610 },
];

/* Which band a matter type usually lands in, so the estimator opens on a
   sensible default rather than making the visitor guess twice. */
export const defaultBand = {
  transaction: 'standard',
  financing: 'standard',
  dispute: 'complex',
  arbitration: 'complex',
  project: 'complex',
  employment: 'simple',
  regulator: 'standard',
  succession: 'simple',
  unsure: 'standard',
};

/* Fee bases and how each is derived from the hourly baseline. */
export const BASES = ['hourly', 'fixed', 'contingency', 'retainer'];

export const bandById = (id) => bands.find((b) => b.id === id) || bands[1];

/**
 * Indicative figures for a band and basis.
 *   hourly       → the raw range
 *   fixed        → a narrower range, priced off the midpoint with a scope premium
 *   retainer     → a monthly figure assuming the work spreads over the band
 *   contingency  → a percentage of recovery, plus the disbursement floor
 */
/* Indicative figures are rounded to the nearest hundred. "USD 8,089 per month"
   claims a precision the calculation does not have, and reads as a quote. */
const round100 = (value) => Math.round(value / 100) * 100;

export function estimate(bandId, basis, recovery = 0) {
  const band = bandById(bandId);
  const [lo, hi] = band.hours.map((h) => h * band.blended);
  const mid = (lo + hi) / 2;

  switch (basis) {
    case 'fixed':
      /* A fixed fee carries the scope risk, so it sits above the midpoint but
         below the top of the hourly range — that is the trade being made. */
      return { kind: 'range', from: round100(mid * 1.05), to: round100(mid * 1.25) };
    case 'retainer':
      return { kind: 'monthly', from: round100(lo / 6), to: round100(hi / 9) };
    case 'contingency':
      return {
        kind: 'percent',
        from: 12, to: 22,
        floor: round100(lo * 0.25),
        recovery: recovery > 0
          ? { from: round100(recovery * 0.12), to: round100(recovery * 0.22) }
          : null,
      };
    case 'hourly':
    default:
      return { kind: 'range', from: round100(lo), to: round100(hi),
               hours: band.hours, rate: band.blended };
  }
}

/** Contingency is not permitted everywhere the firm practises. */
export const contingencyAllowed = { ae: false, fr: true, ma: false };
