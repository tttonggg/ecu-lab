/**
 * HOME > Learn How It Works.
 *
 * The plain-language guide: forty-six numbered articles, in reading order, from
 * "an engine is an air pump" through reading a time slip to the published
 * correlations the engine model implements and the limits it does not cross.
 *
 * It is the only screen in the app with NO state of its own and no store read —
 * every word of it is constant — so it is memoised. That matters here more than
 * anywhere: it is the largest block of markup on HOME, the shell re-renders twenty
 * times a second while the engine runs (whichever tab is showing), and without the
 * memo React would walk every article each time to produce exactly the same output. `active` and `onToggle` are its
 * only props, and `onToggle` is stable (see `toggleDashSection` in EcuLab.jsx), so
 * the default shallow comparison is enough.
 */

import { BookOpen } from 'lucide-react';
import React from 'react';

import { BuildSection } from '../../components/BuildSection.jsx';
import { ExpandableInfo } from '../../components/ExpandableInfo.jsx';

import { LearnDeep, TryIt } from './LearnDeep.jsx';

import styles from './LearnScreen.module.css';
import { tx } from '../../i18n.js';

/**
 * @param {object} props
 * @param {boolean} props.active whether this is HOME's open section
 * @param {(section: string) => void} props.onToggle opens or closes a HOME section
 * @returns {React.ReactElement}
 */
