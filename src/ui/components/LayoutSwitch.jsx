/**
 * TUNE's table layout switch: breakpoints sized to this engine (16 × 16, from cranking to
 * past its limiter and from overrun to past its peak boost), or the breakpoints the
 * engine's own computer uses where they were read from a real calibration (sim/layouts.js).
 * Shown above AIR, SPARK and FUEL; the career runs on its own tables, so not there.
 */

import React from 'react';

import { ECU_LAYOUTS, PRESET_ECU_LAYOUT, layoutById } from '../../sim/index.js';
import { Seg } from '../primitives/Seg.jsx';
import { T } from '../theme.js';
import { layoutSwitch } from '../state/layoutSwitch.js';
import { useBuild, useSession, useTune } from '../state/StoreProvider.jsx';
import { tf, tx } from '../i18n.js';

/** @returns {React.ReactElement|null} */
export function LayoutSwitch() {
  const [build, dispatch] = useBuild();
  const [tune] = useTune();
  const [session] = useSession();
  if (session.mode === 'career') return null;
  const own = build.presetId ? PRESET_ECU_LAYOUT[build.presetId] : null;
  const active = layoutById(tune.layout);
  const options = [
    { id: 'engine', label: 'Sized to this engine' },
    ...[...new Set([own, ECU_LAYOUTS[active.id] ? active.id : null].filter(Boolean))]
      .map((id) => ({ id, label: ECU_LAYOUTS[id].ecu.split(',')[0] })),
  ];
  return (
    <div data-testid="layout-switch" style={{ margin: '4px 0 10px' }}>
      <div className="th-eyebrow" style={{ fontSize: 9.5, letterSpacing: 1, color: T.ink2, fontWeight: 800, marginBottom: 5 }}>{tx("TABLE LAYOUT")}</div>
      <Seg
        label="Table layout"
        options={options}
        value={active.id === 'game' ? '' : active.id}
        onChange={(id) => dispatch(/** @type {any} */ (layoutSwitch({ build, tune }, String(id))))}
      />
      <div className="th-note" style={{ fontSize: 11, color: T.ink2, marginTop: 6, lineHeight: 1.5 }}>
        {active.id === 'engine'
          ? tf('{rpmN} RPM × {loadN} load breakpoints, from {rpmLo} to {rpmHi} RPM and {kpaLo} to {kpaHi} kPa: the range this engine runs, at the depth of a typical standalone or factory computer. They follow the build: raise the limiter or the boost and the axes grow with it.', {
            rpmN: active.ve.rpm.length,
            loadN: active.ve.load.length,
            rpmLo: active.ve.rpm[0],
            rpmHi: active.ve.rpm[active.ve.rpm.length - 1].toLocaleString('en-US'),
            kpaLo: active.ve.load[active.ve.load.length - 1],
            kpaHi: active.ve.load[0],
          })
          : active.id === 'game'
            ? tx("On the old 8 × 6 grid. Switch to tables sized to this engine.")
            : tf('{name}: the breakpoints of {ecu}, read from its own calibrations. {note}', {
              name: tx(active.label.replace(/^[^(]*\(|\)$/g, '')),
              ecu: tx(active.ecu),
              note: tx(active.note),
            })}
      </div>
    </div>
  );
}
