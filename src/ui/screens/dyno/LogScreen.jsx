/**
 * DYNO > PULL LOG (event list for the last pull).
 *
 * `result` is plain session state with one reader — this screen — so it is read
 * straight off the store rather than threaded down as a prop.
 */

import React, { useEffect, useRef } from 'react';

import { AlertTriangle, ArrowUpRight } from 'lucide-react';

import { LOAD } from '../../../sim/index.js';
import { Eyebrow } from '../../primitives/Eyebrow.jsx';
import { useSession } from '../../state/StoreProvider.jsx';
import { coversRpm, eventTone } from '../../components/eventBands.js';
import { fixLinks } from '../../components/fixLinks.js';
import { fixStep, inFixOrder } from '../../components/fixOrder.js';

import styles from './LogScreen.module.css';
import { tf, tx } from '../../i18n.js';

/**
 * @param {object} props
 * @param {{ri: number, ci: number}[]} [props.flagged] the cells TUNE's advisor says are past the
 *   knock limit that this pull did not run (`cellsNotRunBy`). A pull only runs the tables along
 *   its own load, so a clean pull and a flagged cell are both true; the log says so rather than
 *   leaving the two screens to contradict.
 * @returns {React.ReactElement}
 */
export function LogScreen({ flagged = [] }) {
  const [session] = useSession();
  const { result, logFocusRpm } = session;

  // The spec's own words: a chart-band click "highlights every event whose span covers
  // that RPM and scrolls the first into view." Landing on an off-screen highlight with
  // no scroll defeats the reason click-through exists — a bad tune can emit five or six
  // events, and the log is longer than the viewport well before that.
  const firstFocusedRef = useRef(null);
  useEffect(() => {
    if (logFocusRpm == null) return;
    firstFocusedRef.current?.scrollIntoView({ block: 'nearest' });
  }, [logFocusRpm]);

  let firstFocusedSeen = false;

  return (
    <>
      <Eyebrow icon={AlertTriangle}>{tx("Pull Log")}</Eyebrow>
      {result.events.length === 0 ? (
        <div className={styles.clean}>
          
          {tx("Clean pull — no knock, fueling, or trim issues across the sweep.")}
          {flagged.length > 0 && (() => {
            const loads = [...new Set(flagged.map((c) => LOAD[c.ri]))].sort((a, b) => b - a);
            return (
              <div className={styles.cleanNote} data-testid="log-flagged-elsewhere">
                {tf(flagged.length === 1
                  ? 'This pull ran at {kpa} kPa. TUNE still flags {n} spark cell past the knock limit at {loads} kPa, which a pull at that load will test.'
                  : 'This pull ran at {kpa} kPa. TUNE still flags {n} spark cells past the knock limit at {loads} kPa, which a pull at that load will test.', {
                  kpa: result.loadKpa ?? session.loadKpa,
                  n: flagged.length,
                  loads: loads.join(' and '),
                })}{' '}
                {fixLinks('TUNE › SPARK').map((l) => <a key={l.href} href={l.href} className={styles.eventLink}>{tx(l.label)}</a>)}
              </div>
            );
          })()}
        </div>
      ) : (
        <div className={styles.events}>
          {result.events.length > 1 && (
            <div className={styles.order} data-testid="log-order">
              
              {tx("Listed in the order a tuner fixes them: setup, then fuel, then spark, then boost. Each step changes what the next one reads, so fix the top entry and pull again.")}
            </div>
          )}
          {inFixOrder(result.events).map((e, i) => {
            const step = fixStep(e.type);
            const tone = eventTone(e);
            const focused = coversRpm(e, logFocusRpm);
            let ref;
            if (focused && !firstFocusedSeen) {
              firstFocusedSeen = true;
              ref = firstFocusedRef;
            }
            return (
              <div
                key={i}
                ref={ref}
                className={styles.event}
                data-tone={tone}
                data-focused={String(focused)}
              >
                <div className={styles.eventHead} data-tour="log-title">
                  <div className={styles.eventTitle}>
                    <AlertTriangle size={14} className={styles.eventIcon} />
                    <span>
                      <span className={styles.eventStep} data-step={step.id}>{step.index} · {tx(step.label)}</span>
                      {e.msg}
                    </span>
                  </div>
                  {e.impact != null && <span className={styles.eventImpact}>-{e.impact}</span>}
                </div>
                {e.cause && <div className={styles.eventCause} data-tour="log-why"><b className={styles.eventLabel}>{tx("Why:")} </b>{e.cause}</div>}
                {e.fix && <div className={styles.eventFix} data-tour="log-try"><b className={styles.eventLabel}>{tx("Try:")} </b>{e.fix}</div>}
                {/* Crosslinks: the screens the fix names, one tap away rather than found
                    by name. */}
                {fixLinks(e.fix).length > 0 && (
                  <div className={styles.eventLinks} data-tour="log-links">
                    {fixLinks(e.fix).map((l) => (
                      <a key={l.href} href={l.href} className={styles.eventLink}>
                        {tx(l.label)}<ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
