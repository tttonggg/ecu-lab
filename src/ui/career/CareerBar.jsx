/**
 * The job ticket, pinned to the top of the game while a customer's car is on the bay.
 *
 * It says what the customer said and what they want, and what "done" means to them, in
 * their words: never which table to change. HAND BACK sends the car to be graded on the
 * simulator (evaluate.js), and the shop takes it from there.
 */

import { ChevronDown, Store } from 'lucide-react';
import React, { useState } from 'react';

import { tx } from '../i18n.js';
import { Button } from '../primitives/Button.jsx';

import styles from './CareerBar.module.css';
import { HOW_TO_SEE } from './evaluate.js';
import { jobById } from './jobs.js';
import { shown, shownLabel } from './lines.js';

/**
 * @param {object} props
 * @param {import('./shop.js').Career} props.career
 * @param {() => void} props.onShop back to the shop, the car stays on its lift
 * @param {() => void} props.onHandBack grade the car and give it back
 * @returns {React.ReactElement|null}
 */
export function CareerBar({ career, onShop, onHandBack }) {
  const [open, setOpen] = useState(false);
  const job = career.working ? jobById(career.working) : null;
  const roadOnly = !career.owned.includes('dyno');

  if (!job) {
    return (
      <section className={styles.bar} aria-label="Job ticket">
        <div className={styles.row}>
          <span className={styles.tag}>{tx("SHOP")}</span>
          <span className={styles.title}>{tx("No car on the bay")}</span>
          <Button size="sm" variant="ghost" onClick={onShop}><Store size={14} aria-hidden="true" />  {tx("SHOP")}</Button>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.bar} aria-label="Job ticket">
      <div className={styles.row}>
        <button type="button" className={styles.head} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span className={styles.tag}>{tx("JOB")}</span>
          <span className={styles.title}>{job.customer.name} · {job.customer.car}</span>
          <ChevronDown size={15} aria-hidden="true" className={styles.chevron} />
        </button>
        <Button size="sm" variant="ghost" onClick={onShop}><Store size={14} aria-hidden="true" />  {tx("SHOP")}</Button>
      </div>
      {open && (
        <div className={styles.body}>
          <p className={styles.says}>&ldquo;{shown(job.says, job.copy?.says)}&rdquo;</p>
          <p className={styles.wants}><b>{tx('They want:')}</b> {shown(job.wants, job.copy?.wants)}</p>
          <div className={styles.sub}>{tx("WORK ORDER")}</div>
          <ul className={styles.list}>{job.work.map((w) => <li key={w}>{tx(w)}</li>)}</ul>
          <div className={styles.sub}>{tx("WHEN IT GOES HOME, IT HAS TO")}</div>
          <ul className={styles.list}>
            {job.checks.map((c) => (
              <li key={c.label}>{shownLabel(c)}{HOW_TO_SEE[c.type] && <span className={styles.how}>{tx(HOW_TO_SEE[c.type])}</span>}</li>
            ))}
          </ul>
          {job.build && <p className={styles.note}>{tx("An engine-building job: BUILD is open, and every part you choose is on the customer. Build to their list, then log and tune what you built.")}</p>}
          {roadOnly && <p className={styles.note}>{tx("No dyno yet: pulls are road tests. They log everything a wideband and the ECU see, but not horsepower.")}</p>}
          <div className={styles.actions}>
            <Button size="sm" onClick={onHandBack}>{tx("HAND BACK THE CAR")}</Button>
          </div>
        </div>
      )}
    </section>
  );
}
