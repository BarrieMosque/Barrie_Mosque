'use client';
import { useState } from 'react';
import styles from './seoContent.module.scss';

const FIELDS = [
  { key: 'cash', label: 'Cash and bank balances (CAD)' },
  { key: 'metals', label: 'Gold and silver, at current value (CAD)' },
  { key: 'investments', label: 'Shares and investments (CAD)' },
  { key: 'business', label: 'Business stock and money owed to you (CAD)' },
  { key: 'debts', label: 'Debts due now (CAD), subtracted' },
];

const fmt = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });
const num = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export default function ZakatCalculator() {
  const [values, setValues] = useState({});
  const [nisab, setNisab] = useState('');

  const net =
    num(values.cash) + num(values.metals) + num(values.investments) + num(values.business) - num(values.debts);
  const nisabValue = num(nisab);

  let result;
  if (!nisabValue) result = 'Enter the nisab value';
  else if (net < nisabValue) result = 'Your net wealth is below the nisab';
  else result = `Zakat due (2.5%): ${fmt.format(net * 0.025)}`;

  return (
    <form className={styles.calculator} onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="zc-nisab">Today&apos;s nisab value (CAD)</label>
      <input
        id="zc-nisab"
        type="number"
        min="0"
        inputMode="decimal"
        value={nisab}
        onChange={(e) => setNisab(e.target.value)}
      />
      <p className={styles.hint}>
        Enter the current value in CAD of the nisab, as confirmed by your imam or a trusted source.
      </p>
      {FIELDS.map(({ key, label }) => (
        <div key={key}>
          <label htmlFor={`zc-${key}`}>{label}</label>
          <input
            id={`zc-${key}`}
            type="number"
            min="0"
            inputMode="decimal"
            value={values[key] ?? ''}
            onChange={(e) => setValues({ ...values, [key]: e.target.value })}
          />
        </div>
      ))}
      <p className={styles.result} aria-live="polite">
        {result}
      </p>
    </form>
  );
}
