import { SUPPORT_URL } from '../config.js';
import { screenHint, screenTitle } from './MyList.jsx';
import { LangSwitch, ghost } from './ui.jsx';

function Row({ title, note, children }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px 20px',
        padding: '18px 0',
        borderTop: '1.5px solid var(--color-neutral-300)',
      }}
    >
      <div style={{ flex: '1 1 220px' }}>
        <h2 style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.35, margin: 0 }}>{title}</h2>
        {note && <p style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--color-neutral-700)', margin: '2px 0 0' }}>{note}</p>}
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
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '24px 24px 40px' }}>
      <h1 style={{ ...screenTitle, marginBottom: 22 }}>{ts.title}</h1>
      <Row title={t.language}>
        <LangSwitch lang={lang} setLang={setLang} label={t.language} />
      </Row>
      <Row title={ts.progress} note={`${ts.adoptedCount(store.adopted.length)}. ${t.list.levels(store.tiersDone)}.`} />
      <Row title={ts.exportRow} note={ts.exportNote}>
        <button type="button" onClick={download} style={ghost}>
          {ts.exportBtn}
        </button>
      </Row>
      {SUPPORT_URL && (
        <Row title={ts.support} note={ts.supportNote}>
          <a href={SUPPORT_URL} target="_blank" rel="noreferrer" style={ghost}>
            {ts.supportBtn}
          </a>
        </Row>
      )}
      <Row title={ts.reset} note={ts.resetNote}>
        <button
          type="button"
          onClick={() => {
            if (window.confirm(ts.resetConfirm)) store.resetAll();
          }}
          style={ghost}
        >
          {ts.resetBtn}
        </button>
      </Row>
      <p style={{ ...screenHint, paddingTop: 18, borderTop: '1.5px solid var(--color-neutral-300)' }}>{ts.note}</p>
    </div>
  );
}
