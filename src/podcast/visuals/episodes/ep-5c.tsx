import { Cards, InfoCard, Ledger, Mistake, Question, Reveal, Split, Tag, Tex, ramp } from '../kit';
import { Plot, type PlotPoint, type PlotProps, type PlotSegment } from '../plot';
import { angleArc, arrow, cis, type XY } from '../widgets/complex-calc';
import type { EpisodeVisuals } from '../types';

/* 5ג · הוצאת שורשים ומקומות גאומטריים. Each scene starts on the caption sentence in `at`. */

const SQ3 = Math.sqrt(3);

/** The Gauss plane: equal units, Re/Im axis names. */
function Plane(props: Omit<PlotProps, 'equal' | 'axisNames'>) {
  return <Plot equal axisNames={{ x: 'Re', y: 'Im' }} width={440} height={380} size={26} {...props} />;
}

/** n points r·cis(start + 360k/n). */
function roots(n: number, r: number, start: number): XY[] {
  return Array.from({ length: n }, (_, k) => cis(r, start + (360 * k) / n));
}

const sub = ['₀', '₁', '₂', '₃', '₄', '₅'];

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'כן, וכאן מחכה הפתעה.',
      title: 'כמה שורשים?',
      steps: ['במספרים ממשיים, ל-x בשלישית', 'במספרים מרוכבים יש שלושה', 'באופן כללי'],
      render: ({ step }) => {
        const all = roots(3, 2, 0);
        return (
          <Split
            visual={
              <Plane
                ariaLabel="למשוואה z בשלישית שווה 8 יש שורש ממשי אחד ועוד שניים מחוץ לציר"
                x={[-3, 3.4]}
                y={[-2.7, 2.7]}
                ticks={{ x: [-2, 2], y: [-2, 2] }}
                circles={[{ center: [0, 0], r: 2, tone: 'muted', dashed: true, show: step >= 2 }]}
                points={all.map((at, index) => ({
                  at,
                  label: index === 0 ? '2' : index === 1 ? '−1+i√3' : '−1−i√3',
                  place: index === 0 ? 'ne' : index === 1 ? 'nw' : 'sw',
                  tone: index === 0 ? 'good' : 'accent',
                  show: index === 0 ? step >= 1 : step >= 2,
                }))}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>ממשיים: <Tex>{'x^3 = 8 \\Rightarrow x = 2'}</Tex> בלבד</span> },
                { step: 2, node: <span>מרוכבים: <Tex>{'z^3 = 8'}</Tex> ← שלושה פתרונות</span>, tone: 'key' },
                { step: 3, node: <span>מעלה n ← בדיוק n פתרונות</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אז איך מוצאים אותם?',
      title: 'נוסחת השורשים',
      steps: ['כותבים את w בהצגה קוטבית', 'ואז השורשים הם', 'כאשר k מקבל את הערכים'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            size="lg"
            step={step}
            lines={[
              { step: 0, tex: 'z^n = w' },
              { step: 1, tex: 'w = R\\operatorname{cis}\\varphi' },
              { step: 2, tex: 'z_k = \\sqrt[n]{R}\\,\\operatorname{cis}\\dfrac{\\varphi + 360^\\circ k}{n}', tone: 'key' },
              { step: 3, tex: 'k = 0,\\ 1,\\ \\dots,\\ n - 1' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'למה 360k?',
      title: 'למה 360k?',
      steps: ['כי אותו מספר w', 'במספר עצמו זה לא משנה', 'אבל כשמחלקים ב-n', 'זה מקור כל הפתרונות'],
      render: ({ step, stepTime, reduced }) => {
        const wind = step < 1 ? 0 : step === 1 ? ramp(stepTime, 2.4, 0.3, reduced) : 1;
        const split = step < 3 ? 0 : step === 3 ? ramp(stepTime, 1.4, 0.3, reduced) : 1;
        const thirds = [30, 150, 270];
        return (
          <Split
            visual={
              <Plane
                ariaLabel="הזוויות 90, 450 ו-810 נותנות את אותה נקודה; אחרי חלוקה ב-3 הן נותנות שלוש נקודות שונות"
                x={[-2.4, 2.4]}
                y={[-2.3, 2.4]}
                circles={[{ center: [0, 0], r: 1.6, tone: 'muted', dashed: true }]}
                segments={step < 3 ? [arrow(cis(1.6, 90), 'primary')] : thirds.map((angle, index) => arrow(cis(1.6, angle), (['primary', 'accent', 'good'] as const)[index], { show: split > 0.9 }))}
                points={
                  step < 3
                    ? [{ at: cis(1.6, 90), label: 'w', place: 'ne' }]
                    : thirds.map((angle, index) => ({ at: cis(1.6, angle), label: `${angle}°`, place: (['ne', 'nw', 'e'] as const)[index], tone: (['primary', 'accent', 'good'] as const)[index], show: split > 0.9 }))
                }
                extra={(map) =>
                  step < 3 ? (
                    <>
                      {angleArc(map, { to: 90, radius: 26, tone: 'primary', size: 0 })}
                      {step >= 1 && angleArc(map, { to: 90 + 360 * Math.min(1, wind * 2), radius: 34, tone: 'accent', size: 0 })}
                      {step >= 1 && wind > 0.5 && angleArc(map, { to: 90 + 720 * Math.min(1, (wind - 0.5) * 2 + 0.5), radius: 46, tone: 'good', size: 0 })}
                    </>
                  ) : (
                    <>
                      {thirds.map((angle, index) => (
                        <g key={angle}>{angleArc(map, { to: angle * split, radius: 24 + 12 * index, tone: (['primary', 'accent', 'good'] as const)[index], size: 0 })}</g>
                      ))}
                    </>
                  )
                }
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: 'w = R\\operatorname{cis}\\varphi = R\\operatorname{cis}(\\varphi + 360^\\circ) = \\dots' },
                { step: 2, node: <span>אותו מספר בדיוק</span> },
                { step: 3, tex: '\\tfrac{\\varphi}{3},\\ \\ \\tfrac{\\varphi + 360^\\circ}{3},\\ \\ \\tfrac{\\varphi + 720^\\circ}{3}', tone: 'key' },
                { step: 4, node: <span>זוויות שונות ← שורשים שונים</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: '8i הוא 8 cis 90.',
      title: 'דוגמה: z³ = 8i',
      steps: ['השורש השלישי של 8', 'הזוויות: 90 חלקי 3', 'ואז מוסיפים כל פעם', 'אז הפתרונות הם 2 cis 30', 'ובהצגה אלגברית', 'בדיקה מהירה על האחרון', 'זה 8i. מעולה.'],
      render: ({ step, stepTime, reduced }) => {
        const angles = [30, 150, 270];
        const algebraic = ['√3+i', '−√3+i', '−2i'];
        const places: PlotPoint['place'][] = ['ne', 'nw', 'e'];
        const visible = (index: number) => (index === 0 ? step >= 2 : step >= 3);
        const grow = ramp(stepTime, 1, 0.2, reduced);
        return (
          <Split
            visual={
              <Plane
                ariaLabel="השורשים של 8i: 2 cis 30, 2 cis 150 ו-2 cis 270"
                x={[-3.4, 3.4]}
                y={[-2.7, 2.7]}
                ticks={{ x: [-2, 2], y: [2] }}
                circles={[{ center: [0, 0], r: 2, tone: 'muted', dashed: true, show: step >= 1 }]}
                segments={angles.map((angle, index) => arrow(cis(2, angle), index === 2 && step >= 6 ? 'good' : 'primary', { show: visible(index) }))}
                points={angles.map((angle, index) => ({
                  at: cis(2, angle),
                  label: step >= 5 ? algebraic[index] : `z${sub[index]}`,
                  place: places[index],
                  tone: index === 2 && step >= 6 ? 'good' : 'primary',
                  show: visible(index),
                }))}
                extra={(map) => (
                  <>
                    {step === 2 && angleArc(map, { to: 30, radius: 40, label: '30°', size: 22, progress: grow })}
                    {step === 3 && angleArc(map, { from: 30, to: 150, radius: 40, label: '+120°', size: 22, progress: grow })}
                    {step === 3 && angleArc(map, { from: 150, to: 270, radius: 40, label: '+120°', size: 22, progress: grow })}
                  </>
                )}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: '8i = 8\\operatorname{cis}90^\\circ' },
                { step: 1, tex: '\\sqrt[3]{8} = 2' },
                { step: 2, tex: '\\tfrac{90^\\circ}{3} = 30^\\circ' },
                { step: 3, tex: '30^\\circ,\\ 150^\\circ,\\ 270^\\circ\\quad (+120^\\circ)' },
                { step: 4, tex: 'z = 2\\operatorname{cis}30^\\circ,\\ 2\\operatorname{cis}150^\\circ,\\ 2\\operatorname{cis}270^\\circ', tone: 'key' },
                { step: 5, tex: '\\sqrt3 + i,\\ \\ -\\sqrt3 + i,\\ \\ -2i', tone: 'good' },
                { step: 6, tex: '(-2i)^3 = -8i^3 = -8 \\cdot (-i)' },
                { step: 7, tex: '= 8i\\ \\checkmark', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה רואים כשמציירים אותם?',
      title: 'מצולע משוכלל',
      steps: ['כל השורשים באותו מרחק', 'והזוויות שלהם מרווחות', 'לכן הם קודקודים', 'שלושה שורשים, משולש', 'ארבעה, ריבוע.', 'שישה, משושה'],
      render: ({ step }) => {
        const n = step >= 6 ? 6 : step >= 5 ? 4 : 3;
        const start = n === 3 ? 30 : n === 4 ? 45 : 0;
        const vertices = roots(n, 2, start);
        const names: Record<number, string> = { 3: 'משולש שווה צלעות', 4: 'ריבוע', 6: 'משושה משוכלל' };
        return (
          <Split
            visual={
              <Plane
                ariaLabel={`${n} שורשים על מעגל הם קודקודים של מצולע משוכלל`}
                x={[-2.8, 2.8]}
                y={[-2.6, 2.6]}
                ticks={{ x: [], y: [] }}
                circles={[{ center: [0, 0], r: 2, tone: step >= 1 ? 'accent' : 'muted', dashed: true }]}
                polygons={[{ points: vertices, tone: 'good', fill: true, show: step >= 3 }]}
                segments={step === 2 ? vertices.map((at) => ({ from: [0, 0], to: at, tone: 'muted', dashed: true })) : []}
                points={vertices.map((at) => ({ at, tone: 'primary' }))}
                extra={(map) => (step === 2 ? angleArc(map, { from: start, to: start + 360 / n, radius: 36, label: `${360 / n}°`, size: 22 }) : null)}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>אותו מרחק מהראשית ← על מעגל</span> },
                { step: 2, node: <span>הפרש קבוע של <Tex>{'\\tfrac{360^\\circ}{n}'}</Tex></span> },
                { step: 3, node: <span>קודקודים של מצולע משוכלל</span>, tone: 'key' },
              ]}
            />
            <Reveal show={step >= 4}>
              <Tag tone="good">
                <Tex>{`n = ${n}`}</Tex>: {names[n]}
              </Tag>
            </Reveal>
          </Split>
        );
      },
    },
    {
      at: 'ובבגרות אוהבים לשאול על השטח',
      title: 'שטח המצולע',
      steps: ['בדוגמה שלנו, המשולש חסום', 'הצלע היא המרחק', 'והשטח של משולש שווה צלעות'],
      render: ({ step }) => {
        const vertices: XY[] = [
          [SQ3, 1],
          [-SQ3, 1],
          [0, -2],
        ];
        return (
          <Split
            visual={
              <Plane
                ariaLabel="משולש שווה צלעות חסום במעגל ברדיוס 2, צלע 2 שורש 3"
                x={[-2.9, 2.9]}
                y={[-2.6, 2.7]}
                ticks={{ x: [], y: [] }}
                circles={[{ center: [0, 0], r: 2, tone: 'muted', dashed: true }]}
                polygons={[{ points: vertices, tone: step >= 3 ? 'good' : 'primary', fill: step >= 3 }]}
                segments={[
                  { from: [0, 0], to: [0, -2], tone: 'accent', width: 3, show: step >= 1, label: { text: '2', dx: 16, dy: 6 } },
                  { from: [-SQ3, 1], to: [SQ3, 1], tone: 'accent', width: 5, show: step >= 2, label: { text: '2√3', dy: -14 } },
                ]}
                points={vertices.map((at, index) => ({ at, label: ['√3+i', '−√3+i', '−2i'][index], place: index === 0 ? 'e' : index === 1 ? 'w' : 'e' }))}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>חסום במעגל ברדיוס <Tex>2</Tex></span> },
                { step: 2, tex: 'a = |(\\sqrt3 + i) - (-\\sqrt3 + i)| = 2\\sqrt3', tone: 'key' },
                { step: 3, tex: 'S = \\tfrac{\\sqrt3}{4}\\,a^2 = \\tfrac{\\sqrt3}{4}\\cdot 12 = 3\\sqrt3', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אני מנסה. מינוס 16',
      title: 'תורך: z⁴ = −16',
      steps: ['השורש הרביעי של 16', 'הזוויות: 180 חלקי 4', 'אז 45, 135, 225, 315', 'מושלם. ובהצגה אלגברית', 'ריבוע עם צלע 2 שורש 2'],
      render: ({ step, stepTime, reduced }) => {
        const vertices = roots(4, 2, 45);
        const places: PlotPoint['place'][] = ['ne', 'nw', 'sw', 'se'];
        return (
          <Split
            visual={
              <Plane
                ariaLabel="ארבעת השורשים של מינוס 16 הם קודקודים של ריבוע"
                x={[-3.3, 3.3]}
                y={[-2.6, 2.6]}
                ticks={{ x: [-2, 2], y: [-2, 2] }}
                circles={[{ center: [0, 0], r: 2, tone: 'muted', dashed: true, show: step >= 1 }]}
                polygons={[{ points: vertices, tone: 'good', fill: true, show: step >= 5 }]}
                segments={[
                  ...vertices.map((at, index) => arrow(at, 'primary', { show: index === 0 ? step >= 2 : step >= 3, width: 2 })),
                  { from: vertices[1], to: vertices[0], tone: 'accent', width: 5, show: step >= 5, label: { text: '2√2', dy: -14 } },
                ]}
                points={vertices.map((at, index) => ({ at, label: `z${sub[index]}`, place: places[index], show: index === 0 ? step >= 2 : step >= 3 }))}
                extra={(map) => (step === 2 ? angleArc(map, { to: 45, radius: 40, label: '45°', size: 22, progress: ramp(stepTime, 0.9, 0.2, reduced) }) : null)}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: '-16 = 16\\operatorname{cis}180^\\circ' },
                { step: 1, tex: '\\sqrt[4]{16} = 2' },
                { step: 2, tex: '\\tfrac{180^\\circ}{4} = 45^\\circ,\\quad \\tfrac{360^\\circ}{4} = 90^\\circ' },
                { step: 3, tex: '45^\\circ,\\ 135^\\circ,\\ 225^\\circ,\\ 315^\\circ', tone: 'key' },
                { step: 4, tex: 'z = \\pm\\sqrt2 \\pm \\sqrt2\\,i', tone: 'good' },
                { step: 5, tex: 'a = 2\\sqrt2,\\quad S = 8', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'מקרה מיוחד: z בחזקת n שווה 1.',
      title: 'שורשי היחידה',
      steps: ['השורשים נמצאים על מעגל היחידה', 'ועובדה יפה: סכום כל השורשים', 'כמו כוחות שווים'],
      render: ({ step, stepTime, reduced }) => {
        const unit = roots(5, 1, 0);
        const chain = step < 2 ? 0 : step === 2 ? ramp(stepTime, 2, 0.8, reduced) : 1;
        const starts: XY[] = [];
        let total: XY = [0, 0];
        for (const root of unit) {
          starts.push([total[0] * chain, total[1] * chain]);
          total = [total[0] + root[0], total[1] + root[1]];
        }
        const segments: PlotSegment[] = unit.map((root, index) => ({
          from: starts[index],
          to: [starts[index][0] + root[0], starts[index][1] + root[1]],
          tone: index === 0 ? 'good' : 'primary',
          arrow: true,
          width: 3,
          show: step >= 1,
        }));
        return (
          <Split
            visual={
              <Plane
                ariaLabel="חמשת השורשים של 1; כשמחברים את החצים זה אחרי זה חוזרים לראשית"
                x={[-1.6, 2.0]}
                y={[-1.25, 1.85]}
                ticks={{ x: [1], y: [1] }}
                circles={[{ center: [0, 0], r: 1, tone: 'muted', dashed: true }]}
                segments={segments}
                points={[
                  { at: [1, 0], label: '1', place: 'se', tone: 'good', show: step >= 1 && chain < 0.05 },
                  { at: [0, 0], tone: 'good', r: 8, show: chain > 0.97, label: 'Σ = 0', place: 'sw' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: 'z^n = 1' },
                { step: 1, node: <span>על מעגל היחידה, ואחד מהם תמיד <Tex>1</Tex></span> },
                { step: 2, tex: 'z_0 + z_1 + \\dots + z_{n-1} = 0\\quad (n \\ge 2)', tone: 'key' },
                { step: 3, node: <span>חצים שווים לכל הכיוונים מבטלים זה את זה</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה אם המשוואה מסובכת יותר?',
      title: 'הצבה: t = z³',
      steps: ['לפעמים יש משוואה כמו', 'מציבים t שווה z בשלישית', 'הפתרונות הם t שווה 1', 'עכשיו פותרים שתי משוואות', 'כל אחת נותנת שלושה'],
      render: ({ step }) => {
        const small = roots(3, 1, 0);
        const big = roots(3, 2, 0);
        return (
          <Split
            visual={
              <Plane
                ariaLabel="שלושה שורשים על מעגל ברדיוס 1 ושלושה על מעגל ברדיוס 2"
                x={[-2.6, 2.8]}
                y={[-2.4, 2.4]}
                ticks={{ x: [1, 2], y: [] }}
                circles={[
                  { center: [0, 0], r: 1, tone: 'primary', dashed: true, show: step >= 4 },
                  { center: [0, 0], r: 2, tone: 'accent', dashed: true, show: step >= 4 },
                ]}
                polygons={[
                  { points: small, tone: 'primary', fill: true, show: step >= 5 },
                  { points: big, tone: 'accent', fill: true, show: step >= 5 },
                ]}
                points={[...small.map((at) => ({ at, tone: 'primary' as const, show: step >= 5 })), ...big.map((at) => ({ at, tone: 'accent' as const, show: step >= 5 }))]}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, tex: 'z^6 - 9z^3 + 8 = 0' },
                { step: 2, tex: 't = z^3:\\quad t^2 - 9t + 8 = 0' },
                { step: 3, tex: 't = 1,\\quad t = 8' },
                { step: 4, tex: 'z^3 = 1,\\quad z^3 = 8', tone: 'key' },
                { step: 5, node: <span><Tex>3 + 3 = 6</Tex> שורשים, כמו המעלה</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה זה מקום גאומטרי?',
      title: 'מקום גאומטרי',
      steps: ['שואלים: איפה נמצאות', 'והמפתח הוא המשפט'],
      render: ({ step }) => (
        <Split
          visual={
            <Plane
              ariaLabel="הערך המוחלט של z פחות z0 הוא המרחק בין שתי הנקודות"
              x={[-0.6, 4.6]}
              y={[-0.6, 3.6]}
              ticks={{ x: [], y: [] }}
              segments={[{ from: [1, 1], to: [3.6, 2.8], tone: 'accent', width: 4, show: step >= 2, label: { text: '|z − z₀|', dx: -40, dy: -14 } }]}
              points={[
                { at: [1, 1], label: 'z₀', place: 'sw' },
                { at: [3.6, 2.8], label: 'z', place: 'ne', tone: 'accent', show: step >= 1 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span>איפה כל הנקודות z שמקיימות תנאי?</span> },
              { step: 2, node: <span><Tex>{'|z - z_0|'}</Tex> = המרחק של z מ-<Tex>{'z_0'}</Tex></span>, tone: 'key' },
            ]}
          />
          {step < 1 && <Question>איפה נמצאות כל הנקודות?</Question>}
        </Split>
      ),
    },
    {
      at: 'אז ארבעה מקרים קלאסיים.',
      title: 'אחד: מעגל',
      steps: ['אחד: הערך המוחלט של z פחות 2', 'כל הנקודות שמרחקן', 'זה מעגל עם מרכז', 'ואם במקום שווה כתוב קטן'],
      render: ({ step, stepTime, reduced }) => {
        const sweep = step < 2 ? 0 : step === 2 ? ramp(stepTime, 2.4, 0.3, reduced) : 1;
        const tip = cis(5, 40 + 360 * sweep);
        return (
          <Split
            visual={
              <Plane
                ariaLabel="כל הנקודות במרחק 5 מהנקודה 2, 3: מעגל"
                x={[-5.2, 9.2]}
                y={[-2.6, 8.6]}
                size={30}
                ticks={{ x: [2], y: [3] }}
                circles={[{ center: [2, 3], r: 5, tone: 'good', fill: true, show: step >= 4 }]}
                curves={[{ param: (t) => [2 + 5 * Math.cos(t), 3 + 5 * Math.sin(t)], t: [(40 * Math.PI) / 180, (400 * Math.PI) / 180], tone: step >= 3 ? 'good' : 'primary', width: 3, progress: sweep, show: step >= 2 }]}
                segments={[{ from: [2, 3], to: [2 + tip[0], 3 + tip[1]], tone: 'accent', width: 3, show: step >= 2, label: { text: '5', dx: 0, dy: -14 } }]}
                points={[{ at: [2, 3], label: '(2, 3)', place: 's', tone: 'accent', show: step >= 1 }]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: '|z - 2 - 3i| = 5' },
                { step: 2, node: <span>מרחק 5 מהנקודה <Tex>(2,\ 3)</Tex></span> },
                { step: 3, node: <span>מעגל: מרכז <Tex>(2,\ 3)</Tex>, רדיוס 5</span>, tone: 'key' },
                { step: 4, node: <span><Tex>{'|z - 2 - 3i| < 5'}</Tex>: פנים המעגל</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'שתיים: הערך המוחלט של z שווה',
      title: 'שתיים: אנך אמצעי',
      steps: ['נקודות שנמצאות באותו מרחק', 'זה האנך האמצעי של הקטע', 'כלומר החלק הממשי של z'],
      render: ({ step, stepTime, reduced }) => {
        const slide = step === 1 ? ramp(stepTime, 2.2, 0.3, reduced) : step > 1 ? 1 : 0;
        const sample: XY = [2, 2.6 - 3.8 * slide];
        return (
          <Split
            visual={
              <Plane
                ariaLabel="הנקודות במרחק שווה מ-0 ומ-4 הן הישר x שווה 2"
                x={[-1.4, 5.4]}
                y={[-2.2, 3.4]}
                ticks={{ x: [2], y: [] }}
                segments={[
                  { from: [2, -2.2], to: [2, 3.4], tone: step >= 3 ? 'good' : 'primary', width: 4, show: step >= 2 },
                  { from: [0, 0], to: sample, tone: 'accent', dashed: true, width: 2.5, show: step >= 1 },
                  { from: [4, 0], to: sample, tone: 'accent', dashed: true, width: 2.5, show: step >= 1 },
                ]}
                points={[
                  { at: [0, 0], label: '0', place: 'sw' },
                  { at: [4, 0], label: '4', place: 'se' },
                  { at: sample, label: 'z', place: 'e', tone: 'accent', show: step >= 1 },
                ]}
                labels={[{ at: [2.15, 3], text: 'Re z = 2', tone: 'good', anchor: 'start', size: 24, bold: true, show: step >= 3 }]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: '|z| = |z - 4|' },
                { step: 1, node: <span>מרחק שווה מ-0 ומ-4</span> },
                { step: 2, node: <span>האנך האמצעי: <Tex>x = 2</Tex></span>, tone: 'key' },
                { step: 3, tex: '\\operatorname{Re} z = 2', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'שלוש: תנאים פשוטים על החלקים.',
      title: 'ישר, חצי מישור, קרן',
      steps: ['החלק הממשי שווה 3', 'החלק המדומה גדול מ-1', 'וארבע: תנאי על הזווית'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Plane
              ariaLabel="Re z = 3 ישר אנכי; Im z > 1 מעל ישר אופקי; arg z = 45 קרן"
              x={[-1.6, 5.0]}
              y={[-1.4, 4.2]}
              ticks={{ x: [3], y: [1] }}
              polygons={[{ points: [[-1.6, 1], [5, 1], [5, 4.2], [-1.6, 4.2]], tone: 'accent', fill: true, width: 0, show: step >= 2 }]}
              segments={[
                { from: [-1.6, 1], to: [5, 1], tone: 'accent', dashed: true, width: 2.5, show: step >= 2 },
                { from: [3, -1.4], to: [3, 4.2], tone: 'primary', width: 4, show: step >= 1 },
                { from: [0, 0], to: [4.2, 4.2], tone: 'good', width: 4, show: step >= 3, progress: step === 3 ? ramp(stepTime, 1, 0.2, reduced) : 1 },
              ]}
              points={[{ at: [0, 0], tone: 'good', hollow: true, show: step >= 3 }]}
              extra={(map) => (step >= 3 ? angleArc(map, { to: 45, radius: 40, tone: 'good', label: '45°', size: 22 }) : null)}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span><Tex>{'\\operatorname{Re} z = 3'}</Tex>: ישר אנכי</span>, tone: 'key' },
              { step: 2, node: <span><Tex>{'\\operatorname{Im} z > 1'}</Tex>: מעל <Tex>y = 1</Tex></span> },
              { step: 3, node: <span><Tex>{'\\arg z = 45^\\circ'}</Tex>: קרן מהראשית</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ומה אם לא מזהים את הצורה?',
      title: 'כשלא מזהים: x + iy',
      steps: ['תמיד אפשר להציב', 'דוגמה מתקדמת', 'מעלים בריבוע, מסדרים', 'מקבלים מעגל עם מרכז'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="text"
          visual={
            <Plane
              ariaLabel="מעגל עם מרכז מינוס חמש שלישים ורדיוס ארבעה שלישים"
              x={[-3.4, 1.7]}
              y={[-1.7, 1.7]}
              ticks={{ x: [-3, -1, 1], y: [-1, 1] }}
              curves={[
                {
                  param: (t) => [-5 / 3 + (4 / 3) * Math.cos(t), (4 / 3) * Math.sin(t)],
                  t: [0, 2 * Math.PI],
                  tone: 'good',
                  width: 3,
                  show: step >= 4,
                  progress: step === 4 ? ramp(stepTime, 1.4, 0.2, reduced) : 1,
                },
              ]}
              points={[
                { at: [1, 0], label: '1', place: 'n', show: step >= 2 },
                { at: [-1, 0], label: '−1', place: 'n', show: step >= 2 },
                { at: [-5 / 3, 0], tone: 'good', show: step >= 4, label: '−5/3', place: 's' },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'z = x + iy' },
              { step: 2, tex: '|z - 1| = 2\\,|z + 1|' },
              { step: 3, tex: '(x-1)^2 + y^2 = 4\\left[(x+1)^2 + y^2\\right]' },
              { step: 3, tex: '3x^2 + 10x + 3 + 3y^2 = 0' },
              { step: 4, tex: '\\left(x + \\tfrac53\\right)^2 + y^2 = \\left(\\tfrac43\\right)^2', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ושאלה אהובה: ידוע שהערך המוחלט',
      title: 'הכי קרוב, הכי רחוק',
      steps: ['מה הערך הגדול והקטן', 'זה מעגל עם מרכז 3, 4', 'ואני מחפש את הנקודות', 'המרחק מהראשית למרכז', 'הנקודה הרחוקה נמצאת', 'והקרובה במרחק 5 פחות 2', 'בלי חדו'],
      render: ({ step, stepTime, reduced }) => {
        const roam = step === 3 ? (reduced ? 0.25 : (stepTime / 3.2) % 1) : 0.25;
        const probe: XY = [3 + 2 * Math.cos(2 * Math.PI * roam + 1), 4 + 2 * Math.sin(2 * Math.PI * roam + 1)];
        return (
          <Split
            visual={
              <Plane
                ariaLabel="מעגל עם מרכז 3, 4 ורדיוס 2: הנקודה הקרובה לראשית במרחק 3, הרחוקה במרחק 7"
                x={[-1.4, 7.6]}
                y={[-0.8, 6.7]}
                ticks={{ x: [3], y: [4] }}
                circles={[{ center: [3, 4], r: 2, tone: 'primary', show: step >= 2 }]}
                segments={[
                  { from: [0, 0], to: probe, tone: 'muted', dashed: true, show: step === 3 },
                  { from: [0, 0], to: [3, 4], tone: 'primary', width: 3, show: step >= 4 && step < 5, label: { text: '5', dx: -16, dy: -8 } },
                  { from: [0, 0], to: [4.2, 5.6], tone: 'good', width: 3, show: step >= 5, label: { text: '7', t: 0.8, dx: -18, dy: -6 } },
                  { from: [0, 0], to: [1.8, 2.4], tone: 'accent', width: 5, show: step >= 6, label: { text: '3', dx: 18, dy: 4 } },
                ]}
                points={[
                  { at: [3, 4], label: '(3, 4)', place: 'e', show: step >= 2 },
                  { at: probe, tone: 'muted', show: step === 3 },
                  { at: [4.2, 5.6], label: 'הרחוקה', place: 'e', tone: 'good', show: step >= 5 },
                  { at: [1.8, 2.4], label: 'הקרובה', place: 'e', tone: 'accent', show: step >= 6 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: '|z - 3 - 4i| = 2' },
                { step: 1, tex: '\\max|z| = \\;?\\quad \\min|z| = \\;?' },
                { step: 2, node: <span>מעגל: מרכז <Tex>(3,\ 4)</Tex>, רדיוס 2</span> },
                { step: 4, tex: '|3 + 4i| = 5', tone: 'key' },
                { step: 5, tex: '\\max|z| = 5 + 2 = 7', tone: 'good' },
                { step: 6, tex: '\\min|z| = 5 - 2 = 3', tone: 'good' },
                { step: 7, node: <span>בלי חדו״א בכלל</span>, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אחת: לחלק את הזווית ב-n',
      title: 'ארבע טעויות נפוצות',
      steps: ['שתיים: לשכוח להוציא שורש', 'שלוש: להמשיך את k', 'ארבע: במקום גאומטרי'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show current={step === 0} wrong="z = 2\operatorname{cis}30^\circ" right="2\operatorname{cis}30^\circ,\ 2\operatorname{cis}150^\circ,\ 2\operatorname{cis}270^\circ" note="כל n השורשים, לא רק הראשון" />
          <Mistake show={step >= 1} current={step === 1} wrong="8\operatorname{cis}30^\circ" right="2\operatorname{cis}30^\circ" note="שורש גם מהערך המוחלט" />
          <Mistake show={step >= 2} current={step === 2} wrong="k = 0,\ 1,\ 2,\ 3" right="k = 0,\ 1,\ 2" note="k = n חוזר לשורש הראשון" />
          <Mistake show={step >= 3} current={step === 3} wrong="|z - 2 - 3i| = 5:\ \ (-2,\,-3)" right="(2,\,3)" note="המרכז הוא המספר שאחרי המינוס" />
        </Cards>
      ),
    },
    {
      at: 'למשוואה z בחזקת n שווה w יש n שורשים.',
      title: 'לסיכום',
      steps: ['שורש n-י של הערך המוחלט', 'הם יוצרים מצולע', 'ובמקומות גאומטריים', 'ובזה סיימנו מרוכבים.', 'בפרק הבא, הארוך'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title="n שורשים" current={step === 0}>
              <Tex>{'z^n = w'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 1} title="נוסחה" current={step === 1}>
              <Tex>{'\\sqrt[n]{R}\\,\\operatorname{cis}\\tfrac{\\varphi + 360^\\circ k}{n}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 2} title="ציור" current={step === 2}>
              <span>מצולע משוכלל על מעגל</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="מקום גאומטרי" current={step === 3}>
              <span>
                <Tex>{'|z - z_0|'}</Tex> = מרחק
              </span>
            </InfoCard>
          </Cards>
          <Reveal show={step >= 4}>
            <Tag tone="good">סיימנו מרוכבים</Tag>
          </Reveal>
          <Reveal show={step >= 5}>
            <Tag>הבא: 6א · נגזרות</Tag>
          </Reveal>
        </div>
      ),
    },
  ],
};

export default visuals;
