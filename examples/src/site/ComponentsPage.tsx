import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { categories, components, type CategoryId } from './registry';
import { siteCopy } from './copy';

type Filter = CategoryId | 'all';

export function ComponentsPage() {
    const { language } = useLanguage();
    const copy = siteCopy[language];
    const [params, setParams] = useSearchParams();
    const [query, setQuery] = useState('');
    const group = params.get('group') as Filter | null;
    const filter: Filter = group && categories.some(category => category.id === group) ? group : 'all';

    const filtered = useMemo(() => {
        const term = query.trim().toLowerCase();
        return components.filter(component => {
            const inCategory = filter === 'all' || component.category === filter;
            const inSearch =
                !term ||
                component.name.toLowerCase().includes(term) ||
                component.description[language].toLowerCase().includes(term);
            return inCategory && inSearch;
        });
    }, [filter, query, language]);

    const groups = categories
        .map(category => ({
            category,
            items: filtered.filter(component => component.category === category.id),
        }))
        .filter(group => group.items.length > 0);

    const setFilterAndParams = (id: Filter) => {
        const nextParams = new URLSearchParams(params);
        if (id === 'all') nextParams.delete('group');
        else nextParams.set('group', id);
        setParams(nextParams, { replace: true });
    };

    return (
        <div className="components-index">
            <header className="index-hero">
                <div className="shell">
                    <h1>{copy.indexPage.title}</h1>
                    <p className="lede">{copy.indexPage.lede}</p>
                </div>
            </header>

            <div className="shell">
                <div className="index-tools">
                    <div className="filters" role="group" aria-label={copy.indexPage.title}>
                        <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilterAndParams('all')}>
                            {copy.gallery.all}
                        </button>
                        {categories.map(category => (
                            <button
                                key={category.id}
                                type="button"
                                aria-pressed={filter === category.id}
                                onClick={() => setFilterAndParams(category.id)}
                            >
                                {category.label[language]}
                            </button>
                        ))}
                    </div>
                    <div className="search">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="7" cy="7" r="5" />
                            <path d="m11 11 4 4" />
                        </svg>
                        <input
                            type="search"
                            value={query}
                            onChange={event => setQuery(event.target.value)}
                            placeholder={copy.gallery.search}
                            aria-label={copy.gallery.search}
                        />
                    </div>
                </div>

                {groups.length === 0 && <p className="index-empty" role="status">{copy.gallery.empty}</p>}

                {groups.map(({ category, items }) => (
                    <section className="index-group" key={category.id}>
                        <h2>
                            {category.label[language]}
                            <span>{String(items.length).padStart(2, '0')}</span>
                        </h2>
                        <div className="index-grid">
                            {items.map(component => (
                                <Link className="comp-card" to={component.path} key={component.slug}>
                                    <h3>{component.name}</h3>
                                    <p>{component.description[language]}</p>
                                    <span className="comp-card__go">
                                        {copy.gallery.open} →
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>
                ))}
                <div className="component-page__end" />
            </div>
        </div>
    );
}
