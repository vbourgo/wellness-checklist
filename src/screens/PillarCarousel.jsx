import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, plainList } from '../app/ui.jsx';
import { ChevronLeft, ChevronRight } from '../components/Icons.jsx';
import PillarArt from '../components/PillarArt.jsx';
import { useMedia } from '../lib/useMedia.js';
import { pillarVars } from '../theme.js';
import { GUTTER, page, sectionTitle } from './webUi.js';

// Lines the first card up with the page text while the row runs edge to edge.
const INSET = `calc(max(0px, (100% - ${page.maxWidth}px) / 2) + ${GUTTER})`;

const round = (off) => ({
  width: 48,
  height: 48,
  display: 'grid',
  placeItems: 'center',
  padding: 0,
  border: 'none',
  borderRadius: 999,
  background: 'var(--fill)',
  color: 'var(--text)',
  opacity: off ? 0.4 : 1,
  cursor: off ? 'default' : 'pointer',
});

// Native scrolling does the work: fingers, trackpads and momentum come free.
// The buttons and arrow keys only move it one card at a time.
export default function PillarCarousel({ t, program, navigate }) {
  const tc = t.carousel;
  const phone = useMedia('(max-width: 600px)'); // a thumb needs no buttons
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 8;
    setEdge((was) => (was.start === start && was.end === end ? was : { start, end }));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const move = (dir) => {
    const [a, b] = track.current.querySelectorAll('li');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.current.scrollBy({ left: dir * (b.offsetLeft - a.offsetLeft), behavior: calm ? 'instant' : 'smooth' });
  };

  const onKeyDown = (e) => {
    const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    move(dir);
  };

  return (
    <section id="program" aria-labelledby="program-title" style={{ padding: 'clamp(48px, 7vw, 88px) 0 clamp(40px, 6vw, 72px)', scrollMarginTop: 40 }}>
      <div style={{ ...page, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, marginBottom: 'clamp(20px, 3vw, 34px)' }}>
        <h2 id="program-title" style={sectionTitle}>
          {tc.title}
        </h2>
        {!phone && (
          <div style={{ display: 'flex', gap: 10, flex: 'none' }}>
            <button type="button" className="press" onClick={() => move(-1)} aria-disabled={edge.start} aria-label={tc.previous} style={round(edge.start)}>
              <ChevronLeft size={20} />
            </button>
            <button type="button" className="press" onClick={() => move(1)} aria-disabled={edge.end} aria-label={tc.next} style={round(edge.end)}>
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>

      <div
        ref={track}
        className="track"
        role="region"
        aria-labelledby="program-title"
        tabIndex={0}
        onScroll={measure}
        onKeyDown={onKeyDown}
        style={{ overflowX: 'auto', scrollSnapType: 'x mandatory', scrollPaddingInline: INSET, outlineOffset: -3 }}
      >
        <ul style={{ ...plainList, display: 'flex', gap: 'clamp(14px, 1.6vw, 20px)', width: 'max-content', minWidth: '100%', padding: `4px ${INSET}` }}>
          {program.map((pillar) => (
            <li key={pillar.n} style={{ ...pillarVars(pillar.n), flex: 'none', width: 'min(76vw, 340px)', scrollSnapAlign: 'start' }}>
              <Link
                to={`app/programme/${pillar.n}`}
                go={navigate}
                className="press"
                style={{
                  height: '100%',
                  minHeight: 440,
                  display: 'flex',
                  flexDirection: 'column',
                  padding: 28,
                  borderRadius: 'var(--r-lg)',
                  background: 'var(--p-tint)',
                  color: 'var(--text)',
                  textDecoration: 'none',
                }}
              >
                <span style={{ fontSize: 27, fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.025em' }}>{pillar.title}</span>
                <span style={{ fontSize: 17, lineHeight: 1.45, color: 'var(--p-ink)', marginTop: 10 }}>{pillar.tagline}</span>
                <PillarArt n={pillar.n} style={{ marginTop: 'auto', paddingTop: 24 }} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