function LearnScreenInner({ active, onToggle }) {
  return (
    <BuildSection
      active={active} onClick={() => onToggle('learn')}
      icon={BookOpen} label="Learn How It Works"
      sub="Plain-language guide to engine tuning"
    >
      {/* The course is the way through this subject for someone learning it; the
          articles below are the reference it draws on. */}
      <a className={styles.course} href="#/course">
        <span className={styles.courseTag}>{tx("THE TUNING COURSE")}</span>
        <span className={styles.courseTitle}>{tx("Learn to tune, start to finish")}</span>
        <span className={styles.courseText}>{tx("16 short lessons, about 40 minutes, a lesson at a time. Live game screens, worked maths with your engine's own numbers, a real bolt-on retune, and practice missions that tick themselves off in the game.")}</span>
        <span className={styles.courseCta}>{tx("OPEN THE COURSE ›")}</span>
      </a>
      <div className={styles.intro}>{tx("The articles: read in order, or dip in. Each explains a piece of what the live engine is doing right now.")}</div>
      {/* Reading paths: most readers arrive with a question, not a free afternoon. */}
      <div className={styles.paths}>
        <div className={styles.pathsHead}>{tx("WHERE TO START")}</div>
        <div><b className={styles.em}>{tx("New to tuning:")}</b>  {tx("the Tuning Course above, then 1–5 and 12–16.")}</div>
        <div><b className={styles.em}>{tx("Just fitted a part:")}</b>  {tx("42 and 43, then 45 for a whole job worked through.")}</div>
        <div><b className={styles.em}>{tx("Something is wrong on the dyno:")}</b>  {tx("44, troubleshooting by symptom.")}</div>
        <div><b className={styles.em}>{tx("How the game works it out:")}</b>  {tx("6–11, 26, 39 and 46.")}</div>
      </div>

      <div className={`${styles.part} ${styles.partFirst}`}>{tx("PART 1 · FUNDAMENTALS")}</div>
      <div className={styles.partGoal}>{tx("After this part you can say what the ECU decides, what VE and lambda are, and why timing makes torque until knock stops it.")}</div>

      <ExpandableInfo title="1. The whole thing in one paragraph">
        
        {tx("An engine is an air pump. However much air it swallows decides how much fuel can be burned, and burning fuel is what makes power. The ECU's entire job is to measure the air, add the right amount of fuel, and light it at the right moment. Tuning is adjusting those last two decisions.")}
        <br /><br />{tx("Everything else in this app — cams, turbos, exhaust diameter, compression — exists to change how much air gets in, or how much of that fuel's energy you can safely extract.")}
      </ExpandableInfo>

      <ExpandableInfo title="2. Volumetric efficiency — the master number">
        
        {tx("VE is how completely a cylinder fills compared to its own swept volume. At 100% VE the cylinder takes in exactly its displacement worth of air at the pressure available. Naturally aspirated engines typically peak around 85–100%; the peak sits at the RPM where the intake and exhaust tuning line up best, which is also where peak torque lands.")}
        <br /><br />{tx("VE falls off at high RPM because there simply is not enough time to fill the cylinder, and it falls at very low RPM because gas velocity is too low to help. That curve is the shape of your torque curve.")}
        <br /><br /><b className={styles.em}>{tx("Every hardware choice on BUILD moves this table")}</b>  {tx("— cam duration slides the peak up or down the RPM range, headers and exhaust add flow up top, bore/stroke ratio biases the whole curve. That is why VE is where hardware becomes visible.")}
      </ExpandableInfo>

      <ExpandableInfo title="3. Lambda — the only mixture number that matters">
        
        {tx("Gasoline burns completely at about 14.7 parts air to 1 part fuel. Divide any AFR by its fuel's stoichiometric ratio and you get")} <b className={styles.em}>lambda</b>{tx(": 1.00 is exactly complete combustion, below 1 is rich, above 1 is lean.")}
        <br /><br />{tx("Lambda matters because it means the same thing on every fuel. E85 is stoichiometric at about 9.8:1, so 12.5:1 means something completely different on E85 than on pump gas — but lambda 0.85 is lambda 0.85 on both.")}
        <br /><br />{tx("Best power is slightly rich: around")} <b className={styles.em}>{tx("lambda 0.87")}</b>  {tx("naturally aspirated, and richer still under boost — near 0.83 — because the extra fuel cools the charge and the burn and buys a little knock margin (more on a direct-injected engine, whose fuel evaporates in the cylinder's own air). Leaner than that under load and you lose power while raising both knock risk and exhaust temperature.")}
      </ExpandableInfo>

      <ExpandableInfo title="4. Why timing makes torque, and where it stops">
        
        {tx("Fuel does not explode instantly — it burns over a span of crank rotation. So the spark fires")} <i>before</i>  {tx("top dead center, early enough that the burn is half finished just after the piston turns the corner.")}
        <br /><br />{tx("The number that matters is")} <b className={styles.em}>{tx("MFB50")}</b>  {tx("— the crank angle where 50% of the fuel mass has burned. Put it about 8–10° after TDC and the pressure rise lands where the crank has leverage. This app targets 8.5°.")} <b className={styles.em}>{tx("MBT")}</b>  {tx("— minimum spark for best torque — is not a number looked up in a table: it is simply whatever advance puts MFB50 there for the burn you actually have.")}
        <br /><br />{tx("Too advanced and pressure peaks while the piston is still rising, fighting the crank and cooking the end gas. Too retarded and you are still burning while the piston runs away: wasted energy, hot exhaust. Past MBT you gain almost nothing and risk everything.")}
        <br /><br />{tx("What moves MBT is")} <b className={styles.em}>{tx("burn duration")}</b>{tx(", and the surprise is what does not move it. Burn duration in crank degrees rises only slowly with engine speed — about a quarter more degrees at 7500 RPM than at 1500, where a burn of fixed duration would take five times as many — because turbulence scales with piston speed, so the flame speeds up almost as fast as the crank does. The two things a tuner genuinely moves it with are")} <b className={styles.em}>mixture</b>  {tx("(fastest a little rich of stoichiometric, and falling away much faster on the lean side) and")} <b className={styles.em}>{tx("residual dilution")}</b>  {tx("— leftover burned gas from the previous cycle, which slows the flame and demands more advance.")}
      </ExpandableInfo>

      <ExpandableInfo title="5. Knock — what actually destroys engines">
        
        {tx("Knock is the end gas — the mixture farthest from the spark plug — igniting on its own before the flame front reaches it. Two flame fronts collide and the pressure spike hammers the piston and ring lands.")}
        <br /><br />{tx("The part most explanations leave out is that knock is a")} <b className={styles.em}>{tx("race against time")}</b>{tx(", not a pressure threshold. At any pressure and temperature the end gas survives for a certain time before lighting itself. Every instant of the cycle uses up a slice of that time, and when the slices add up to one whole survival time, it goes. That is what this app runs: an ignition-delay correlation evaluated every crank angle, accumulated until it reaches 1.")}
        <br /><br />{tx("Two things fall straight out.")} <b className={styles.em}>{tx("Engine speed matters twice")}</b>  {tx("— at higher RPM the same crank degrees are fewer milliseconds, so the end gas has less real time to autoignite at identical pressure. And")} <b className={styles.em}>{tx("retard is not purely protective")}</b>{tx(": it lowers peak pressure but drags the burn later, leaving the end gas hot for longer. Usually the pressure drop wins. Not always.")}
        <br /><br />{tx("What buys margin: higher octane, richer mixture, cooler charge, less compression, less boost. But these are not independent knobs being added up — a hot charge at high boost is far worse than \"hot\" plus \"boosted\", because both push the same exponential.")}
        <br /><br /><b className={styles.em}>{tx("Where the limit sits.")}</b>  {tx("On pump fuel, a 10–11:1 naturally aspirated engine is")} <i>knock-limited</i>  {tx("at full throttle through the low and middle revs: it knocks before it reaches best torque (MBT), and only near peak power, where each crank degree lasts fewest milliseconds, does MBT come first. This app's stock V6 on 91 sits about 4° under MBT from 1500 to 4500 RPM and reaches it near 6000. That is why a factory spark table is shaped by its fuel, and why knock control, not bravery, decides the last few degrees.")}
        <br /><br /><b className={styles.em}>{tx("Octane is two numbers.")}</b>  {tx("A pump fuel has a Research octane number (RON, a mild lab test) and a Motor octane number (MON, a hotter one); US pumps post their average, (R+M)/2, so 91 is about 96 RON and 86 MON. Which one your engine behaves like depends on how hot its end gas is for its pressure. Kalghatgi's")} <i>{tx("octane index")}</i>  {tx("weighs them: OI = RON − K × (RON − MON). A boosted, intercooled or direct-injected engine runs cooler for its pressure than the RON test, K goes negative, and pump fuel resists knock better than its RON says; at light load, worse. E85's wide gap between the two (104 and 88) is part of why it shines under boost.")}
        <br /><br /><b className={styles.em}>{tx("Where the fuel is sprayed.")}</b>  {tx("A port injector aims at the back of the hot intake valve, and the fuel boils off the metal, barely cooling the air. A direct injector sprays into the cylinder's own air: measured on the same engine, about 14 °C cooler on gasoline and 49 °C on E85, which is a large part of how direct-injected turbo engines carry 10–11:1 compression on pump fuel where the port-injected turbo engines of the 1990s ran about 8.5:1. BUILD › ENGINE sets which one your engine has.")}
        <br /><br /><b className={styles.em}>{tx("How much is too much?")}</b>  {tx("A common tuner's rule of thumb treats anything sustained above about 2° of retard as a problem to fix, not an operating point. Zero is the target.")}
      </ExpandableInfo>

      <div className={styles.part}>{tx("PART 2 · WHAT THE ECU CALCULATES")}</div>
      <div className={styles.partGoal}>{tx("After this part you can follow the ECU's arithmetic from manifold pressure to injector time to torque, with every symbol in plain words.")}</div>

      {/* Unnumbered, as it was in the reference build: a key to read the numbered
          articles by, not an article in the sequence. */}
      <ExpandableInfo title="Symbol key — plain-English version">
        
        {tx("Read this once and the formulas below stop looking like maths and start looking like a description of what the engine is doing.")}
        <br /><br /><b className={styles.em}>{tx("AIR SIDE")}</b>
        <br /><span className={styles.formula}>{tx("MAP")}</span>  {tx("— manifold absolute pressure.")} <i>{tx("How hard the air is being pushed toward the cylinder.")}</i>  {tx("About 101 kPa is atmospheric; 20-30 kPa at idle, because the throttle is shut and the engine pulls vacuum; above 101 means a turbo is pushing. Formulas need it in pascals, so kPa × 1000.")}
        <br /><br /><span className={styles.formula}>T</span>  {tx("— charge temperature in")} <b className={styles.em}>kelvin</b>{tx(", not celsius: add 273.15 to your °C. It has to be absolute because at 0 K a gas has no volume; celsius has no such meaning, and the formula would break.")}
        <br /><br /><span className={styles.formula}>R</span>  {tx("— the gas constant for air, 287 J/(kg·K).")} <i>{tx("A property of air itself")}</i>  {tx("— never a tuning value; it is the same on every engine on earth.")}
        <br /><br /><span className={styles.formula}>ρ</span>  {tx("(rho) — air density in kg/m³.")} <i>{tx("How much air is actually packed into a given space.")}</i>  {tx("Cold, dense air is more oxygen and more possible power, which is why the same car makes more power on a cold night.")}
        <br /><br /><span className={styles.formula}>{tx("VE")}</span>  {tx("— volumetric efficiency, as a fraction.")} <i>{tx("How good the engine is at filling its own cylinders.")}</i>  {tx("A 95% cell means the cylinder took in 95% of what its volume could hold at that pressure.")}
        <br /><br /><span className={styles.formula}>{tx("V_cyl")}</span>  {tx("— swept volume of ONE cylinder in m³ (displacement ÷ cylinders).")} <span className={styles.formula}>{tx("Vd")}</span>  {tx("— the whole engine's displacement in m³: a 3.5 L engine is 0.0035 m³.")}
        <br /><br /><b className={styles.em}>{tx("FUEL SIDE")}</b>
        <br /><span className={styles.formula}>{tx("stoichRatio")}</span>  {tx("— the air:fuel mass ratio at which fuel and oxygen exactly consume each other.")} <i>{tx("A chemical property of the fuel, not a choice:")}</i>  {tx("14.7:1 for gasoline, 9.8:1 for E85.")}
        <br /><br /><span className={styles.formula}>λ</span>  {tx("(lambda) — measured AFR ÷ that fuel's stoichRatio.")} <i>{tx("How rich or lean you are, expressed so it means the same thing on any fuel.")}</i>  {tx("1.00 is exactly balanced, 0.85 is 15% more fuel than strictly needed — rich, and where power lives — and 1.10 is lean.")}
        <br /><br /><span className={styles.formula}>{tx("LHV")}</span>  {tx("— lower heating value, J/kg.")} <i>{tx("How much energy is in a kilogram of the fuel.")}</i>  {tx("Gasoline about 44 MJ/kg, E85 about 29.2 MJ/kg. E85 has less energy per kilogram but you burn far more kilograms, which is why the power comes out similar.")}
        <br /><br /><span className={styles.formula}>{tx("PW")}</span>  {tx("— injector pulse width, milliseconds.")} <i>{tx("How long the injector is held open.")}</i>  {tx("The ECU does not command fuel; it commands time.")}
        <br /><br /><b className={styles.em}>{tx("OUTPUT SIDE")}</b>
        <br /><span className={styles.formula}>{tx("CR")}</span>  {tx("— compression ratio: 10.3 means the mixture is squeezed into 1/10.3 of its starting volume.")}
        <br /><br /><span className={styles.formula}>η</span>  {tx("(eta) — thermal efficiency, a fraction between 0 and 1.")} <i>{tx("The share of the fuel's chemical energy that becomes work instead of heat out of the exhaust.")}</i>  {tx("Around 0.35 is typical; most of a fuel's energy genuinely leaves as heat.")}
        <br /><br /><span className={styles.formula}>{tx("MEP")}</span>  {tx("— mean effective pressure.")} <i>{tx("The single average pressure that, pushing on the piston for one stroke, would do the same work the real, varying pressure does.")}</i>  {tx("It lets engines of different sizes be compared fairly, and comes in three kinds:")}
        <br /><span className={styles.formula}>{tx("IMEP")}</span>  {tx("— what combustion produced on the piston")}
        <br /><span className={styles.formula}>{tx("FMEP")}</span>  {tx("— what the engine spends on itself: rubbing friction, pumping air past a closed throttle, compressing valve springs")}
        <br /><span className={styles.formula}>{tx("BMEP")}</span>  {tx("— what is left and reaches the crank, IMEP − FMEP")}
        <br />{tx("A healthy naturally aspirated engine peaks around 11–14 bar BMEP. Below zero, the engine cannot even pay for its own losses — which is exactly what engine braking is.")}
        <br /><br /><span className={styles.formula}>{tx("MBT")}</span>  {tx("— minimum spark advance for best torque.")} <i>{tx("The least advance that still makes maximum power.")}</i>  {tx("\"Minimum\" matters: past MBT you gain nothing and only add knock risk.")}
        <br /><br /><b className={styles.em}>{tx("TWO CONSTANTS THAT LOOK ARBITRARY")}</b>
        <br /><span className={styles.formula}>4π</span>  {tx("in the torque formula: a four-stroke fires once every")} <b className={styles.em}>two</b>  {tx("crank revolutions. Work per cycle is MEP × Vd, and two revolutions is 4π radians, so torque = work ÷ angle = MEP × Vd ÷ 4π. A two-stroke fires every revolution and uses 2π.")}
        <br /><br /><span className={styles.formula}>120000</span>  {tx("in the duty-cycle formula: one injection per two revolutions. Two revolutions at N rpm take 2 ÷ (N/60) seconds = 120/N seconds =")} <b className={styles.em}>{tx("120000/N milliseconds")}</b>{tx(". At 7500 rpm that is 16 ms — the injector's whole time budget.")}
      </ExpandableInfo>

      <ExpandableInfo title="6. The control loop, in order">
        
        {tx("Thousands of times a minute, the ECU runs the same sequence:")}
        <br /><br />{tx("read sensors → calculate cylinder air mass → decide open or closed loop → work out required fuel mass → convert that to an injector pulse width → apply fuel trims → look up ignition timing → check for knock → retard if needed → fire injectors and coils → update learned values.")}
        <br /><br />{tx("Everything you edit in this app is one of the lookups inside that loop. The ECU is not deciding anything creative — it is doing arithmetic against your tables, very fast.")}
      </ExpandableInfo>

      <ExpandableInfo title="7. Step 1 — how much air is in the cylinder?">
        
        {tx("This is the ideal gas law, and it is the foundation of every speed-density calculation:")}
        <br /><br /><span className={styles.formula}>{tx("ρ = MAP ÷ (R × T)")}</span><br />
        <span className={styles.formula}>{tx("airCharge = VE × V_cylinder × ρ")}</span>
        <br /><br />{tx("MAP is manifold pressure (about 101 kPa at wide open naturally aspirated, higher with boost, down to ~20 kPa at idle). R is the gas constant for air, 287 J/(kg·K). T is charge temperature.")}
        <br /><br />{tx("Two consequences worth internalising.")} <b className={styles.em}>{tx("Boost raises MAP")}</b>{tx(", so it directly multiplies air mass. And")} <b className={styles.em}>{tx("compressing air heats it")}</b>{tx(", which lowers density and gives some of that gain back — which is the entire reason intercoolers exist. You can watch both in the datalog's MAP and IAT columns.")}
      </ExpandableInfo>

      <ExpandableInfo title="8. Step 2 — how much fuel does that need?">
        
        {tx("Fuel mass follows directly from air mass and your lambda target:")}
        <br /><br /><span className={styles.formula}>{tx("fuelMass = airCharge ÷ (λ × stoichRatio)")}</span>
        <br /><br />{tx("Nothing is fudged here. Because E85's stoichiometric ratio is 9.8 instead of 14.7, the same lambda target automatically demands about 1.5× the fuel mass — it falls straight out of the chemistry, which is why E85 needs a much bigger fuel system for the same power.")}
      </ExpandableInfo>

      <ExpandableInfo title="9. Step 3 — pulse width, and the hard time limit">
        
        {tx("The ECU never commands \"fuel\" — it commands a number of milliseconds. That comes from the required fuel mass and the injector's flow rating, plus deadtime (the ~1 ms an injector takes to physically open):")}
        <br /><br /><span className={styles.formula}>{tx("PW = fuelMass ÷ (injectorCC × density ÷ 60000) + deadtime")}</span><br />
        <span className={styles.formula}>{tx("cycleTime = 120000 ÷ RPM  (ms per 720° cycle)")}</span><br />
        <span className={styles.formula}>{tx("duty% = PW ÷ cycleTime × 100")}</span>
        <br /><br />{tx("A four-stroke injects once every two crank revolutions, so at 7500 RPM there are only 16 ms in a cycle. An injector needing 15 of them is at 94% duty. Past about 90% there is no time left, and the mixture goes lean")} <i>{tx("no matter what your AFR table says")}</i>{tx(". This is a physical wall, not a calibration choice.")}
        <br /><br /><b className={styles.em}>{tx("Critical:")}</b>  {tx("the ECU calculates that pulse width for the injector size it has been")} <i>told</i>  {tx("is fitted. Fit bigger injectors without updating the injector scaling on TUNE → INJECTORS and every pulse delivers proportionally more fuel than intended — the engine runs rich everywhere regardless of your tables.")}
      </ExpandableInfo>

      <ExpandableInfo title="10. Step 4 — open loop, closed loop, and fuel trims">
        
        {tx("At part throttle the ECU runs")} <b className={styles.em}>{tx("closed loop")}</b>{tx(": it reads the oxygen sensor and corrects fuelling in real time.")} <b className={styles.em}>{tx("Short term fuel trim (STFT)")}</b>  {tx("is that instant correction;")} <b className={styles.em}>{tx("long term fuel trim (LTFT)")}</b>  {tx("is what it has learned and stored over time. Watch both on the HOME gauges — fit an intake without rescaling the MAF and you can see STFT swing, then hand off to LTFT as it learns.")}
        <br /><br />{tx("Above roughly 85 kPa the ECU switches to")} <b className={styles.em}>{tx("open loop")}</b>  {tx("and stops listening to the O2 sensor entirely, following your tables blind. That is deliberate — at wide open throttle you want a rich power mixture, not stoichiometric.")}
        <br /><br />{tx("It is also why")} <b className={styles.em}>{tx("wide open throttle is where a bad tune bites")}</b>{tx(". Errors that closed loop quietly papers over at cruise pass straight through at full load.")}
      </ExpandableInfo>

      <ExpandableInfo title="11. Step 5 — from combustion to torque at the wheels">
        
        {tx("Fuel energy becomes indicated work on the piston, then the engine pays its own bills. The work is not estimated — the simulator integrates one cylinder through the closed part of its cycle, two crank degrees at a time:")}
        <br /><br /><span className={styles.formula}>{tx("dQ = Wiebe burn fraction × fuel energy")}</span><br />
        <span className={styles.formula}>{tx("dp = (γ−1)/V × dQ − γ × p/V × dV")}</span><br />
        <span className={styles.formula}>{tx("IMEP = ∮ p dV ÷ V_cyl")}</span><br />
        <span className={styles.formula}>{tx("PMEP = exhaust pressure − intake pressure")}</span><br />
        <span className={styles.formula}>{tx("BMEP = IMEP − friction − PMEP")}</span><br />
        <span className={styles.formula}>{tx("torque = BMEP × Vd ÷ 4π")}</span>
        <br /><br /><b className={styles.em}>{tx("Why integrate instead of multiply?")}</b>  {tx("Because spark timing does not scale the work done — it moves")} <i>when</i>  {tx("the heat arrives relative to a piston that is somewhere different at every crank angle. Burn too early and rising pressure fights the piston still coming up. Too late and the burn happens into a cylinder already expanding. MBT is where those two losses balance, and it falls out of the integration rather than being looked up.")}
        <br /><br />{tx("Raising compression makes power the honest way here: a smaller clearance volume means a longer expansion, and the integral simply comes out bigger.")}
        <br /><br /><b className={styles.em}>{tx("Pumping loss")}</b>  {tx("is the one people forget: at part throttle the engine is working hard to breathe against a closed throttle, and that shows up as wasted work. Under boost it flips — if the turbine is not choking the exhaust harder than the compressor is filling the intake, the gas-exchange loop can actually hand work back.")}
      </ExpandableInfo>

      <div className={styles.part}>{tx("PART 3 · THE TUNING PROCESS")}</div>
      <div className={styles.partGoal}>{tx("After this part you can run the tuning loop, read a datalog, and tell a calibration fault from a hardware limit.")}</div>

      <ExpandableInfo title="12. The loop: change → pull → read → adjust">
        
        {tx("This is the whole method, and it is not a simplification:")}
        <br /><br /><b className={styles.em}>{tx("1. Change one thing.")}</b>  {tx("One table region, one hardware item. Change three and you will not know which one mattered.")}
        <br /><br /><b className={styles.em}>{tx("2. Run a pull.")}</b>  {tx("Nothing is known until it is measured. There is no preview in this app on purpose.")}
        <br /><br /><b className={styles.em}>{tx("3. Read the log first.")}</b>  {tx("Before looking at the power number, read the Pull Log and check the datalog for gaps between commanded and actual. Power that came with 6° of knock retard is not power you keep.")}
        <br /><br /><b className={styles.em}>{tx("4. Adjust and repeat.")}</b>  {tx("The next pull draws the previous one dashed behind it (labelled Prev), so you can see whether the change helped, and where. Pin a pull on DYNO › HISTORY to compare against it instead. Small logged steps beat big guesses, every time.")}
        <br /><br /><TryIt href="#/dyno/result">{tx("DYNO")}</TryIt>
      </ExpandableInfo>

      <ExpandableInfo title="13. A worked example — first turbo tune">
        
        {tx("Fit a turbo on BUILD, set its boost curve to about 8 psi, and run a pull without touching the tables. It will score terribly, and here is why: a factory naturally-aspirated calibration has no real tuning above 101 kPa, so the boost rows are just a copy of the wide-open-throttle row — far too much timing for the cylinder pressure you have just created, and leaner (12.6–13.2:1) than boost wants.")}
        <br /><br /><b className={styles.em}>{tx("Read the log.")}</b>  {tx("It will report knock across most of the range, with the RPM band and how many degrees the ECU pulled.")}
        <br /><br /><b className={styles.em}>{tx("Set the fuel first.")}</b>  {tx("Tuners work fuel before timing, because the knock limit and best-torque timing both move with the mixture. On FUEL, richen the 150 and 200 kPa rows toward lambda 0.83 (about 12.2:1 on gasoline) — the cooling the extra fuel brings is what boost needs. The pull log lists its entries in this same order: setup, fuel, spark, boost.")}
        <br /><br /><b className={styles.em}>{tx("Then the timing.")}</b>  {tx("On SPARK, pull the 150 and 200 kPa rows down; the richer mixture bought a few tenths of a degree, not the whole fix. A common rule of thumb is 1–1.5° per psi of boost — about 3–4.5° per 20 kPa — and this app's stock V6 wants a little more, about 5°: at 3500 RPM its knock limit falls from about 19° at 100 kPa to about 9° at 140 kPa, and past top dead centre by 200 kPa. A 10.3:1 port-injected engine on 91 without an intercooler simply cannot take 14 psi; at 8 psi it has about 5° to work with. Pull again.")}
        <br /><br /><b className={styles.em}>{tx("Then check the fuel system.")}</b>  {tx("If the log reports injectors maxed, that is hardware: fit bigger injectors and set the matching injector scaling on TUNE → INJECTORS, or ask for less boost. Nothing in the tables can create fuel that the injectors have no time to deliver.")}
      </ExpandableInfo>

      <ExpandableInfo title="14. How to read the datalog columns">
        
        {tx("The datalog is where diagnosis actually happens. Read it in pairs:")}
        <br /><br /><b className={styles.em}>{tx("Timing: asked → got")}</b>  {tx("— if they differ, the ECU overrode you. That is knock retard, and the gap is roughly how far past the limit your table was (the ECU retards in whole steps, so it can pull a little more than the overshoot).")}
        <br /><br /><b className={styles.em}>{tx("Mixture: asked → got")}</b>  {tx("— if actual is not what you commanded, the cause is upstream of the fuel table: usually MAF scaling or injectors out of duty. Do not \"fix\" it by editing fuel cells; fix the cause.")}
        <br /><br /><b className={styles.em}>{tx("Airflow")}</b>  {tx("— an engine near 300 hp flows around 210–230 g/s at peak power, about what a real one needs (article 39), which is a quick sanity check on whether your VE table is plausible.")}
        <br /><br /><b className={styles.em}>{tx("Injectors")}</b>  {tx("— duty above 90% is the wall.")} <b className={styles.em}>{tx("Heat")}</b>  {tx("— sustained EGT above about 950–1000°C cooks turbines and valves; it rises with retarded timing and as the mixture leans toward stoichiometric, and a rich mixture is what pulls it back down: going from 13.5 to 11:1 cools it by about 60 °C here, as on a real engine.")}
        <br /><br /><TryIt href="#/dyno/data">{tx("DYNO › DATALOG")}</TryIt>
      </ExpandableInfo>

      <ExpandableInfo title="15. What tuning can fix, and what it can't">
        <b className={styles.em}>{tx("Calibration faults — tables fix these completely:")}</b>  {tx("knock (pull timing), lean or rich mixture (AFR table), MAF drift after an intake change (MAF scalar), injector mismatch (set the ECU injector size). Fix the cause and the score recovers.")}
        <br /><br /><b className={styles.em}>{tx("Physical limits — no table touches these:")}</b>  {tx("injectors out of duty cycle, valve float, a compressor past its efficient range, a cam that has moved the powerband somewhere you did not want. The Pull Log always names both routes when you hit one: change the hardware, or ask less of it.")}
        <br /><br />{tx("Knowing which kind of problem you are looking at is most of what separates a tuner from someone guessing at numbers.")}
      </ExpandableInfo>

      <ExpandableInfo title="16. Habits that keep engines alive">
        
        {tx("Target zero knock, not \"acceptable\" knock. Stay on the rich side of best power until you have confirmed margin. Never chase a number you have not measured. When something looks wrong, find the cause rather than compensating for it downstream — a MAF error corrected by bending the AFR table will be wrong again the moment load changes.")}
        <br /><br />{tx("And watch engine health on HOME. Damage here accumulates the way it does in reality: a few destructive pulls, not one dramatic failure.")}
      </ExpandableInfo>

      <div className={styles.part}>{tx("PART 4 · GETTING IT TO THE GROUND")}</div>
      <div className={styles.partGoal}>{tx("After this part you can explain why the same power runs different times: gearing, grip, weight transfer and drag.")}</div>

      <ExpandableInfo title="17. A torque curve is only half of acceleration">
        
        {tx("Everything up to here has been about making torque. The DRAG page is about what happens to it next, and it runs on four equations:")}
        <br /><br /><span className={styles.formula}>{tx("wheelTorque = engineTorque × gearRatio × finalDrive")}</span><br />
        <span className={styles.formula}>{tx("F_max = μ × N")}</span><br />
        <span className={styles.formula}>ΔN = m × a × h ÷ L</span><br />
        <span className={styles.formula}>{tx("F_aero = ½ × ρ × Cd × A × v²")}</span>
        <br /><br />{tx("Gearing multiplies torque and divides speed by exactly the same factor. Grip sets a hard ceiling no amount of power can pass. Weight transfer raises that ceiling as you accelerate. Aerodynamic drag rises with the square of speed, so it is nothing at the line and everything at the trap.")}
        <br /><br />{tx("This is why two engines with the same peak horsepower can run very different times, and why the")} <i>shape</i>  {tx("of a powerband — how much area is under the curve, and where — matters more than its highest point.")}
      </ExpandableInfo>

      <ExpandableInfo title="18. Gearing — torque multiplication, and what it costs">
        
        {tx("A 3.79 first gear with a 3.54 final drive multiplies engine torque by")} <b className={styles.em}>13.4×</b>  {tx("before it reaches the tyre. Nothing about the engine changed; that multiplication is why first gear lights the tyres and sixth cannot.")}
        <br /><br />{tx("The trade is exact. The same ratio divides road speed by 13.4, so you run out of revs almost immediately. Gearing never creates energy — it trades force against speed:")}
        <br /><br /><span className={styles.formula}>{tx("v = RPM × 2π × tyreRadius ÷ (60 × gearRatio × finalDrive)")}</span>
        <br /><br />{tx("There is a second cost people forget. The engine, gearbox and wheels have to be spun up as well as pushed along, so they act as extra mass — and referred to the road that inertia scales with the")} <b className={styles.em}>square</b>  {tx("of the ratio. A very short first gear can add twenty per cent to a car's effective weight while it is engaged, and by top gear that penalty has almost vanished. It is also why lighter wheels help more than the same weight taken out of the boot: wheel inertia is geared to the road at 1:1 in every gear.")}
        <br /><br />{tx("Choosing ratios is really choosing where in the rev range you spend your time. Keep the engine near peak torque as much as possible and you will beat a car with more peak power that falls out of its band on every shift.")}
      </ExpandableInfo>

      <ExpandableInfo title="19. Grip — the ceiling nothing gets past">
        
        {tx("Torque you cannot transmit is just smoke:")}
        <br /><br /><span className={styles.formula}>{tx("F_max = μ × N")}</span>
        <br /><br />{tx("Typical values: street tyres")} <b className={styles.em}>0.8–0.9</b>{tx(", good summer tyres near")} <b className={styles.em}>1.0</b>{tx(", racing slicks")} <b className={styles.em}>1.7–1.9</b>{tx(", prepared drag surfaces higher again. Since F = ma, μ is directly a ceiling on acceleration in g — and on a rear-drive car only about 47% of the weight sits over the driven axle at rest, so the real launch limit is far below even that.")}
        <br /><br /><b className={styles.em}>{tx("Weight transfer is what rescues it.")}</b>  {tx("Accelerating shifts load rearward by ΔN = m·a·h ÷ L, so grip grows with the very acceleration it enables. That is why a rear-drive car out-launches its static weight distribution, why a taller centre of gravity genuinely helps at the strip even though it hurts everywhere else, and why all-wheel drive wins anyway — it starts with every kilogram already over a driven wheel.")}
        <br /><br /><b className={styles.em}>{tx("One result surprises people.")}</b>  {tx("When the tyre is the limit, every term carries the mass and it cancels:")}
        <br /><br /><span className={styles.formula}>a = μ·g·f ÷ (1 − μ·h/L)</span>
        <br /><br />{tx("Adding weight to a car that is already spinning its tyres does not slow the launch at all. It slows everything after it, once grip stops being what is holding the car back. You can watch this on the DRAG page: put a huge engine on street tyres, then change the body, and the 60-foot time barely moves while the ET does.")}
      </ExpandableInfo>

      <ExpandableInfo title="20. What actually slows the car down">
        
        {tx("Three forces oppose you, and they dominate at different points on the strip.")}
        <br /><br /><span className={styles.formula}>{tx("F_aero = ½ × ρ × Cd × A × v²")}</span>
        <br /><br />{tx("Aerodynamic drag rises with the")} <b className={styles.em}>square</b>  {tx("of speed — double the speed, quadruple the force. It is almost nothing at launch and enormous at the trap, which is exactly why trap speed is a far better measure of power than elapsed time, and why elapsed time is dominated by traction and gearing instead. The ρ here is the same air density the engine model uses, from the same gas law.")}
        <br /><br /><span className={styles.formula}>{tx("F_roll = Crr × m × g")}</span>
        <br /><br />{tx("Rolling resistance is roughly constant, typically 1–1.5% of weight, and matters most where drag does not.")}
        <br /><br />{tx("And whatever is left over is acceleration:")} <span className={styles.formula}>{tx("a = (F_tractive − F_aero − F_roll) ÷ m_effective")}</span>
      </ExpandableInfo>

      <ExpandableInfo title="21. Reading a time slip">
        
        {tx("A time slip is a datalog, and it is read the same way — in pairs, looking for which number disagrees with which.")}
        <br /><br /><b className={styles.em}>{tx("Sixty-foot time")}</b>  {tx("is the launch: traction, gearing, and how well the car left the line. It is the single biggest lever on elapsed time for most street cars, and it has almost nothing to do with peak power.")}
        <br /><br /><b className={styles.em}>{tx("Trap speed")}</b>  {tx("is power to weight, because at the far end drag dominates and only sustained power holds speed against it. Two cars can share an elapsed time with very different trap speeds — the one trapping faster has more power and launched worse.")}
        <br /><br /><b className={styles.em}>{tx("Elapsed time")}</b>  {tx("is the combination, so improving it means working out which half is costing you. High trap but poor ET means grip and gearing, not more boost. Low trap means you actually need power. That is the same diagnostic habit as reading a pull log: find the cause, do not compensate for it downstream.")}
      </ExpandableInfo>

      <div className={styles.part}>{tx("PART 5 · WHAT THE SIMULATOR IS DOING")}</div>
      <div className={styles.partGoal}>{tx("After this part you can say where the model's numbers come from, what the rest of the ECU does, and where the simulator simplifies.")}</div>

      <ExpandableInfo title="22. The turbo is a machine, not a boost knob">
        
        {tx("A compressor is not a pump that delivers whatever number you type. It is a wheel with a")} <b className={styles.em}>map</b>{tx(": for a given pressure ratio it can only pass so much air, and it is only efficient in the middle of that map.")}
        <br /><br />{tx("Off the left edge is")} <b className={styles.em}>surge</b>  {tx("— too little flow for the pressure being asked, and the air stalls off the blades and reverses. Off the right edge is")} <b className={styles.em}>choke</b>{tx(", and this one is a hard wall rather than a penalty: once the inducer reaches the speed of sound, no more air goes through it at any shaft speed. Asking for more boost past that point does nothing at all.")}
        <br /><br />{tx("What actually sets boost is an")} <b className={styles.em}>{tx("energy balance")}</b>{tx(". The turbine takes power out of the exhaust; the compressor spends it on the intake. Boost is wherever those two settle. That is why exhaust temperature and turbine size change boost without you touching the target, and why a wastegate lowers backpressure the moment it cracks open.")}
        <br /><br />{tx("Boost builds from nothing as the turbo spools, and it stops at the first pressure the turbine cannot hold. At low RPM that is usually the surge line: past it the compressor cannot hold the pressure at so little flow. So asking for 15 psi at 2000 RPM gets you what the turbo can make there, never less than asking for 5 would.")}
        <br /><br />{tx("So when the app refuses you boost, it is not a rule — it is the hardware. Change the turbine, the compressor, or how much exhaust energy you are making.")}
        <br /><br /><b className={styles.em}>{tx("Big engines run out of compressor.")}</b>  {tx("A 7-litre V8 at 7500 RPM and 10 psi asks for roughly 80 lb/min of air; one Large compressor here chokes near 66. The boost falls away before redline however high you set the target, and the small turbine that came with it dams the exhaust on the way out. That is why big engines so often run")} <b className={styles.em}>{tx("twin turbos")}</b>{tx(": two in parallel, each with its own compressor and turbine, pass twice the air at the same boost. BUILD › Induction has a Single/Twin picker, with a line comparing what your engine needs at the rev limit to where the fitted compressors choke.")}
      </ExpandableInfo>

      <ExpandableInfo title="23. What boost costs: pumping work and backpressure">
        
        {tx("Boost is usually taught as free power. It is not, and the bill arrives in two places.")}
        <br /><br />{tx("First,")} <b className={styles.em}>{tx("pumping work")}</b>{tx(". Every cycle the engine has to push the exhaust out against whatever pressure is in the manifold and draw the next charge in. The cost is the difference between exhaust pressure and intake pressure. With a small or nearly choked turbine, exhaust manifold pressure can run well above boost pressure — so the engine is pushing out harder than it is being fed, and that is a straight torque loss before the crank sees anything.")}
        <br /><br />{tx("Second,")} <b className={styles.em}>residuals</b>{tx(". High exhaust pressure relative to intake pressure means more burned gas stays behind, or backflows during overlap. That hot, inert leftover does two things: it slows the flame (so MBT moves, see article 4) and it raises the starting temperature of the next charge — which feeds straight into the knock clock from article 5.")}
        <br /><br />{tx("This is the real reason turbine sizing matters, and why two setups making identical boost can be nothing alike to drive.")}
      </ExpandableInfo>

      <ExpandableInfo title="24. Where the heat actually goes">
        
        {tx("Burning fuel does not hand all its energy to the piston. A large share goes through the chamber walls to the coolant, and the rate depends on how fast the gas is moving and how hot it is — not on a fixed percentage.")}
        <br /><br />{tx("This app uses the standard correlation for that (Woschni), against a wall at roughly 450 K and an area that grows as the piston uncovers the bore. Heat loss is therefore worst where gas velocity and temperature are highest: right around peak pressure.")}
        <br /><br />{tx("The other thing most simple models get wrong is that burned and unburned gas are not the same substance. Hot burned products have a lower ratio of specific heats than cool unburned charge. Treating the whole cylinder as unburned air overstates peak pressure — by about 7% in this app's engine at full throttle. This app carries")} <b className={styles.em}>{tx("two zones")}</b>  {tx("and blends between them by how much has burned so far, with dissociation — high-temperature products holding energy back — worked out from its chemical equilibrium at every step and handed back to the gas as it cools.")}
        <br /><br />{tx("That is why the exhaust gas temperature in the datalog responds to timing the way it does: retard leaves more heat release happening late, and the gas leaves before it has given it up.")}
      </ExpandableInfo>

      <ExpandableInfo title="25. Why the textbook Otto cycle is not your engine">
        
        {tx("Physics classes teach the")} <b className={styles.em}>{tx("air-standard Otto cycle")}</b>{tx(", whose efficiency is a famously tidy formula depending on compression ratio alone. Interactive versions are worth playing with — see article 27 — because they build the right intuition about compression and about why heat must be thrown away.")}
        <br /><br />{tx("But NASA's own primer states the assumptions plainly: no heat crossing the walls, no friction, and \"instantaneous burning occurring at constant volume\". Your engine does none of those. Combustion takes 40 to 60 crank degrees, heat leaves through the walls the whole time (article 24), the working fluid changes composition as it burns, the cylinder never empties cleanly (article 23), and spark timing has consequences (article 5).")}
        <br /><br />{tx("Every one of those is a place a real engine loses efficiency — and every one is a place a")} <b className={styles.em}>{tx("tuner has leverage")}</b>{tx(". If the ideal cycle were accurate there would be nothing to tune but compression ratio.")}
        <br /><br />{tx("NASA adds that real losses \"are normally accounted for by efficiency factors which multiply and modify the ideal result\". That multiply-by-a-factor approach is exactly what this app used to do and no longer does: it integrates pressure through the cycle and takes the work out. The fitted realization factor was deleted once the cycle was solved properly.")}
      </ExpandableInfo>

      <ExpandableInfo title="26. Where the engine model comes from">
        
        {tx("The physics is not invented for this app. It implements published correlations, so the numbers can be checked against the literature rather than taken on trust.")}
        <br /><br /><b className={styles.em}>{tx("Combustion.")}</b>  {tx("Wiebe (Vibe) function for mass-burned fraction. Heywood,")} <i>{tx("Internal Combustion Engine Fundamentals")}</i>  {tx("(McGraw-Hill, 2nd ed. 2018) for the two-zone treatment and the 8–10° ATDC MFB50 optimum in article 4.")}
        <br /><br /><b className={styles.em}>{tx("Knock.")}</b>  {tx("Douaud & Eyzat, \"Four-Octane-Number Method for Predicting the Anti-Knock Behavior of Fuels and Engines\", SAE 780080 (1978) — the ignition-delay correlation. Livengood & Wu, 5th Symposium on Combustion (1955) — the integral that accumulates it. Together these are article 5.")}
        <br /><br /><b className={styles.em}>{tx("Heat transfer.")}</b>  {tx("Woschni, SAE 670931 (1967). Article 24.")}
        <br /><br /><b className={styles.em}>{tx("Control and gas exchange.")}</b>  {tx("Guzzella & Onder,")} <i>{tx("Introduction to Modeling and Control of Internal Combustion Engine Systems")}</i>  {tx("(Springer, 2nd ed. 2010). Eriksson & Nielsen,")} <i>{tx("Modeling and Control of Engine and Drivetrain Systems")}</i>  {tx("(Wiley, 2014). Blair,")} <i>{tx("Design and Simulation of Four-Stroke Engines")}</i>  {tx("(SAE, 1999).")}
      </ExpandableInfo>

      <ExpandableInfo title="27. Further reading, if you want the fundamentals first">
        
        {tx("This app starts partway up. If the ideal cycle or the chemistry is new to you, these are better first stops.")}
        <br /><br /><b className={styles.em}>{tx("The ideal cycle.")}</b>  {tx("NASA Glenn's Beginner's Guide sets out the Otto cycle and names its assumptions. PhysSandbox has interactive P–V comparisons of the Otto, Diesel, Carnot and Stirling cycles. New3JCN publishes 350+ browser physics simulations under CC BY 4.0, including gas laws and P–V diagrams.")}
        <br /><br /><b className={styles.em}>{tx("Combustion chemistry.")}</b>  {tx("Argonne National Laboratory's combustion programme, for how detailed reaction kinetics and fuel autoignition are actually modelled — the research-grade version of what article 5 approximates.")}
        <br /><br /><b className={styles.em}>{tx("Engines and emissions generally.")}</b>  {tx("The US Department of Energy's internal combustion engine overview, and the Royal Society of Chemistry's material on the chemistry of car engines, for combustion products and aftertreatment — the subject article 28 explains this app leaves out.")}
      </ExpandableInfo>

      <ExpandableInfo title="28. What this model does not do">
        
        {tx("An accurate simulator is worth more if it is honest about its edges. Three matter.")}
        <br /><br /><b className={styles.em}>{tx("Autoignition is a correlation, not chemistry.")}</b>  {tx("Article 5's survival time comes from a published empirical fit — the standard engineering approach, good across normal running. But real autoignition is a branching chain reaction through hundreds of intermediate species, and it does something the fit cannot: over one band of temperature gasoline gets")} <i>harder</i>  {tx("to ignite as it gets hotter, and can light in two stages. Laboratories model this with detailed kinetic mechanisms and large computers. A browser cannot.")}
        <br /><br /><b className={styles.em}>{tx("There is no emissions chemistry.")}</b>  {tx("Nothing here computes NOx, carbon monoxide or unburned hydrocarbons. So the app can say what lambda does to power and to knock, but never what it does to what leaves the pipe. Worth knowing: the narrow band around lambda 1.00 exists mainly because a three-way catalyst only converts all three pollutants at once inside it. Closed loop is an emissions strategy first.")}
        <br /><br /><b className={styles.em}>{tx("Fuel is a few properties, not a mixture.")}</b>  {tx("Pump gasoline blends hundreds of hydrocarbons. Here each fuel carries a stoichiometric ratio, density, heating value, latent heat and antiknock index — enough for a tuner's decisions, not enough to say anything about distillation or seasonal blending.")}
      </ExpandableInfo>

      <ExpandableInfo title="29. Why the engine sounds the way it does">
        
        {tx("The sound here is not a recording. It is built live from what the engine is doing, so the things you change are the things you hear.")}
        <br /><br /><b className={styles.em}>{tx("An exhaust note is a train of pulses.")}</b>  {tx("Every time a cylinder's exhaust valve opens, the gas still inside it at several bar rushes out — the blowdown — and then the piston pushes out what is left. A pipe radiates the")} <i>{tx("rate of change")}</i>  {tx("of the flow leaving it, so each event is heard as a sharp edge as the valve cracks, a rush of turbulence while the gas leaves near the speed of sound, and a softer swell as the piston pushes. How often they come is set by engine speed and cylinder count:")}
        <br /><span className={styles.formula}>{tx("firing Hz = RPM ÷ 60 × cylinders ÷ 2")}</span>
        <br /><b className={styles.em}>{tx("Where the pulses fall is the layout.")}</b>  {tx("Each pulse is placed at the crank angle that cylinder actually fires at. A cross-plane V8's banks are offset, so at 3000 RPM its pulses arrive 3.6, 5.0 and 6.4 ms apart instead of an even 5.0 — and that unevenness")} <i>is</i>  {tx("the rumble. Even-fire the same engine and it stops sounding like a V8. A 60/120° V6 fires evenly and rings hard and hornlike. A four fires twice a revolution, far enough apart to hear separately, which is the hollow four-cylinder sound.")}
        <br /><br /><b className={styles.em}>{tx("Every pulse is computed, not drawn.")}</b> For each event the app works out the flow through the valve step by step: the cylinder starts at the pressure the burn left it at, the valve opens along the cam's flank, the gas leaves choked and then subsonic, and the piston moves as the crank turns. So the tune is in the sound — more timing, boost or load leaves more pressure at valve opening and a harder bark; a closed throttle leaves the cylinder below the pipe, so gas rushes back in first and the note goes soft. The valve opens over fixed crank degrees, so at idle an event takes about 13 ms and thuds, and at 6000 RPM it takes under 2 and cracks.
        <br /><br /><b className={styles.em}>{tx("No two cycles are the same.")}</b> A real engine never repeats itself, and a repeated cycle is the fastest way to make one sound synthetic. One cycle resembles the next only loosely — engine research puts the correlation between consecutive cycles at about 0.3 to 0.6. So three things vary here, as they do in the metal: combustion scatters from cycle to cycle (the pressure late in the stroke varies by roughly 5% at full throttle and more at light load), each cylinder breathes a few percent differently from its neighbours, and a strong cycle speeds the crank so the next event arrives a touch early — at idle, that is; the flywheel's energy grows with the square of engine speed, so at 4000 RPM the same cycle barely moves it and a fast engine keeps near-perfect time. On a fuel cut — the overrun and the limiter — nothing is burning, so there is nothing to scatter: the cylinders pump the same charge out every cycle. Every event is computed at every speed — nothing is looped.
        <br /><br /><b className={styles.em}>{tx("The pipes turn pulses into a note.")}</b> On its way out, each pulse runs through the primaries, the collector, the converter, the muffler and the tailpipe. Every one of those is a tube, and a pressure wave runs down a tube at the local speed of sound. Wherever the pipe changes size, part of the wave bounces back — upside down where it widens, which is exactly what a collector and a muffler's chambers are for — and part carries on. The walls, the converter's honeycomb and the muffler's packing soak up energy, the treble fastest. At the open end the bass reflects back up the pipe and the treble escapes. So the system rings at many frequencies at once, each fading at its own rate:
        <br /><span className={styles.formula}>{tx("a tube open at both ends: f = c / 2L  ·  closed at one: f = c / 4L")}</span>
        <br />The app computes that response from your build — every length, area and gas temperature — and plays every pulse through it. That is the same method the best-regarded engine simulators use, except they load a recording of a real exhaust where this one is worked out from yours. A bigger engine with a bigger pipe is a longer, larger system, so it rings lower. Hot gas carries sound faster, so the whole system tunes up as the engine warms and comes on song. A straight-through cat-back swaps a reactive muffler for a perforated tube, so more treble gets out. A turbine takes work out of every pulse and smears what is left, which is why a turbo engine sounds muted.
        <br /><br /><b className={styles.em}>{tx("Why full throttle barks and idle thuds.")}</b> A small pressure wave travels at the speed of sound. A big one does not: the gas in its crest is moving fast, so the crest travels faster than the base and catches up with the front. A full-load pulse sharpens as it runs down the primary, and a sharper front carries more high harmonics — that is the bark, the crack, the rasp. Most of it happens in the primary: the collector is several times wider, so the same gas moves through it far slower and sharpens it far less. At idle the pulses are too small to steepen, so they arrive as soft thuds. The app runs every pulse down its primary and collector this way, so the same engine sounds different at idle, cruising and flat out, as a real one does.
        <br /><br /><b className={styles.em}>{tx("Why a revving engine sings instead of ringing.")}</b> At idle the gas in the pipes barely moves — about 1% of the speed of sound — so the pipes ring freely between pulses, and that ringing is the deep burble of an idle. Flat out, the gas runs down the tailpipe at about a fifth of the speed of sound. Turbulent flow along the walls takes energy out of every wave, and gas rushing past the muffler's perforated core makes its packing absorb far more, so the pipes stop ringing. What is left is carried by the pulses themselves: a note that climbs with the revs, led by the firing frequency. The app works out how fast the gas is moving from the flow of every pulse and damps the pipes to match, so a blip of the throttle opens the note up and a lift lets the pipes ring again.
        <br /><br /><b className={styles.em}>{tx("Each cylinder has its own pipe.")}</b>  {tx("A cast manifold is a log: the end cylinder runs the length of it, the one by the outlet barely any. Those few milliseconds of difference stagger the pulses, which is why a stock engine sounds lumpier than the same engine on headers. Tuned headers are built to equal lengths, so the pulses arrive on their firing intervals. A V's two banks each have their own system, and one is always a little longer than the other.")}
        <br /><br /><b className={styles.em}>{tx("Starting it.")}</b>  {tx("A starter motor turns the engine through a small gear on the flywheel's ring gear — about 135 teeth — so it whines at the crank's revolutions per second times that. Every cylinder coming up on compression slows the crank and every one going over the top lets it run, so the crank surges several times a revolution and the whine rises and falls with it. That is the \"rur-rur-rur\" of an engine turning over: faster for more cylinders, harder for more compression. When it catches, the starter lets go and spins down.")}
        <br /><br /><b className={styles.em}>{tx("What each change does:")}</b>
        <br /><b className={styles.em}>{tx("Cylinder count")}</b>  {tx("— pulse rate and spacing pattern. The biggest single factor.")}
        <br /><b className={styles.em}>{tx("Displacement and bore")}</b>  {tx("— a bigger cylinder has more gas to push out and a bigger valve to push it through, so each event is bigger, and it goes into a longer system, so the note sits lower and deeper.")}
        <br /><b className={styles.em}>{tx("Cam duration")}</b>  {tx("— overlap dilutes the charge at idle, so combustion scatters far more from cycle to cycle and some cycles barely burn. The note surges and stumbles. That is lope.")}
        <br /><b className={styles.em}>{tx("Exhaust")}</b>  {tx("— a bigger pipe restricts less and rings lower; a cat-back lets more treble out; headers line the cylinders' pulses up and smooth the note.")}
        <br /><b className={styles.em}>{tx("Intake")}</b>  {tx("— induction noise rising with airflow.")}
        <br /><b className={styles.em}>{tx("Turbo")}</b>  {tx("— the whistle is the compressor's blade-pass tone tracking shaft speed; the rush is air actually being moved. On a small engine that induction noise dominates, which is why a turbo four whooshes rather than barks.")}
        <br /><b className={styles.em}>{tx("Ignition timing")}</b>  {tx("— retarded means the burn is still going as the valve opens, dumping energy down the pipe: a harder, raspier note, and a hotter exhaust.")}
        <br /><b className={styles.em}>{tx("Mixture")}</b>  {tx("— rich burns slower and softer; lean is sharp and thin.")}
        <br /><b className={styles.em}>{tx("Compression")}</b>  {tx("— a smaller clearance volume changes how the cylinder empties, and a faster pressure rise gives a harder crack on each pulse.")}
        <br /><b className={styles.em}>{tx("Knock")}</b>  {tx("— a rattly edge, because that is literally what knock is: a shockwave ringing the cylinder.")}
        <br /><b className={styles.em}>{tx("Throttle")}</b>  {tx("— more charge, more pressure at valve opening, and every pulse hits harder. A fuel cut on the limiter or the overrun makes every pulse weaker without going silent, because the cylinders are still pumping air: on the limiter the throttle is still open and the engine stays loud, and on the overrun it falls away towards idle.")}
        <br /><br />{tx("This matters beyond the game. Tuners diagnose by ear constantly — a lumpy idle, a lean rasp, a knock rattle. The sound is data.")}
      </ExpandableInfo>

      <ExpandableInfo title="30. Further reading on engine sound">
        
        {tx("The ideas above are standard acoustics. These explain them properly.")}
        <br /><br /><b className={styles.em}>{tx("Burns Stainless, \"Exhaust Header Theory\".")}</b>  {tx("How pressure waves travel through a header and reflect at an open end — as a negative pressure wave, which is what header tuning uses to scavenge the cylinder — and why collector design changes the wave that comes back.")}
        <br /><br /><b className={styles.em}>{tx("Flatirons, \"Resonance and Reverberation\".")}</b>  {tx("The plain-language version: resonance when tube length matches the wavelength, interference setting tone, and larger diameter giving a louder, more open note.")}
        <br /><br /><b className={styles.em}>{tx("HowStuffWorks, \"How Mufflers Work\".")}</b>  {tx("Why a muffler is not simply a restriction: chambers tuned to cancel particular frequencies, and packing that absorbs broadband energy.")}
        <br /><br /><b className={styles.em}>{tx("Car and Driver, \"Why Various Engine Types Sound So Different\".")}</b>  {tx("Firing intervals and crank arrangement as the origin of layout character — the cross-plane V8 rumble in particular.")}
        <br /><br /><b className={styles.em}>{tx("PhET, \"Sound Waves\"")}</b>  {tx("(University of Colorado Boulder), and")} <b className={styles.em}>{tx("Britannica, \"Sound (physics)\"")}</b>{tx(". The fundamentals underneath all of it: pressure waves, wavelength and frequency, interference, standing waves and resonance. Start here if the rest assumed too much.")}
        <br /><br /><b className={styles.em}>{tx("ScienceDirect, engine noise and vibration.")}</b>  {tx("Reference material on exhaust system acoustics, for the level above this app.")}
      </ExpandableInfo>

      <ExpandableInfo title="31. The rest of the ECU, and why you can mostly leave it alone">
        <b className={styles.em}>{tx("In short:")}</b>  {tx("your three tables are the tune. Everything else on TUNE starts at a working factory setting and only needs you when a log points to it.")}
        <br /><br />{tx("A real ECU reads a base value from each of your tables (air, spark, mixture) and then adjusts it for conditions: engine temperature, intake air temperature, altitude, ethanol, each cylinder. On top of that it runs controllers for boost, cams, idle and knock, and protections that step in when something goes wrong.")}
        <br /><br />{tx("None of these adds power by itself. A correction only changes what the ECU")} <i>{tx("asks for")}</i>{tx("; the engine answers with the same physics as always. Twenty degrees of advance from a correction is worth exactly what twenty degrees in your SPARK table would be.")}
        <br /><br />{tx("Each page on TUNE opens with a short guide: what it is for, when to come to it, and whether anything on it has been changed. An amber dot marks any setting that is not factory, and")} <b className={styles.em}>{tx("Factory")}</b>  {tx("puts a page back.")}
        <br /><br /><b className={styles.em}>{tx("What to do:")}</b>  {tx("tune the three tables first. When a number in the log looks wrong, look at WHERE THE NUMBERS COME FROM on LIVE, which appears while the engine is running (or the engine-management block in the dyno datalog). It lists every adjustment in order, so you can see which one moved it.")}
      </ExpandableInfo>

      <ExpandableInfo title="32. Sensors: the ECU only knows what it measures">
        <b className={styles.em}>{tx("In short:")}</b>  {tx("the ECU sees voltages, not the truth. If its setting for a sensor does not match the sensor fitted, it acts confidently on a wrong number.")}
        <br /><br />{tx("Every sensor sends a voltage. The ECU turns it back into pressure, mixture or temperature using the setting it was given for that part. The part is chosen on BUILD; the setting is on TUNE › SENSORS.")}
        <br /><br /><b className={styles.em}>{tx("MAP sensor.")}</b>  {tx("A 1-bar sensor reads up to atmospheric and stops. On a turbo engine the ECU never sees boost, so it fuels and times every boosted point as if it were at 100 kPa. The engine runs lean and over-advanced exactly where it can least afford it.")}
        <br /><br /><b className={styles.em}>{tx("Wideband.")}</b>  {tx("Controllers use different voltage scales. Read one with another's scale and closed loop steers the")} <i>reading</i>  {tx("onto target while the real mixture is somewhere else.")}
        <br /><br /><b className={styles.em}>{tx("Temperature sensors.")}</b>  {tx("Different makers' sensors disagree by tens of degrees at the same voltage, so the wrong setting means the wrong warm-up fuel and the wrong idle.")}
        <br /><br /><b className={styles.em}>{tx("What to do:")}</b>  {tx("whenever you change a sensor on BUILD, look at the note under it. If it says the ECU does not match, press")} <b className={styles.em}>{tx("Set ECU to match")}</b>{tx(". TUNE › SENSORS lists any mismatch too. To see what a broken sensor does, inject a fault on LIVE.")}
      </ExpandableInfo>

      <ExpandableInfo title="33. Fuel over time: pressure, injector delay and the port wall">
        <b className={styles.em}>{tx("In short:")}</b>  {tx("the ECU does not squirt a weight of fuel; it holds an injector open for a time. Pressure, voltage and a film of fuel on the port walls all change what actually arrives.")}
        <br /><br /><b className={styles.em}>{tx("Fuel pressure.")}</b>  {tx("An injector flows as the square root of the pressure across it. A return-style regulator keeps that pressure constant. A returnless system does not: at 20 psi of boost a 43 psi rail has only 23 psi left across the injector, so it flows about 27% less, unless the ECU corrects for it (TUNE › INJECTORS). A pump that cannot keep up lets pressure sag and leans every cylinder at once.")}
        <br /><br /><b className={styles.em}>{tx("Injector delay.")}</b>  {tx("An injector takes about a millisecond to open, longer on low battery voltage. The ECU adds that delay to every pulse from its dead-time table. A wrong table throws off every short pulse, so idle suffers most.")}
        <br /><br /><b className={styles.em}>{tx("The port wall.")}</b>  {tx("Some fuel lands on the intake port wall and evaporates off it a moment later. When you hold the throttle steady it balances out. Stab the throttle and the wall soaks up fuel, so the engine goes lean for a moment; lift off and the wall gives it back, so it goes rich. Acceleration enrichment is there to cover exactly that, and a cold wall holds much more.")}
        <br /><br /><b className={styles.em}>{tx("Base fuel schedule (BFS).")}</b>  {tx("The pulse the ECU would need for λ 1 on the air it believes. Nissan ECUs log load this way, and it is in the log here too. It is why new injectors are a scaling change first (the injector scaling on TUNE › INJECTORS), and a table change only after.")}
        <br /><br /><b className={styles.em}>{tx("What to do:")}</b>  {tx("after fitting injectors, set the injector scaling on TUNE › INJECTORS to match. On a returnless turbo build, set pressure compensation to “Fixed rail”. If the LIVE log goes lean for a moment on a throttle stab, add acceleration enrichment.")}
      </ExpandableInfo>

      <ExpandableInfo title="34. Knock control listens; it does not know">
        <b className={styles.em}>{tx("In short:")}</b>  {tx("knock control is a microphone with a volume threshold. Set the threshold wrong and it either pulls timing for noise, or misses real knock.")}
        <br /><br />{tx("The knock sensor is a microphone bolted to the block. It hears knock, but it also hears the valves closing, louder at high RPM and with stiff springs. The ECU calls anything louder than its threshold “knock”.")}
        <br /><br /><b className={styles.em}>{tx("Threshold too low:")}</b>  {tx("valve noise counts as knock, so the ECU pulls timing from an engine that is fine, and power goes flat at the top end. This often appears after a cam or spring change.")}
        <br /><br /><b className={styles.em}>{tx("Threshold too high:")}</b>  {tx("real knock goes unheard and keeps going for the whole pull. The log calls this unheard knock, and it wears the engine faster than knock the ECU caught.")}
        <br /><br />{tx("After heavy knock, some ECUs (Nissan's, for one) switch to a safer timing map and stay there until the engine has been quiet for a while.")}
        <br /><br /><b className={styles.em}>{tx("What to do:")}</b>  {tx("never rely on knock control to make a tune safe. Take timing out until the log shows no knock. If the log shows retard at high RPM but no real knock, raise the threshold there.")}
      </ExpandableInfo>

      <ExpandableInfo title="35. Controllers: boost, idle and cams">
        <b className={styles.em}>{tx("In short:")}</b>  {tx("each controller compares what it wants with what it measures and nudges an actuator. Push too hard and it overshoots; too gently and it never gets there.")}
        <br /><br /><b className={styles.em}>{tx("Boost.")}</b>  {tx("The ECU never sets boost directly. It sets how hard the wastegate is held shut, and the turbo makes what it can under that. In closed loop the ECU corrects the wastegate until boost matches the target. The integral part builds up while the turbo spools and can overshoot when boost arrives; overboost protection catches that. A spring-type wastegate cannot hold less than its spring, whatever the ECU asks.")}
        <br /><br /><b className={styles.em}>{tx("Idle.")}</b>  {tx("With your foot off, the ECU holds the engine up on its own: air for slow drift, spark for quick dips, and a kick of extra air the moment the A/C or lights come on. The intake takes about a fifth of a second to respond at idle, so an over-eager controller chases its own delay and hunts.")}
        <br /><br /><b className={styles.em}>{tx("Cams.")}</b>  {tx("A phaser turns a whole camshaft. Advancing the intake closes its valve earlier: more low-RPM torque, less at the top. The AIRFLOW table does not know the cam moved, so a phased engine needs the VE-by-cam-angle correction (AIRFLOW page) to keep the mixture right.")}
        <br /><br /><b className={styles.em}>{tx("What to do:")}</b>  {tx("change one controller setting at a time and watch it on the LIVE log. Put boost next to its target, or RPM next to the idle target, and look for overshoot.")}
      </ExpandableInfo>

      <ExpandableInfo title="36. Protections, limiters, launch and map switching">
        <b className={styles.em}>{tx("In short:")}</b>  {tx("protections are the ECU saving the engine from a problem. When one trips, fix the problem; do not switch the protection off.")}
        <br /><br /><b className={styles.em}>{tx("Protections")}</b>  {tx("watch what the ECU measures: lean mixture under boost, hot exhaust (it adds fuel to cool it), heavy knock, injectors nearly flat out, low oil or fuel pressure, overheating. The Pull Log names any that stepped in.")}
        <br /><br /><b className={styles.em}>{tx("Rev limiters.")}</b>  {tx("Fuel cut is smooth and cool. Spark cut sends unburned fuel into a hot exhaust, where it lights; those are the pops, and the extra heat reaches the turbo. A throttle cut just before the limit eases the engine onto it.")}
        <br /><br /><b className={styles.em}>{tx("Launch control")}</b>  {tx("holds the engine at a set RPM on the line with the throttle pinned, using spark cut and very late timing. The hot exhaust helps a turbo spool before the car moves.")} <b className={styles.em}>{tx("Flat-foot shifting")}</b>  {tx("cuts spark during a manual shift so you never lift.")}
        <br /><br /><b className={styles.em}>{tx("Traction control")}</b>  {tx("takes torque away when the tyres spin. Spark acts on the next firing; a throttle has to empty the manifold; boost has to wind down. In this model the drag-strip driver already feathers the throttle perfectly, so traction control will not beat them. It shows what each method costs.")}
        <br /><br /><b className={styles.em}>{tx("Map switching")}</b>  {tx("keeps four whole calibrations in slots (say, pump gas and E85, or street and track) and switches between them, even with the engine running.")}
        <br /><br /><b className={styles.em}>{tx("What to do:")}</b>  {tx("keep protections on. If one trips, read what it says, fix the cause, and pull again.")}
      </ExpandableInfo>

      <ExpandableInfo title="37. Horsepower and torque: two views of one number">
        
        {tx("Torque is the twist on the crank. Power is how fast that twist does work — torque times how fast the crank turns. They are not two things an engine makes; they are the same measurement, read two ways:")}
        <br /><br /><span className={styles.formula}>{tx("hp = lb-ft × RPM ÷ 5252")}</span><br />
        <span className={styles.formula}>{tx("kW = N·m × RPM ÷ 9549")}</span>
        <br /><br />{tx("So the two curves always cross at 5252 RPM, and peak power always sits above peak torque: past the torque peak, torque falls more slowly than RPM rises, until it does not. A tune that adds torque at 7000 RPM adds more power than the same torque at 3000.")}
        <br /><br /><b className={styles.em}>{tx("Units.")}</b>  {tx("Metric horsepower (PS) is 735.5 W, a little smaller than the 745.7 W imperial horsepower: 1 hp ≈ 1.014 PS. Most of the world quotes kW. None of it changes the engine.")}
        <br /><br /><b className={styles.em}>{tx("Where it is measured.")}</b>  {tx("Brake horsepower is measured at the crank, against an engine dyno's brake. A chassis dyno measures at the wheels, after the gearbox, driveshaft and differential have taken their share. This app reports wheel figures — crank power less a flat 15% — which is why its numbers read lower than a manufacturer's brochure for the same engine. Compare like with like: a wheel figure against a wheel figure, on the same kind of dyno.")}
        <br /><br /><b className={styles.em}>{tx("Which one you feel.")}</b>  {tx("Acceleration comes from wheel torque, and gearing trades RPM for torque (article 18). That is why power, not peak torque, decides how fast a car can go: in the right gear, more power is always more torque at the wheel. Torque low down is what makes an engine easy to drive; power is what makes it fast.")}
      </ExpandableInfo>

      <ExpandableInfo title="38. Further reading on engine management">
        <b className={styles.em}>{tx("UpRev, “Nissan Tuning Guide”.")}</b>  {tx("How a production ECU is actually calibrated: base fuel schedule and the K-fuel multiplier, the fuel compensation table, cranking enrichment, injector latency as a line against voltage, the fuel target lookup delay, knock listening thresholds and high-detonation maps, cam phasing, throttle-cut rev limits, launch control, flat-foot shifting and map switching.")}
        <br /><br /><b className={styles.em}>{tx("HP Tuners, “Switch on the Fly” user guide.")}</b>  {tx("Map slots on a production ECU: a default slot, a maximum, which tables switch, and the active slot remembered across a restart.")}
        <br /><br /><b className={styles.em}>{tx("HP Tuners, “A Beginner's Guide to Engine Tuning”.")}</b>  {tx("Horsepower, torque and their units; mixture, timing and exhaust flow as the three things a tune works on; and the split every tuning suite has between an editor that changes the calibration and a scanner that logs what the engine did with it — TUNE and the dyno datalog here.")}
        <br /><br /><b className={styles.em}>{tx("Driven Racing Oil, “A Complete Guide to High-Performance Engine Tuning”.")}</b>  {tx("The whole job at a glance — remap, mixture, timing, forced induction, cams — and the two habits that matter most: change one thing at a time and measure it, and put reliability ahead of the peak number.")}
        <br /><br /><b className={styles.em}>{tx("C. F. Aquino, “Transient A/F Control Characteristics of the 5 Liter Central Fuel Injection Engine”, SAE 810494.")}</b>  {tx("Where the X-τ wall-film model comes from.")}
        <br /><br /><b className={styles.em}>{tx("J. B. Heywood,")} <i>{tx("Internal Combustion Engine Fundamentals")}</i>.</b>  {tx("The engine side of all of it — including why a spark needs more voltage the denser the gas across the gap.")}
      </ExpandableInfo>

      <ExpandableInfo title="39. What this simulator simplifies">
        <b className={styles.em}>{tx("In short:")}</b>  {tx("the directions are right everywhere and the sizes are close, but this is a teaching model, not a replacement for a real dyno. The app's own figures below are checked by its tests on every change; the real-engine figures come from published sources, listed in the project's docs/accuracy.md.")}
        <br /><br /><b className={styles.em}>{tx("Checked and close to real engines:")}</b>  {tx("full-throttle mixture (λ 0.83–0.87), timing, how late the burn lands, torque per litre, friction, the air and fuel each horsepower takes, how much a rich mixture cools the exhaust, and how much power boost adds with and without an intercooler. Most presets make their published power within 5%; the Nissan VQ35DE Rev-Up reads about 9% under it, the VQ35HR and the GM LS6 about 5% under, the BMW B58 (M340i) about 8% under, and the VW GTI about 10% under its rated torque.")}
        <br /><br /><b className={styles.em}>{tx("Fuel used per horsepower.")}</b>  {tx("The presets burn about 0.44–0.50 lb of fuel per horsepower-hour at full throttle and make 9.3–10.7 hp per lb/min of air. Real NA engines use about 0.45–0.50 (the best modern ones about 0.42), turbo engines about 0.50–0.60, and the rule of thumb is 10–11 hp per lb/min. The app used to read 10–15% more power per pound of air than that, because it gave a rich flame credit for heat its leftover carbon monoxide and hydrogen never release; it now works that chemistry out, and the gap closed. Turbo engines still read a little light on fuel, so leave injector headroom on a real car.")}
        <br /><br /><b className={styles.em}>{tx("Turbos come in a little late.")}</b>  {tx("Below 2000 RPM the turbo presets make 5–26% less torque than the makers' published figures (it was 16–54% until the app learned two things from real data: how well a real engine fills its cylinders at low speed, read from GM's own factory calibrations, and the exhaust pulse each cylinder hands the turbine when its valve opens). What is left is mostly spark: at full boost and low speed the app's knock limit holds them near top dead centre. Their torque also does not stay perfectly flat the way a factory torque limit holds it.")}
        <br /><br /><b className={styles.em}>{tx("Exhaust temperature reads low at full throttle.")}</b>  {tx("About 750–770 °C on an NA engine and 755–785 °C boosted, where production turbos run up to about 950 °C at the turbine. How it moves is right: richer cools it, about 60 °C from 13.5 to 11:1, and retarded spark heats it. It peaks near λ 0.95, a little richer than a real engine's, which peaks at or just lean of stoichiometric.")}
        <br /><br /><b className={styles.em}>{tx("The compressor heats the air at one fixed efficiency.")}</b>  {tx("A real compressor pushed off the middle of its map heats the charge more, which costs density and knock margin. Here the charge heats as if the compressor were always at 70% efficiency, so past its ceiling you get a warning on the pull log, not hotter air.")}
        <br /><br /><b className={styles.em}>{tx("Cylinder pressure runs low under boost.")}</b>  {tx("The factory turbo engines peak at about 72–86 bar here; practitioners quote about 100–120 for real ones. The app's own “past what the bottom end takes” limit is set on the same scale, so its warnings still land in the right place relative to each other.")}
        <br /><br /><b className={styles.em}>{tx("Best power sits a little lean.")}</b>  {tx("With spark at its best, this model makes its most power near λ 0.94 and about 1% less at λ 0.88; a real engine is best at about λ 0.86–0.91. The reason is that the hottest flames break water and carbon dioxide apart, holding back energy until late in the stroke. The app now works that out for carbon dioxide, water and hydroxyl, which costs a stoichiometric mixture about 2% (a real engine loses 3–5%); the rarer pieces it leaves out are the rest of the gap. Very rich costs power, as it should: about 11% from λ 0.88 to 0.70.")}
        <br /><br /><b className={styles.em}>{tx("Best-torque timing.")}</b>  {tx("The advisors aim for the textbook best-torque timing (the burn half done 8–10° after top dead centre). The model's own torque usually peaks about 3° later (occasionally much more, mostly at low RPM); following the advice costs under 3%.")}
        <br /><br /><b className={styles.em}>{tx("Cold starts on E85.")}</b>  {tx("Flood an engine with fuel and it cranks without firing, as a real one does. But ethanol's reluctance to evaporate in the cold is not modelled: a real E85 engine is hard to start in freezing weather (which is why winter E85 is blended down to around E70), while here it starts like gasoline.")}
        <br /><br /><b className={styles.em}>{tx("Superchargers make a little more per psi than real kits.")}</b>  {tx("About 7 psi on an intercooled engine adds about 48% here; published kits of that boost add 35–50% at the crank (ProCharger quotes 40–44%). The stock exhaust's backpressure rises in step with the extra flow here, where a real one rises faster, so a supercharged engine breathes out a little too easily.")}
        <br /><br /><b className={styles.em}>{tx("Nitrous adds about its rating.")}</b>  {tx("A 50, 100 or 150 shot adds 0.9–1.0 times its rating at the crank here, as kits do. The flow through the jet is priced as plain liquid through an orifice; real nitrous starts boiling in the jet, which the kit makers' charts account for and this does not. And the extra oxygen does not speed the burn here: its knock comes through pressure and temperature alone. The bottle is one liquid temperature and a wall: a real bottle chills at the liquid's surface first, so its pressure can sag faster at the start of a pass than it does here.")}
        <br /><br /><b className={styles.em}>{tx("Wheel horsepower.")}</b>  {tx("The app takes a flat 15% off for the drivetrain. Real dynos vary: a stock 350Z reads 22–28% under its rating, while BMW's and VW's turbo engines often read close to their rating, because they are rated low.")}
        <br /><br /><b className={styles.em}>{tx("What to do:")}</b>  {tx("trust the directions (what knocks, what leans out, which way a change moves power) and treat the absolute numbers as a good estimate. On a real car, a real dyno and a real wideband have the last word.")}
      </ExpandableInfo>

      <ExpandableInfo title="40. Superchargers: boost off the crank">
        <b className={styles.em}>{tx("In short:")}</b>  {tx("a supercharger is a compressor turned by a belt from the crank. It has no turbine to spool, so its boost is there as soon as the throttle opens — and the crank pays for every psi of it.")}
        <br /><br /><b className={styles.em}>{tx("Roots and twin-screw.")}</b>  {tx("Both move a fixed volume of air every turn (an Eaton M90 1.47 L, a TVS R1900 1.9 L, a Whipple 2.9 L), and the manifold pressure rises until the engine swallows exactly what the blower pumps. So they make boost from just off idle. A Roots does not compress the air inside itself and runs about 50–55% efficient; a TVS reaches about 75% and a twin-screw 78%, which is less heat in the charge and less power to drive them at the same boost.")}
        <br /><br /><b className={styles.em}>{tx("Centrifugal.")}</b>  {tx("A ProCharger is a turbo compressor driven through a belt and a 4.1:1 step-up gearbox, up to 65,000 rpm at the impeller. Its pressure comes from tip speed, so boost climbs with RPM and peaks at redline — little down low, a lot at the top.")}
        <br /><br /><b className={styles.em}>{tx("The pulley is the boost control.")}</b>  {tx("There is no wastegate. Crank pulley over blower pulley is the ratio: a smaller blower pulley spins it faster and makes more boost, until the blower passes its rated speed. Past that it is wear and a thrown belt, and the pull log says so.")}
        <br /><br /><b className={styles.em}>{tx("The cost.")}</b>  {tx("The power to compress the air comes off the crank: about 20–50 hp at modest boost on the engines here, more than a hundred on big boost. That is what you pay for having no lag.")}
        <br /><br /><b className={styles.em}>{tx("What to do:")}</b>  {tx("fit one on BUILD › INDUCTION and start with the starter pulley (about 8 psi). The stock spark table was never tuned for boost, so take timing out of the boost rows on TUNE › SPARK, then pull and read the log. Raise the ratio a step at a time, watching knock, blower speed and injector duty.")}
      </ExpandableInfo>

      <ExpandableInfo title="41. Nitrous oxide: oxygen from a bottle">
        <b className={styles.em}>{tx("In short:")}</b>  {tx("nitrous oxide is 36% oxygen by weight, against air's 23%. Spray it in with fuel to match and the engine burns more fuel in the same cylinders. It also comes apart as it heats, releasing heat of its own, and boils in the intake, chilling the charge.")}
        <br /><br /><b className={styles.em}>{tx("The shot.")}</b>  {tx("A “100 shot” is a jet sized to add about 100 hp. It flows 5–6 lb of nitrous a minute, so a 10 lb bottle is a handful of passes. A")} <b className={styles.em}>wet</b>  {tx("kit sprays its own fuel through a second jet; a")} <b className={styles.em}>dry</b>  {tx("kit sprays nitrous only and the ECU adds the fuel through the injectors — which must have room for it.")}
        <br /><br /><b className={styles.em}>{tx("The bottle.")}</b> Nitrous is stored as a liquid under its own vapour pressure, set by temperature, not by how full it is: about 590 psi at 50 °F, 760 at 70 °F, 920 at 85 °F. The jets are sized for 900–950 psi, so a cold bottle flows short. Spraying makes some of what is left boil to fill the room the spray left, and that cools the bottle, so pressure falls through a pass — far more when the bottle is nearly empty and there is little liquid left to share the cooling. That is why racers run bottle heaters: not to hold the pressure mid-pass, which they are too slow to do, but to start every pass at the same pressure. A wet kit&apos;s fuel does not follow the bottle, so the kit&apos;s own mixture runs rich when the bottle is cold and lean when it is hot.
        <br /><br /><b className={styles.em}>{tx("Fuel while it sprays.")}</b>  {tx("The nitrous arrives as vapour and takes up room the air would have had. An ECU that works out its air from MAP and the VE table (speed density) cannot see that, so it keeps fuelling for air that is not there, and with a wet kit's own fuel on top the engine runs richer than either is jetted for — worst low in the rev range, where the nitrous is the biggest share of the charge. Fix it with")} <b className={styles.em}>{tx("Fuel correction while spraying")}</b>  {tx("on TUNE › NITROUS, not with VE or the AFR table: those are right the moment the nitrous stops. The pull log suggests the number. Nitrous tuners aim for about 11.5–12:1 while it sprays. Closed loop stands down while it sprays, as on a real ECU, so the trims do not learn it.")}
        <br /><br /><b className={styles.em}>{tx("Timing.")}</b>  {tx("More oxygen burns hotter and pushes cylinder pressure up, so the knock limit drops while it sprays. The rule of thumb is about 2° out for every 50 hp of shot, set on TUNE › NITROUS as the retard while spraying; on pump fuel it can take more, most at the bottom of the spray window, which is why kits start spraying well up the rev range and big shots want race fuel.")}
        <br /><br /><b className={styles.em}>{tx("The window.")}</b>  {tx("The controller sprays only at full throttle, on a warm engine, between two speeds. Too low in the rev range and a big shot spikes cylinder pressure and can backfire through the intake; too close to the limiter and a fuel cut leaves oxygen with nothing to burn. A progressive controller ramps the shot in rather than hitting the tyres and the crank with all of it at once.")}
        <br /><br /><b className={styles.em}>{tx("What to do:")}</b>  {tx("fit a kit on BUILD › INDUCTION with the heater on, check the window and retard on TUNE › NITROUS, arm it, and pull. Watch the mixture while it sprays: a lean nitrous mixture melts a piston in seconds, which is what the lean cut is for.")}
      </ExpandableInfo>
      <LearnDeep />
    </BuildSection>
  );
}

export const LearnScreen = React.memo(LearnScreenInner);
