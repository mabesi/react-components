import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { categories } from './registry';
import { siteCopy } from './copy';

const base = import.meta.env.BASE_URL;

const npmUrl = 'https://www.npmjs.com/package/@mabesi/react-components';
const githubUrl = 'https://github.com/mabesi/react-components';
const docsIndexUrl = 'https://github.com/mabesi/react-components/blob/main/docs/index.md';
const readmeUrl = 'https://github.com/mabesi/react-components#readme';

function GitHubIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56v-2.2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.24 3.35.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12v3.14c0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
        </svg>
    );
}

function ArrowIcon() {
    return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 12 12 4M6 4h6v6" />
        </svg>
    );
}

function useScrolled() {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    return scrolled;
}

function ScrollManager() {
    const location = useLocation();
    const firstRender = useRef(true);

    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (location.hash) {
            const id = location.hash.slice(1);
            const frame = window.requestAnimationFrame(() => {
                document.getElementById(id)?.scrollIntoView({
                    behavior: reduce ? 'auto' : 'smooth',
                    block: 'start',
                });
            });
            if (!firstRender.current) {
                window.requestAnimationFrame(() => {
                    document.getElementById('main')?.focus({ preventScroll: true });
                });
            }
            firstRender.current = false;
            return () => window.cancelAnimationFrame(frame);
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        if (!firstRender.current) {
            window.requestAnimationFrame(() => {
                document.getElementById('main')?.focus({ preventScroll: true });
            });
        }
        firstRender.current = false;
    }, [location.pathname, location.hash, location.key]);

    return null;
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
    const { language, setLanguage } = useLanguage();
    const copy = siteCopy[language];
    const scrolled = useScrolled();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const headerRef = useRef<HTMLElement>(null);
    const navRef = useRef<HTMLElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    const toggleMenu = () => {
        const next = !menuOpen;
        setMenuOpen(next);
        window.requestAnimationFrame(() => {
            if (next) navRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
            else menuButtonRef.current?.focus();
        });
    };

    useEffect(() => {
        document.documentElement.lang = language === 'pt' ? 'pt-BR' : language;
    }, [language]);

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname, location.hash]);

    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
            }
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [menuOpen]);

    const navItems = useMemo(
        () => [
            { label: copy.nav.components, href: '/components', internal: true },
            { label: copy.nav.themes, href: '/#themes', internal: true },
            { label: copy.nav.i18n, href: '/#i18n', internal: true },
            { label: copy.nav.install, href: '/#install', internal: true },
            { label: copy.nav.docs, href: docsIndexUrl, internal: false },
        ],
        [copy]
    );

    const isActive = (href: string) => {
        if (href === '/components') return location.pathname === '/components';
        return false;
    };

    return (
        <div className="site">
            <a className="skip" href="#main">
                {copy.skip}
            </a>
            <ScrollManager />

            <header className={`topbar${scrolled ? ' is-scrolled' : ''}`} ref={headerRef}>
                <div className="shell topbar__in">
                    <Link className="brand" to="/" aria-label="Mabesi React Components">
                        <img className="brand__lockup" src={`${base}logo-lockup.png`} alt="" width="200" height="48" />
                        <span className="status">
                            <span className="status__dot" aria-hidden="true" />
                            <span>0.1.4</span>
                        </span>
                    </Link>

                    <nav ref={navRef} className={`nav${menuOpen ? ' is-open' : ''}`} id="nav" aria-label={copy.nav.main}>
                        {navItems.map(item =>
                            item.internal ? (
                                <Link
                                    key={item.href}
                                    to={item.href}
                                    className={isActive(item.href) ? 'is-active' : undefined}
                                    aria-current={isActive(item.href) ? 'page' : undefined}
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                                    {item.label}
                                    <ArrowIcon />
                                </a>
                            )
                        )}
                        <div className="nav__extra">
                            <a href={npmUrl} target="_blank" rel="noopener noreferrer">
                                npm @mabesi/react-components
                            </a>
                            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                                GitHub
                            </a>
                        </div>
                    </nav>

                    <div className="topbar__actions">
                        <div className="lang" role="group" aria-label={copy.nav.language}>
                            {(['pt', 'en', 'es'] as const).map(code => (
                                <button
                                    key={code}
                                    type="button"
                                    className="lang__btn"
                                    data-lang={code}
                                    aria-pressed={language === code}
                                    onClick={() => setLanguage(code)}
                                >
                                    {code.toUpperCase()}
                                </button>
                            ))}
                        </div>
                        <a className="topbar__gh" href={githubUrl} target="_blank" rel="noopener noreferrer">
                            <GitHubIcon />
                            <span>GitHub</span>
                        </a>
                        <a className="topbar__npm" href={npmUrl} target="_blank" rel="noopener noreferrer">
                            npm
                        </a>
                        <button
                            ref={menuButtonRef}
                            className="menu"
                            type="button"
                            aria-controls="nav"
                            aria-expanded={menuOpen}
                            aria-label={menuOpen ? copy.close : copy.menu}
                            onClick={toggleMenu}
                        >
                            <span />
                            <span />
                        </button>
                    </div>
                </div>
            </header>

            <main id="main" tabIndex={-1}>{children}</main>

            <footer className="foot">
                <div className="shell foot__top">
                    <div className="foot__brand">
                        <Link className="brand brand--light" to="/" aria-label="Mabesi React Components">
                            <img className="brand__lockup" src={`${base}logo-lockup-light.png`} alt="" width="233" height="56" />
                        </Link>
                        <p>{copy.footer.tagline}</p>
                        <p className="foot__note">{copy.footer.note}</p>
                    </div>

                    <div className="foot__col">
                        <h2>{copy.footer.pkg}</h2>
                        <ul>
                            <li><a href={npmUrl} target="_blank" rel="noopener noreferrer">{copy.footer.links.npm}</a></li>
                            <li><a href={githubUrl} target="_blank" rel="noopener noreferrer">{copy.footer.links.github}</a></li>
                            <li><a href={`${githubUrl}/issues`} target="_blank" rel="noopener noreferrer">{copy.footer.links.issues}</a></li>
                            <li><a href={`${githubUrl}/releases`} target="_blank" rel="noopener noreferrer">{copy.footer.links.releases}</a></li>
                        </ul>
                    </div>

                    <div className="foot__col">
                        <h2>{copy.footer.components}</h2>
                        <ul>
                            {categories.slice(0, 4).map(category => (
                                <li key={category.id}>
                                    <Link to={`/components?group=${category.id}`}>
                                        {copy.footer.links[category.id as 'forms' | 'layout' | 'data' | 'feedback']}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="foot__col">
                        <h2>{copy.footer.docs}</h2>
                        <ul>
                            <li><a href={docsIndexUrl} target="_blank" rel="noopener noreferrer">{copy.footer.links.docsIndex}</a></li>
                            <li><a href={readmeUrl} target="_blank" rel="noopener noreferrer">{copy.footer.links.readme}</a></li>
                            <li><Link to="/components">{copy.footer.links.examples}</Link></li>
                        </ul>
                    </div>

                    <div className="foot__col">
                        <h2>{copy.footer.project}</h2>
                        <ul>
                            <li><a href={`${githubUrl}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">{copy.footer.links.license}</a></li>
                            <li><a href={githubUrl} target="_blank" rel="noopener noreferrer">{copy.footer.links.contribute}</a></li>
                            <li><a href={`${githubUrl}/issues`} target="_blank" rel="noopener noreferrer">{copy.footer.links.issues}</a></li>
                            <li><a href={`${githubUrl}/blob/main/docs/index.md`} target="_blank" rel="noopener noreferrer">{copy.footer.links.docsIndex}</a></li>
                        </ul>
                    </div>
                </div>
                <div className="shell foot__bottom">
                    <span>{copy.footer.rights}</span>
                    <span>{copy.footer.bottom}</span>
                </div>
            </footer>
        </div>
    );
}
