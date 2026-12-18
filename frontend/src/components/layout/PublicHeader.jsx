import { useState } from 'react';
import { ArrowUpRight, LogIn, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../../contexts/LanguageContext.jsx';
import LanguageToggle from '../ui/LanguageToggle.jsx';

const links = [['#about', 'aboutEyebrow'], ['#active-members', 'activeMembers'], ['#notices', 'notices']];

export default function PublicHeader() {
  const { t } = useLang();
  const home = useLocation().pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`sticky top-0 z-40 border-b border-slate-200/80 bg-white ${home ? 'home-header' : ''}`}>
      <div className="page-shell flex h-[72px] items-center justify-between gap-5">
        <Link to="/" onClick={closeMenu} className="home-brand group flex shrink-0 items-center gap-2.5" aria-label="Fotabo Hashi home">
          <img src="/images/fotabo-hashi-logo.webp" alt="" width="512" height="508" className="h-10 w-10 object-contain transition-transform group-hover:-rotate-3" />
          <span className="font-heading text-lg font-extrabold tracking-tight text-brand-dark sm:text-xl">Fotabo Hashi</span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {links.map(([href, key]) => <Link key={href} className="text-sm font-bold text-slate-600 transition-colors hover:text-brand" to={`/${href}`}>{t(key)}</Link>)}
        </nav>
        <div className={`hidden items-center gap-3 ${home ? 'md:flex' : 'sm:flex'}`}>
          <LanguageToggle />
          <Link to="/login" onClick={closeMenu} className="neu-btn neu-red !min-h-11 !rounded-full !px-5">{t('login')} <ArrowUpRight size={16} /></Link>
        </div>
        {home && (
          <Link to="/login" onClick={closeMenu} className="ml-auto inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-bold text-white md:hidden">
            <LogIn size={16} aria-hidden="true" />{t('signIn')}
          </Link>
        )}
        <button type="button" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-brand lg:hidden"
          onClick={() => setMenuOpen(open => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-controls="public-menu" aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      {menuOpen && (
        <div id="public-menu" className="absolute inset-x-0 top-full border-t border-white/70 bg-surface p-4 shadow-soft lg:hidden">
          <nav className="page-shell flex flex-col gap-2">
            {links.map(([href, key]) => <Link key={href} onClick={closeMenu} className="rounded-xl px-4 py-3 font-bold text-muted hover:bg-white/60" to={`/${href}`}>{t(key)}</Link>)}
            <div className={`flex items-center gap-3 px-3 pt-2 ${home ? 'md:hidden' : 'sm:hidden'}`}>
              <LanguageToggle compact />
              {!home && <Link to="/login" className="neu-btn neu-red flex-1" onClick={closeMenu}>{t('login')}</Link>}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
