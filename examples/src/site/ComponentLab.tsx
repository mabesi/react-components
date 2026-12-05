import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, Input, ProgressBar, Switch, Tabs, TabList, Tab, TabPanel } from '@mabesi/react-components';
import { useLanguage } from '../contexts/LanguageContext';
import { categories, type ComponentMeta } from './registry';
import { siteCopy } from './copy';

function SwitchPreview() {
    const [checked, setChecked] = useState(true);
    return (
        <Switch
            label="Notifications"
            checked={checked}
            onChange={event => setChecked(event.target.checked)}
        />
    );
}

const snippets: Record<string, string> = {
    button: '<Button variant="primary">Save changes</Button>\n<Button variant="secondary">Cancel</Button>',
    input: '<Input\n  label="Email"\n  type="email"\n  placeholder="you@example.com"\n/>',
    tabs: '<Tabs defaultActiveTab="one">\n  <TabList>\n    <Tab id="one">Overview</Tab>\n    <Tab id="two">Activity</Tab>\n  </TabList>\n</Tabs>',
    alert: '<Alert variant="success">Changes saved.</Alert>',
    progress: '<ProgressBar value={68} showLabel />',
    switch: '<Switch label="Notifications" checked={on} onChange={…} />',
};

function Preview({ slug }: { slug: string }) {
    switch (slug) {
        case 'button':
            return (
                <>
                    <Button variant="primary">Save changes</Button>
                    <Button variant="secondary">Cancel</Button>
                    <Button variant="outline">Preview</Button>
                </>
            );
        case 'input':
            return (
                <div style={{ width: 300, maxWidth: '100%' }}>
                    <Input label="Email" type="email" placeholder="you@example.com" helperText="We will never share it." />
                </div>
            );
        case 'tabs':
            return (
                <div style={{ width: 360, maxWidth: '100%' }}>
                    <Tabs defaultActiveTab="one" variant="default">
                        <TabList>
                            <Tab id="one">Overview</Tab>
                            <Tab id="two">Activity</Tab>
                        </TabList>
                        <TabPanel id="one">A live panel inside the lab.</TabPanel>
                        <TabPanel id="two">Tabs keep their own state.</TabPanel>
                    </Tabs>
                </div>
            );
        case 'alert':
            return (
                <div style={{ width: 380, maxWidth: '100%' }}>
                    <Alert variant="success" title="Saved">
                        Your changes are live.
                    </Alert>
                </div>
            );
        case 'progress':
            return (
                <div style={{ width: 320, maxWidth: '100%' }}>
                    <ProgressBar value={68} showLabel />
                </div>
            );
        case 'switch':
            return <SwitchPreview />;
        default:
            return null;
    }
}

interface ComponentLabProps {
    items: ComponentMeta[];
    showAllLink?: boolean;
}

export function ComponentLab({ items, showAllLink = false }: ComponentLabProps) {
    const { language } = useLanguage();
    const copy = siteCopy[language];
    const [active, setActive] = useState(items[0]?.slug ?? '');
    const selected = items.find(item => item.slug === active) ?? items[0];
    const category = categories.find(item => item.id === selected?.category);

    if (!selected) return null;

    return (
        <>
            <div className="lab">
                <div className="lab__grid">
                    <div className="lab__index" role="group" aria-label={copy.gallery.labTitle}>
                        <div className="lab__index-label">{copy.gallery.labTitle}</div>
                        {items.map(item => (
                            <button
                                key={item.slug}
                                type="button"
                                className="lab__item"
                                aria-pressed={item.slug === selected.slug}
                                onClick={() => setActive(item.slug)}
                            >
                                <span className="lab__item-name">{item.name}</span>
                                <span className="lab__item-cat">
                                    {categories.find(cat => cat.id === item.category)?.label[language]}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="lab__stage">
                        <div className="lab__head">
                            <div>
                                <h3>{selected.name}</h3>
                                <p>{selected.description[language]}</p>
                                {category && <span className="lab__cat">{category.label[language]}</span>}
                            </div>
                            <Link className="textlink" to={selected.path}>
                                {copy.gallery.open}
                            </Link>
                        </div>
                        <div className="lab__demo">
                            <div className="lab__demo-inner" key={selected.slug}>
                                <Preview slug={selected.slug} />
                            </div>
                        </div>
                        <pre className="lab__code">
                            <code>{snippets[selected.slug] ?? ''}</code>
                        </pre>
                    </div>
                </div>
            </div>
            <div className="lab__foot">
                <p className="lab__hint">{copy.gallery.hint}</p>
                {showAllLink && (
                    <Link className="textlink" to="/components">
                        {copy.gallery.cta}
                    </Link>
                )}
            </div>
        </>
    );
}
