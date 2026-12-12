/**
 * The career's home: the shop, drawn, with what needs doing today underneath it.
 *
 * The scene is the centrepiece and the panels are the paperwork: today's cars, the
 * customers waiting, what to buy, what to learn, and the books. Everything here is a
 * decision about the shop; the tuning itself happens in the game's own screens, on the
 * customer's car (WORK ON THE CAR), with the job ticket pinned above them.
 */

import { BookOpen, Check, ClipboardList, Hammer, Lock, Menu, Users, Wallet, Wrench } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import { tf, tx } from '../i18n.js';
import { Button } from '../primitives/Button.jsx';
import { ACTIONS } from '../state/reducer.js';
import { useCareer } from '../state/StoreProvider.jsx';

import { EQUIPMENT, MILESTONES, TRAINING, nextRepTier, repTier } from './catalog.js';
import { HOW_TO_SEE } from './evaluate.js';
import { jobById } from './jobs.js';
import { shown, shownLabel } from './lines.js';
import {
  accept, blockers, board, buy, cannotBuy, cannotTrain, capacity, giveUp, newCareer, nextDay, overhead, train,
} from './shop.js';
import { ShopScene } from './ShopScene.jsx';
import styles from './ShopScreen.module.css';

const money = (n) => `${n < 0 ? '-' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;
const TIER_NAME = { 1: 'Street', 2: 'Enthusiast', 3: 'Pro' };
const VERDICT = {
  pass: { title: 'Job done', tone: 'ok' },
  partial: { title: 'Partly done', tone: 'warn' },
  fail: { title: 'Not fixed yet', tone: 'warn' },
  unsafe: { title: 'Sent home unsafe', tone: 'danger' },
};

/**
 * @param {object} props
 * @param {() => void} props.onWork opens the game on the car on the bay
 * @param {() => void} props.onMenu back to the start screen
 * @param {() => void} [props.onLearn] opens the Tuning Course
 * @returns {React.ReactElement|null}
 */
export function ShopScreen({ onWork, onMenu, onLearn }) {
  const [career, dispatch] = useCareer();
  const [tab, setTab] = useState('today');
  const [arriving, setArriving] = useState(/** @type {string|null} */ (null));
  const [speech, setSpeech] = useState(/** @type {{text: string, shirt: string}|null} */ (null));
  const [departing, setDeparting] = useState(/** @type {{color: string, body?: string}|null} */ (null));
  const [lesson, setLesson] = useState(/** @type {string|null} */ (null));
  const [confirmReset, setConfirmReset] = useState(false);

  const last = career?.last;
  const unseen = last && last.seq !== career.lastSeen;

  // A car that went home drives out when the shop opens after the hand-back.
  useEffect(() => {
    if (!unseen || !last.leaves) return undefined;
    const job = jobById(last.jobId);
    setDeparting({ color: job.customer.color, body: job.customer.body });
    setTab('today');
    const t = setTimeout(() => setDeparting(null), 2600);
    return () => clearTimeout(t);
  }, [unseen, last]);

  useEffect(() => {
    if (!arriving) return undefined;
    const t = setTimeout(() => { setArriving(null); setSpeech(null); }, 5200);
    return () => clearTimeout(t);
  }, [arriving]);

  if (!career) return null;
  const update = (next) => dispatch({ type: ACTIONS.CAREER_UPDATE, career: next });
  const tier = repTier(career.rep);
  const nextTier = nextRepTier(career.rep);
  const working = career.working ? jobById(career.working) : null;
  const waiting = board(career);

  const takeJob = (id) => {
    const job = jobById(id);
    update(accept(career, id));
    setArriving(id);
    setSpeech({ jobId: job.id, shirt: job.customer.color });
    setTab('today');
  };
  const spoken = speech ? jobById(speech.jobId) : null;
  const speechBubble = spoken ? { text: shown(spoken.says, spoken.copy?.says), shirt: speech.shirt } : null;

  const TABS = [
    { id: 'today', label: 'TODAY', icon: ClipboardList },
    { id: 'customers', label: 'CUSTOMERS', icon: Users, count: waiting.filter((j) => blockers(career, j).length === 0).length },
    { id: 'upgrades', label: 'UPGRADES', icon: Hammer },
    { id: 'training', label: 'TRAINING', icon: BookOpen },
    { id: 'books', label: 'BOOKS', icon: Wallet },
  ];

  return (
    <div className={styles.screen}>
      <header className={styles.top}>
        <div className={styles.brand}>
          <span className={styles.brandMaker}>{tx("CAREER")}</span>
          <span className={styles.brandName}>{tx("Your tuning shop")}</span>
        </div>
        <div className={styles.stats} aria-label={tx('Shop status')}>
          <span className={styles.stat}><span className={styles.statKey}>{tx("DAY")}</span>{career.day}</span>
          <span className={styles.stat} data-testid="shop-money"><span className={styles.statKey}>{tx("CASH")}</span>{money(career.money)}</span>
          <span className={styles.stat} data-testid="shop-rep"><span className={styles.statKey}>{tx("REP")}</span>{career.rep} · {tx(tier.title)}</span>
        </div>
        <Button size="sm" variant="ghost" onClick={onMenu} aria-label={tx('Main menu')}><Menu size={15} aria-hidden="true" />  {tx("MENU")}</Button>
      </header>

      <div className={styles.sceneWrap}>
        <ShopScene career={career} arriving={arriving} departing={departing} speech={speechBubble} />
      </div>

      <nav className={styles.tabs} aria-label={tx('Shop')}>
        {TABS.map((t) => (
          <button key={t.id} type="button" className={styles.tab} aria-current={tab === t.id ? 'page' : undefined} onClick={() => setTab(t.id)}>
            <t.icon size={15} aria-hidden="true" />
            <span>{tx(t.label)}</span>
            {t.count > 0 && <span className={styles.count}>{t.count}</span>}
          </button>
        ))}
      </nav>

      <main className={styles.panel}>
        {tab === 'today' && (
          <>
            {unseen && (
              <section className={styles.card} data-tone={VERDICT[last.verdict].tone} aria-label={tx('Job result')}>
                <div className={styles.cardTag}>{tx(VERDICT[last.verdict].title).toUpperCase()} · {jobById(last.jobId).customer.name}</div>
                <p className={styles.quote}>&ldquo;{tx(last.line)}&rdquo;</p>
                <ul className={styles.checks}>
                  {last.results.map((r) => (
                    <li key={r.label} data-pass={r.pass ? 'true' : 'false'}>
                      <span className={styles.mark} aria-hidden="true">{r.pass ? '✓' : '✗'}</span>
                      <span>
                        <b>{shownLabel(r)}</b><span className={styles.measured}>{r.measured}</span>
                        {!r.pass && r.type && HOW_TO_SEE[r.type] && <span className={styles.how}>{tx('How to see it:')} {tx(HOW_TO_SEE[r.type])}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className={styles.payout}>
                  <span>{last.paid >= 0 ? tx('Paid') : tx('Cost')} <b>{money(Math.abs(last.paid))}</b>{last.repair ? tf(' (after a {cost} repair)', { cost: money(last.repair) }) : ''}</span>
                  <span>{tx("Reputation")} <b>{last.repChange >= 0 ? '+' : ''}{last.repChange}</b></span>
                </div>
                {last.verdict === 'pass' && <p className={styles.teach}><b>{tx('What this job was about:')}</b> {tx(jobById(last.jobId).teaches)}</p>}
                {!last.leaves && <p className={styles.teach}>{tx("The car is still on its lift. Have another look.")}</p>}
                <Button size="sm" onClick={() => update({ ...career, lastSeen: last.seq })}>{tx("OK")}</Button>
              </section>
            )}
            {working ? (
              <section className={styles.card} aria-label={tx('On the bay')}>
                <div className={styles.cardTag}>{tf('ON THE BAY · {car}', { car: working.customer.car })}</div>
                <p className={styles.quote}>&ldquo;{tx(working.says)}&rdquo;</p>
                <p className={styles.small}><b>{working.customer.name} {tx('wants:')}</b> {tx(working.wants)}</p>
                <div className={styles.row}>
                  <Button onClick={onWork}><Wrench size={15} aria-hidden="true" />  {tx("WORK ON THE CAR")}</Button>
                  <Button variant="quiet" size="sm" onClick={() => update(giveUp(career, working.id))}>{tx("SEND IT BACK UNFINISHED")}</Button>
                </div>
              </section>
            ) : (
              <section className={styles.card} aria-label={tx('On the bay')}>
                <div className={styles.cardTag}>{tx("THE BAY IS EMPTY")}</div>
                <p className={styles.small}>{waiting.some((j) => blockers(career, j).length === 0) ? tx('A customer is waiting. Take their car in from CUSTOMERS.') : tx('Nobody you can help yet. Train or buy what the next customer needs.')}</p>
                <Button size="sm" variant="ghost" onClick={() => setTab('customers')}><Users size={14} aria-hidden="true" />  {tx("CUSTOMERS")}</Button>
              </section>
            )}
            {career.lifts.filter((l) => l.jobId !== career.working).map((l) => {
              const job = jobById(l.jobId);
              return (
                <section key={l.jobId} className={styles.card} aria-label={tf("{name}'s car", { name: job.customer.name })}>
                  <div className={styles.cardTag}>{tf('ON A LIFT · {car}', { car: job.customer.car })}</div>
                  <p className={styles.small}>{job.customer.name}: {tx(job.wants)}</p>
                  <Button size="sm" variant="ghost" onClick={() => update({ ...career, working: l.jobId })}>{tx("PUT IT ON THE BAY")}</Button>
                </section>
              );
            })}
          </>
        )}

        {tab === 'customers' && (
          <>
            <p className={styles.intro}>{career.lifts.length}/{capacity(career)}  {tx("lifts in use. Customers describe what the car does; working out why is the job.")}</p>
            {waiting.map((job) => {
              const blocked = blockers(career, job);
              return (
                <section key={job.id} className={styles.card} aria-label={`${job.customer.name}, ${job.customer.car}`}>
                  <div className={styles.cardTag}>{job.build ? tx('ENGINE BUILD') : job.generated ? tf('WALK-IN · {tier}', { tier: tx(TIER_NAME[job.tier]).toUpperCase() }) : tx(TIER_NAME[job.tier]).toUpperCase()} · {job.customer.name} · {job.customer.car}</div>
                  <p className={styles.quote}>&ldquo;{shown(job.says, job.copy?.says)}&rdquo;</p>
                  <p className={styles.small}><b>{tx('Wants:')}</b> {shown(job.wants, job.copy?.wants)}</p>
                  <div className={styles.meta}><span>{tx("Pays")} <b>{money(job.pay)}</b></span><span>{tx("Reputation")} <b>+{job.rep}</b></span></div>
                  {blocked.length > 0 && <p className={styles.blocked}><Lock size={12} aria-hidden="true" /> {tx('Needs:')} {blocked.join(' · ')}</p>}
                  <Button size="sm" disabled={blocked.length > 0} onClick={() => takeJob(job.id)} aria-label={tf("Take {name}'s car", { name: job.customer.name })}>{tx("TAKE THE CAR")}</Button>
                </section>
              );
            })}
            {waiting.length === 0 && <p className={styles.intro}>{tx("No one else is waiting today.")}</p>}
            <section className={styles.card} aria-label="Tomorrow">
              <div className={styles.cardTag}>{tf('DAY {n} · CLOSING UP', { n: career.day })}</div>
              <p className={styles.small}>{tx("New customers come in every day, and the better your reputation, the bigger their jobs. Cars on the lifts wait for you overnight. Opening tomorrow costs the day's running costs,")} {money(overhead(career))}.</p>
              <Button size="sm" variant="ghost" onClick={() => update(nextDay(career))}>{tx("OPEN TOMORROW")}</Button>
            </section>
          </>
        )}

        {tab === 'upgrades' && (
          <>
            <p className={styles.intro}>{tx("Money well spent changes what the shop can do. Every item here changes the work, not just the look.")}</p>
            {EQUIPMENT.filter((e) => e.price > 0).map((e) => {
              const why = cannotBuy(career, e.id);
              const own = career.owned.includes(e.id);
              return (
                <section key={e.id} className={styles.card} data-owned={own ? 'true' : 'false'} aria-label={tx(e.title)}>
                  <div className={styles.cardTag}>{own ? tx('OWNED') : money(e.price)} · {tx(e.title)}</div>
                  <p className={styles.small}>{tx(e.does)}</p>
                  {own ? <span className={styles.owned}><Check size={14} aria-hidden="true" />  {tx("In the shop")}</span> : (
                    <>
                      {why && <p className={styles.blocked}><Lock size={12} aria-hidden="true" /> {why}</p>}
                      <Button size="sm" disabled={!!why} onClick={() => update(buy(career, e.id))} aria-label={tf('Buy {item}', { item: tx(e.title) })}>{tx("BUY")}</Button>
                    </>
                  )}
                </section>
              );
            })}
          </>
        )}

        {tab === 'training' && (
          <>
            <p className={styles.intro}>{tx("A new shop can correct airflow, fuel, injectors and sensors. Every other part of the ECU opens with training.")}</p>
            {TRAINING.map((t) => {
              const why = cannotTrain(career, t.id);
              const done = career.trained.includes(t.id);
              return (
                <section key={t.id} className={styles.card} data-owned={done ? 'true' : 'false'} aria-label={tx(t.title)}>
                  <div className={styles.cardTag}>{done ? tx('COMPLETED') : money(t.price)} · {tx(t.title)}</div>
                  <p className={styles.small}>{tx(t.summary)}</p>
                  {done ? <Button size="sm" variant="ghost" onClick={() => setLesson(t.id)}>{tx("REVIEW THE LESSON")}</Button> : (
                    <>
                      {why && <p className={styles.blocked}><Lock size={12} aria-hidden="true" /> {why}</p>}
                      <Button size="sm" disabled={!!why} onClick={() => { update(train(career, t.id)); setLesson(t.id); }} aria-label={tf('Take the {title} course', { title: tx(t.title) })}>{tx("TAKE THE COURSE")}</Button>
                    </>
                  )}
                </section>
              );
            })}
          </>
        )}

        {tab === 'books' && (
          <>
            <section className={styles.card} aria-label="Reputation">
              <div className={styles.cardTag}>{tf('REPUTATION · {title}', { title: tx(tier.title) })}</div>
              <div className={styles.repTrack}><span className={styles.repFill} style={{ width: `${nextTier ? Math.min(100, ((career.rep - tier.min) / (nextTier.min - tier.min)) * 100) : 100}%` }} /></div>
              <p className={styles.small}>{nextTier ? tf('{n} more to become a {title}.', { n: nextTier.min - career.rep, title: tx(nextTier.title).toLowerCase() }) : tx('As good as a shop gets.')}  {tx("Good work raises it; unsafe work or unfinished cars cost it.")}</p>
            </section>
            <section className={styles.card} aria-label="Running costs">
              <div className={styles.cardTag}>{tf('RUNNING COSTS · {cost} A DAY', { cost: money(overhead(career)) })}</div>
              <p className={styles.small}>{tx("Rent, and what the shop has grown into: every extra lift, the dyno, the lounge. Paid each time the day moves on.")}</p>
            </section>
            <section className={styles.card} aria-label="Milestones">
              <div className={styles.cardTag}>{tf('MILESTONES · {done}/{total}', { done: career.milestones.length, total: MILESTONES.length })}</div>
              <ul className={styles.plain}>
                {MILESTONES.map((m) => <li key={m.id} data-done={career.milestones.includes(m.id) ? 'true' : 'false'}>{career.milestones.includes(m.id) ? '★' : '☆'} {tx(m.title)}</li>)}
              </ul>
            </section>
            <section className={styles.card} aria-label="Job history">
              <div className={styles.cardTag}>{tx("RECENT WORK")}</div>
              {career.history.length === 0 ? <p className={styles.small}>{tx("Nothing yet.")}</p> : (
                <ul className={styles.plain}>
                  {career.history.slice(0, 12).map((h, i) => (
                    <li key={i}>{tf('Day {day} · {name} · {verdict} · {paid}', { day: h.day, name: jobById(h.jobId)?.customer.name, verdict: tx(VERDICT[h.verdict]?.title), paid: money(h.paid) })}</li>
                  ))}
                </ul>
              )}
            </section>
            <section className={styles.card} aria-label="Start over">
              {!confirmReset ? (
                <Button size="sm" variant="quiet" onClick={() => setConfirmReset(true)}>{tx("START A NEW CAREER")}</Button>
              ) : (
                <>
                  <p className={styles.small}>{tx("This deletes the shop: money, reputation, equipment, training and every car. Sandbox is not affected.")}</p>
                  <div className={styles.row}>
                    <Button size="sm" variant="danger" onClick={() => { update(newCareer()); setConfirmReset(false); }}>{tx("DELETE THE SHOP")}</Button>
                    <Button size="sm" variant="ghost" onClick={() => setConfirmReset(false)}>{tx("KEEP IT")}</Button>
                  </div>
                </>
              )}
            </section>
          </>
        )}
      </main>

      {lesson && (() => {
        const t = TRAINING.find((x) => x.id === lesson);
        return (
          <div className={styles.lessonScrim} role="dialog" aria-modal="true" aria-label={tf('{title} lesson', { title: tx(t.title) })}>
            <div className={styles.lesson}>
              <div className={styles.cardTag}>{tf('TRAINING · {title}', { title: tx(t.title) })}</div>
              {t.lesson.map((para) => <p key={para} className={styles.lessonText}>{tx(para)}</p>)}
              <p className={styles.small}><b>{tx("Opens:")}</b> {[...t.pages.map((pg) => tf('TUNE › {page}', { page: pg.toUpperCase() })), ...(t.sections ?? []).map((sc) => tf('the ECU settings on TUNE › {page}', { page: sc.toUpperCase() }))].join(', ')}.</p>
              {t.deeper && <p className={styles.small}><b>{tx("Go deeper:")}</b> {tx(t.deeper)}{onLearn ? '.' : ''}</p>}
              <div className={styles.row}>
                <Button size="sm" onClick={() => setLesson(null)}>{tx("GOT IT")}</Button>
                {onLearn && <Button size="sm" variant="ghost" onClick={onLearn}>{tx("OPEN THE COURSE")}</Button>}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
