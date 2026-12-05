import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { categories, findComponent, nextComponent, prevComponent } from './registry';
import { siteCopy } from './copy';

interface ComponentPageProps {
    slug: string;
    children: React.ReactNode;
}

export function ComponentPage({ slug, children }: ComponentPageProps) {
    const { language } = useLanguage();
    const copy = siteCopy[language];
    const meta = findComponent(slug);

    if (!meta) return null;

    const category = categories.find(item => item.id === meta.category);
    const prev = prevComponent(slug);
    const next = nextComponent(slug);

    return (
        <article className="component-page">
            <header className="page-hero">
                <div className="shell">
                    <nav className="breadcrumb" aria-label={copy.componentPage.breadcrumb}>
                        <Link to="/">{copy.componentPage.home}</Link>
                        <span>/</span>
                        <Link to="/components">{copy.indexPage.title}</Link>
                        <span>/</span>
                        <strong aria-current="page">{meta.name}</strong>
                    </nav>
                    <h1>{meta.name}</h1>
                    <p className="lede">{meta.description[language]}</p>
                    <div className="page-meta">
                        {category && (
                            <span className="meta-chip meta-chip--accent">{category.label[language]}</span>
                        )}
                        <span className="meta-chip">{copy.componentPage.themeAware}</span>
                        <span className="meta-chip">i18n</span>
                        <span className="meta-chip">{copy.componentPage.a11y}</span>
                        <a
                            className="textlink"
                            href={meta.doc}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {copy.componentPage.docs}
                            <svg viewBox="0 0 16 16" aria-hidden="true">
                                <path d="M4 12 12 4M6 4h6v6" />
                            </svg>
                        </a>
                    </div>
                </div>
            </header>

            {children}

            <nav className="shell" aria-label={`${copy.componentPage.previous} / ${copy.componentPage.next}`}>
                <div className="pager">
                    <Link to={prev.path}>
                        <span>← {copy.componentPage.previous}</span>
                        <strong>{prev.name}</strong>
                    </Link>
                    <Link to={next.path}>
                        <span>{copy.componentPage.next} →</span>
                        <strong>{next.name}</strong>
                    </Link>
                </div>
            </nav>
            <div className="component-page__end" />
        </article>
    );
}
