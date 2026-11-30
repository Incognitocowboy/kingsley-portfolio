import { useEffect, useRef, useState } from 'react';
import { setBoth } from '../audio/engine';
import { profile } from '../data/content';
import { useEngine } from '../useEngine';
import { cvLinkProps } from './CvViewer';

const sections = [
  { href: '#mixes', label: 'Projects' },
  { href: '#tour', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#decks', label: 'Decks' },
];

export default function Nav() {
  const { A, B } = useEngine();
  const live = A || B;
  const name = profile.name;
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Solid nav once the page scrolls, so links never sit on top of content.
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Mobile menu: focus the first link on open; Esc closes and returns focus;
  // growing past the breakpoint closes it so it can't linger off-screen.
  useEffect(() => {
    if (!menuOpen) return;
    panel.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); menuBtn.current?.focus(); }
    };
    const wide = matchMedia('(min-width: 901px)');
    const onWide = () => wide.matches && setMenuOpen(false);
    addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => { removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide); };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);
  const cv = cvLinkProps();
  const links = (onPick?: () => void) => (
    <>
      {sections.map((s) => <li key={s.href}><a href={s.href} onClick={onPick}>{s.label}</a></li>)}
      <li><a href={cv.href} onClick={(e) => { onPick?.(); cv.onClick(e); }}>CV</a></li>
      <li><a href="#book" className="nav-hire" onClick={onPick}>Hire me</a></li>
    </>
  );

  return (
    <nav className={[menuOpen && 'menu-open', scrolled && 'scrolled'].filter(Boolean).join(' ') || undefined}>
      <div className="logo">{name.slice(0, -1)}<span>{name.slice(-1)}</span></div>
      <ul className="nav-links">{links()}</ul>
      <div className="nav-right">
        <button
          type="button"
          className={`live-pill${live ? ' on' : ''}`}
          aria-pressed={live}
          title={live ? 'Go off air (dark mode, music off)' : 'Go on air (light mode, music on)'}
          onClick={() => setBoth(!live)}
        >
          <i /><span>{live ? 'ON AIR' : 'OFF AIR'}</span>
        </button>
        <button
          type="button"
          ref={menuBtn}
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </div>
      {menuOpen && <div className="menu-scrim" onClick={close} />}
      <div id="mobile-menu" className="menu-panel" ref={panel} hidden={!menuOpen}>
        <ul>{links(close)}</ul>
      </div>
    </nav>
  );
}
