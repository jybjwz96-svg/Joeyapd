/**
 * Hoeveelheden berekenen op basis van het aantal gasten.
 * Elke berekening levert ook een leesbare uitleg op ("hoe is dit berekend?").
 */

const fmt = (n) => {
  const r = Math.round(n * 100) / 100;
  return r.toLocaleString('nl-NL', { maximumFractionDigits: 2 });
};

/**
 * @param {object} def    artikeldefinitie (items.js of eigen artikel)
 * @param {number} guests aantal gasten
 * @returns {{ qty:number, unit:string, base:number, baseUnit:string, explain:string }}
 */
export function calculate(def, guests) {
  const g = Math.max(1, Math.round(Number(guests) || 1));
  const rule = def.rule || { type: 'fixed', n: 1 };
  const baseUnit = def.unit || 'stuks';
  let base;
  let explain;

  switch (rule.type) {
    case 'perGuest': {
      const raw = g * rule.per;
      base = Math.max(rule.min ?? 0, raw);
      explain = `${g} gasten × ${fmt(rule.per)} ${baseUnit} per gast = ${fmt(raw)} ${baseUnit}`;
      if (rule.min && raw < rule.min) explain += ` (minimaal ${fmt(rule.min)})`;
      break;
    }
    case 'perGroup': {
      const n = rule.n ?? 1;
      const groups = Math.ceil(g / rule.size);
      const raw = groups * n;
      base = Math.max(rule.min ?? 0, raw);
      explain = `${n === 1 ? '1' : fmt(n)} ${baseUnit} per ${rule.size} gasten: ${g} gasten → ${groups} ${groups === 1 ? 'groep' : 'groepen'} = ${fmt(raw)} ${baseUnit}`;
      if (rule.min && raw < rule.min) explain += ` (minimaal ${fmt(rule.min)})`;
      break;
    }
    case 'fixed':
    default:
      base = rule.n ?? 1;
      explain = `Vast aantal, onafhankelijk van het aantal gasten`;
  }

  // Hele stuks: alles behalve liters/kg wordt naar boven afgerond.
  const continuous = ['liter', 'kg'].includes(baseUnit);
  base = continuous ? Math.round(base * 10) / 10 : Math.ceil(base);

  if (def.pack && def.pack.size) {
    const packs = Math.ceil(base / def.pack.size - 1e-9);
    explain += ` → afgerond naar ${packs} ${def.pack.unit} van ${fmt(def.pack.size)} ${baseUnit}`;
    return { qty: packs, unit: def.pack.unit, base, baseUnit, explain };
  }
  return { qty: base, unit: baseUnit, base, baseUnit, explain };
}

/** Aantal dat getoond wordt: handmatige aanpassing gaat voor. */
export function effectiveQty(def, state, guests) {
  const calc = calculate(def, guests);
  if (state && state.qty !== null && state.qty !== undefined) {
    return { ...calc, qty: state.qty, manual: true, calcQty: calc.qty };
  }
  return { ...calc, manual: false, calcQty: calc.qty };
}

export { fmt as formatNumber };
