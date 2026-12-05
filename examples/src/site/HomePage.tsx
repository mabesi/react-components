import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Alert,
    Avatar,
    Badge,
    Button,
    Checkbox,
    Input,
    ProgressBar,
    Switch,
    themes,
    useTheme,
    type ThemeName,
} from '@mabesi/react-components';
import { useLanguage } from '../contexts/LanguageContext';
import { components, findComponent } from './registry';
import { siteCopy } from './copy';
import { ComponentLab } from './ComponentLab';
import { CopyButton } from './CopyButton';

const npmUrl = 'https://www.npmjs.com/package/@mabesi/react-components';
const githubUrl = 'https://github.com/mabesi/react-components';
const docsIndexUrl = 'https://github.com/mabesi/react-components/blob/main/docs/index.md';
const readmeUrl = 'https://github.com/mabesi/react-components#readme';

const themeNames: ThemeName[] = ['default', 'minimal', 'modern', 'compact'];
const featuredSlugs = ['button', 'input', 'tabs', 'alert', 'progress', 'switch'];

const heroCode = `import { Button } from '@mabesi/react-components';

export function Release() {
  return <Button variant="primary">Publish</Button>;
}`;

export function HomePage() {
    const { language } = useLanguage();
    const copy = siteCopy[language];
    const { themeName, setTheme } = useTheme();
    const [notifications, setNotifications] = useState(true);

    const featured = featuredSlugs
        .map(findComponent)
        .filter((component): component is NonNullable<typeof component> => Boolean(component));

    const docsLinks = [
        { label: copy.install.docs[0], href: docsIndexUrl, external: true },
        { label: copy.install.docs[1], href: readmeUrl, external: true },
        { label: copy.install.docs[2], href: '/components', external: false },
    ];

    const languages = [
        { code: 'EN', name: 'English', text: siteCopy.en.i18n.sample },
        { code: 'PT-BR', name: 'Português (BR)', text: siteCopy.pt.i18n.sample },
    ];

    return (
        <div className="home">
            <section className="hero">
                <div className="shell hero__grid">
                    <div className="hero__copy">
                        <h1>
                            {copy.hero.titleBefore} <span className="accent">{copy.hero.accent}</span>{' '}
                            {copy.hero.titleAfter}
                        </h1>
                        <p className="lede">{copy.hero.lede}</p>

                        <div className="installbar">
                            <span className="installbar__label">{copy.hero.installLabel}</span>
                            <div className="installbar__row">
                                <code>
                                    <span className="prompt">$</span> npm install @mabesi/react-components
                                </code>
                                <CopyButton
                                    text="npm install @mabesi/react-components"
                                    label={copy.hero.copy}
                                    copiedLabel={copy.hero.copied}
                                />
                            </div>
                        </div>

                        <ul className="runtimes">
                            <li className="runtimes__label">{copy.hero.note}</li>
                            <li className="rt">TypeScript</li>
                            <li className="rt">React 18+</li>
                            <li className="rt">MIT</li>
                        </ul>

                        <div className="hero__actions">
                            <Link className="btn btn--primary" to="/components">
                                {copy.hero.primary} <span aria-hidden="true">→</span>
                            </Link>
                            <a
                                className="btn btn--ghost"
                                href={docsIndexUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {copy.hero.secondary}
                            </a>
                        </div>
                    </div>

                    <div className="hero__panel">
                        <div className="hero__window">
                            <div className="hero__window-bar">
                                <span>{copy.hero.panelFile}</span>
                                <span>{copy.hero.panelTitle}</span>
                            </div>
                            <div className="hero__ui">
                                <div className="hero__team">
                                    <Avatar name="Mabesi UI" size="medium" />
                                    <div className="hero__team-copy">
                                        <strong>React Components</strong>
                                        <span>Design system · v0.1.4</span>
                                    </div>
                                    <span className="badge-slot">
                                        <Badge variant="success" size="small">live</Badge>
                                    </span>
                                </div>

                                <div className="hero__list">
                                    <Input
                                        label="Search components"
                                        placeholder="Button, Modal, DataTable…"
                                    />
                                    <Checkbox label="Publish release notes" defaultChecked />
                                    <div>
                                        <ProgressBar value={68} />
                                    </div>
                                </div>

                                <div className="hero__footer">
                                    <Button size="small" variant="primary">Publish</Button>
                                    <Button size="small" variant="outline">Preview</Button>
                                </div>
                            </div>
                        </div>

                        <div className="hero__code">
                            <div className="hero__code-bar">
                                <span>Release.tsx</span>
                                <span>TSX</span>
                            </div>
                            <pre>
                                <code>{heroCode}</code>
                            </pre>
                        </div>

                        <div className="hero__caption">
                            <span>{copy.hero.panelHint}</span>
                            <span>React 18+ / TypeScript</span>
                        </div>
                    </div>
                </div>

                <div className="shell">
                    <ul className="proof">
                        {copy.proof.map(item => (
                            <li key={item.label}>
                                <strong>{item.value}</strong>
                                <span>{item.label}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="manifest" aria-label={copy.gallery.labTitle}>
                <div className="shell manifest__in">
                    <span className="manifest__label">{copy.gallery.all}</span>
                    <div className="manifest__list" aria-hidden="true">
                        {components.map(component => (
                            <span key={component.slug}>{component.name}</span>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section" id="problem">
                <div className="shell">
                    <div className="section__head">
                        <h2>{copy.problem.title}</h2>
                        <p className="section__lede">{copy.problem.lede}</p>
                    </div>

                    <div className="failures">
                        {copy.problem.items.map(item => (
                            <article className="failure" key={item.title}>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                                <div className="failure__fix">
                                    <span className="failure__label">{copy.problem.fixLabel}</span>
                                    <p>{item.fix}</p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <p className="section__close">{copy.problem.close}</p>
                </div>
            </section>

            <section className="section section--dark" id="system">
                <div className="shell">
                    <div className="section__head">
                        <h2>{copy.system.title}</h2>
                        <p className="section__lede">{copy.system.lede}</p>
                    </div>

                    <div className="system">
                        <div className="system__specimen">
                            <div className="system__specimen-top">
                                <span>{copy.system.component}</span>
                                <span>RC / 22</span>
                            </div>
                            <div className="system__stage">
                                <Button variant="primary" size="small">Primary</Button>
                                <Button variant="secondary" size="small">Secondary</Button>
                                <Button variant="outline" size="small">Outline</Button>
                            </div>
                            <div className="system__chips">
                                {copy.system.chips.map(chip => (
                                    <span className="chip" key={chip}>{chip}</span>
                                ))}
                            </div>
                            <div className="system__code">{copy.system.code}</div>
                        </div>

                        <div className="principles">
                            {copy.system.principles.map(principle => (
                                <div className="principle" key={principle.title}>
                                    <h3>{principle.title}</h3>
                                    <p>{principle.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" id="components">
                <div className="shell">
                    <div className="section__head">
                        <h2>{copy.gallery.title}</h2>
                        <p className="section__lede">{copy.gallery.lede}</p>
                    </div>
                    <ComponentLab items={featured} showAllLink />
                </div>
            </section>

            <section className="section section--paper2" id="themes">
                <div className="shell">
                    <div className="section__head">
                        <h2>{copy.themes.title}</h2>
                        <p className="section__lede">{copy.themes.lede}</p>
                    </div>

                    <div className="theme-grid">
                        {themeNames.map(name => (
                            <button
                                type="button"
                                className="theme-card"
                                key={name}
                                aria-pressed={themeName === name}
                                onClick={() => setTheme(name)}
                            >
                                <span className="theme-card__swatches" aria-hidden="true">
                                    {[
                                        themes[name].colors.primary,
                                        themes[name].colors.secondary,
                                        themes[name].colors.success,
                                        themes[name].colors.warning,
                                        themes[name].colors.error,
                                    ].map(color => (
                                        <span key={color} style={{ background: color }} />
                                    ))}
                                </span>
                                <span className="theme-card__title">{copy.themes.names[name]}</span>
                                <span className="theme-card__desc">{copy.themes.descriptions[name]}</span>
                            </button>
                        ))}
                    </div>

                    <div className="theme-lab">
                        <div className="theme-lab__bar">
                            <span>{copy.themes.labTitle}</span>
                            <span>{copy.themes.switchLabel}: {copy.themes.names[themeName]}</span>
                        </div>
                        <div className="theme-lab__stage">
                            <Button variant="primary">Primary action</Button>
                            <Badge variant="primary">Badge</Badge>
                            <div style={{ width: 210 }}>
                                <Input label="Name" defaultValue="Plinio" />
                            </div>
                            <Switch
                                label="Notifications"
                                checked={notifications}
                                onChange={event => setNotifications(event.target.checked)}
                            />
                            <Alert variant="info">Theme changed at runtime.</Alert>
                        </div>
                        <p className="theme-lab__note">{copy.themes.note}</p>
                    </div>
                </div>
            </section>

            <section className="section" id="i18n">
                <div className="shell">
                    <div className="section__head">
                        <h2>{copy.i18n.title}</h2>
                        <p className="section__lede">{copy.i18n.lede}</p>
                    </div>

                    <div className="lang-grid">
                        {languages.map(item => (
                            <div className="lang-col" key={item.code}>
                                <div className="lang-col__code">
                                    {item.code}
                                    <span>{item.name}</span>
                                </div>
                                <p>{item.text}</p>
                            </div>
                        ))}
                    </div>
                    <p className="i18n__note">{copy.i18n.note}</p>
                </div>
            </section>

            <section className="a11y" id="a11y">
                <div className="shell a11y__grid">
                    <div>
                        <h2>{copy.a11y.title}</h2>
                        <p className="a11y__lede">{copy.a11y.lede}</p>
                    </div>
                    <ul className="a11y__list">
                        {copy.a11y.items.map(item => (
                            <li key={item}>
                                <span className="a11y__mark" aria-hidden="true" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="section section--paper2" id="install">
                <div className="shell">
                    <div className="section__head">
                        <h2>{copy.install.title}</h2>
                        <p className="section__lede">{copy.install.lede}</p>
                    </div>

                    <div className="steps">
                        {copy.install.steps.map((step, index) => (
                            <article className="step" key={step.title}>
                                <span className="step__num">{String(index + 1).padStart(2, '0')}</span>
                                <h3>{step.title}</h3>
                                <p>{step.body}</p>
                                <div className="codeblock">
                                    <code>{step.code}</code>
                                    <CopyButton
                                        text={step.code}
                                        label={copy.hero.copy}
                                        copiedLabel={copy.hero.copied}
                                    />
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="install-grid">
                        <div className="install-side">
                            <h3>{copy.install.reqTitle}</h3>
                            <ul className="req">
                                {copy.install.reqs.map(item => (
                                    <li key={item}>
                                        <span className="tick" aria-hidden="true" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="install-side">
                            <h3>{copy.install.docsTitle}</h3>
                            <div className="doclinks">
                                {docsLinks.map(item =>
                                    item.external ? (
                                        <a
                                            className="doclink"
                                            key={item.label}
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {item.label} ↗
                                        </a>
                                    ) : (
                                        <Link className="doclink" key={item.label} to={item.href}>
                                            {item.label} →
                                        </Link>
                                    )
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta">
                <div className="shell cta__in">
                    <div>
                        <h2>{copy.cta.title}</h2>
                        <p>{copy.cta.body}</p>
                    </div>
                    <div className="cta__actions">
                        <div className="installbar installbar--dark">
                            <div className="installbar__row">
                                <code>
                                    <span className="prompt">$</span> npm install @mabesi/react-components
                                </code>
                                <CopyButton
                                    text="npm install @mabesi/react-components"
                                    label={copy.hero.copy}
                                    copiedLabel={copy.hero.copied}
                                />
                            </div>
                        </div>
                        <div className="cta__btns">
                            <a className="btn btn--orange" href={npmUrl} target="_blank" rel="noopener noreferrer">
                                {copy.cta.primary} ↗
                            </a>
                            <a className="btn btn--ghost-dark" href={githubUrl} target="_blank" rel="noopener noreferrer">
                                {copy.cta.secondary} ↗
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
