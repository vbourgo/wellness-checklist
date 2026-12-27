import { Children } from 'react';
import { SUPPORT_URL } from '../config.js';
import { LangSwitch, card, largeTitle, muted, quiet } from './ui.jsx';

function Group({ children }) {
  return (
    <div style={{ ...card, marginTop: 24, padding: '0 20px' }}>
      {Children.toArray(children).map((row, i) => (
        <div key={row.key} style={{ borderTop: i ? '1px solid var(--line)' : 'none' }}>
          {row}
        </div>
      ))}
    </div>
  );
}

function Row({ title, note, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px 20px', padding: '16px 0', minHeight: 68 }}>
      <div style={{ flex: '1 1 200px' }}>
        <h2 style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.35, margin: 0 }}>{title}</h2>
        {note && <p style={{ fontSize: 15, lineHeight: 1.45, color: 'var(--muted)', margin: '2px 0 0' }}>{note}</p>}
      </div>
      {children}
    </div>
  );
}

export default function Settings({ store, t, lang, setLang }) {
  const ts = t.settings;

  const download = () => {
    const url = URL.createObjectURL(new Blob([store.exportCsv(ts.csv)], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tinywell.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      <h1 tabIndex={-1} data-heading style={largeTitle}>
        {ts.title}
      </h1>
      <Group>
        <Row title={t.language}>
          <LangSwitch lang={lang} setLang={setLang} label={t.language} />
        </Row>
      </Group>
      <Group>
        <Row title={ts.progress} note={`${ts.adoptedCount(store.adopted.length)} ${t.pillarsDone(store.pillarsDone)}`} />
        <Row title={ts.exportRow} note={ts.exportNote}>
          <button type="button" className="press" onClick={download} style={quiet}>
            {ts.exportBtn}
          </button>
        </Row>
        <Row title={ts.reset} note={ts.resetNote}>
          <button
            type="button"
            className="press"
            onClick={() => {
              if (window.confirm(ts.resetConfirm)) store.resetAll();
            }}
            style={{ ...quiet, color: '#b3261e' }}
          >
            {ts.resetBtn}
          </button>
        </Row>
      </Group>
      <p style={{ ...muted, fontSize: 15, margin: '12px 20px 0' }}>{ts.note}</p>
      {SUPPORT_URL && (
        <Group>
          <Row title={ts.support} note={ts.supportNote}>
            <a href={SUPPORT_URL} target="_blank" rel="noreferrer" className="press" style={quiet}>
              {ts.supportBtn}
            </a>
          </Row>
        </Group>
      )}
    </div>
  );
}
