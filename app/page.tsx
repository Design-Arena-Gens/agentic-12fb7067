'use client';
import { useState } from 'react';

type Character = { id: string; emoji: string; name: string; line: string; color: string };

const CAST: Character[] = [
  { id: 'snowball', emoji: '??', name: 'Officer Snowball', line: 'Today, NO one will break the law!', color: '#7dd3fc' },
  { id: 'ricky', emoji: '??', name: 'Ricky Rat', line: 'I don\u2019t break laws\u2026 I break dance moves!', color: '#fbbf24' },
  { id: 'gogo', emoji: '??', name: 'Gogo', line: 'I just want peace. Someone steals my corn!', color: '#34d399' },
];

export default function Home() {
  const [log, setLog] = useState<string>('A bright morning in town\u2026');
  const [running, setRunning] = useState<boolean>(false);
  const [seed, setSeed] = useState<number>(0);

  const quote = (c: Character) => setLog(`${c.name}: ?${c.line}?`);

  const chase = () => {
    if (running) return;
    setRunning(true);
    setLog('SCREEECH! A squirrel on a scooter: "Catch me if you can!"');
    window.setTimeout(() => {
      const endings = [
        'Ricky trips over his own tail. Ouch.',
        'Gogo flaps and hops? barely airborne.',
        'Snowball sprints? then gets distracted by a butterfly.',
        'The squirrel zooms away. Clean escape!',
      ];
      setLog(`The chase ends. ${endings[seed % endings.length]}\nGogo: ?This town is doomed??\nRicky: ?Nah bro? THIS is the entertainment!?\nSnowball: ?Teamwork makes the dream work!?`);
      setSeed((s) => s + 1);
      setRunning(false);
    }, 2700);
  };

  return (
    <main>
      <div className="header">
        <span className="badge">Town of Snowball</span>
        <div className="title">Morning Mayhem</div>
      </div>

      <div className="grid">
        <section className="card card--left">
          <h3>Cast</h3>
          <div className="characterRow">
            {CAST.map((c) => (
              <button key={c.id} className="character" onClick={() => quote(c)} style={{ borderColor: 'var(--cardBorder)' }}>
                <span className="avatar" style={{ borderColor: c.color }}>{c.emoji}</span>
                <span>
                  <div className="name" style={{ color: c.color }}>{c.name}</div>
                  <div className="sublabel">{c.line}</div>
                </span>
              </button>
            ))}
          </div>

          <div className="controls">
            <button className="button" onClick={chase} disabled={running}>{running ? 'Chasing?' : 'Start the Chase'}</button>
            <button className="button" onClick={() => setLog('A bright morning in town?')} disabled={running}>Reset</button>
          </div>

          <div className="log" aria-live="polite">{log}</div>
        </section>

        <section className="card card--right">
          <h3>Scene</h3>
          <div className="scene">
            <div className={`scooter ${running ? 'run' : ''}`} aria-hidden="true">
              <span role="img" aria-label="squirrel">???</span>
              <span>??</span>
              <span role="img" aria-label="sunglasses">???</span>
            </div>
            <div className="road" />
          </div>
          <div className="sublabel" style={{ marginTop: 8 }}>Click a character to hear their line. Then start the chase.</div>
        </section>
      </div>
    </main>
  );
}
