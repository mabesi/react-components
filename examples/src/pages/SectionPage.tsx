import { Section } from '@mabesi/react-components';
import { CodeBlock } from '../components/CodeBlock';

export default function SectionPage() {
    return (
        <div className="example-page">
            <div className="content-container">
                <div className="section-header">
                    <h2 className="section-title">Basic Section</h2>
                    <p className="section-description">
                        A titled container for grouping related content.
                    </p>
                </div>
                <div className="example-item">
                    <Section title="Release checklist">
                        <p>Components, themes and translations ship together.</p>
                    </Section>
                </div>
                <CodeBlock
                    code={`<Section title="Release checklist">
    <p>Components, themes and translations ship together.</p>
</Section>`}
                    language="tsx"
                />
            </div>

            <div className="content-container">
                <div className="section-header">
                    <h2 className="section-title">Collapsible</h2>
                    <p className="section-description">
                        Use collapsible sections when the page holds more detail than the reader needs at once.
                    </p>
                </div>
                <div className="example-item">
                    <Section title="Advanced options" collapsible>
                        <p>This content can be expanded and collapsed with the keyboard.</p>
                    </Section>
                </div>
                <CodeBlock
                    code={`<Section title="Advanced options" collapsible>
    <p>This content can be expanded and collapsed with the keyboard.</p>
</Section>`}
                    language="tsx"
                />
            </div>

            <div className="content-container">
                <div className="section-header">
                    <h2 className="section-title">Collapsed by default</h2>
                    <p className="section-description">
                        Keep secondary information closed until the reader asks for it.
                    </p>
                </div>
                <div className="example-item">
                    <Section title="Changelog" collapsible defaultExpanded={false}>
                        <p>0.1.4 publishes the Section example and refreshes the documentation index.</p>
                    </Section>
                </div>
                <CodeBlock
                    code={`<Section title="Changelog" collapsible defaultExpanded={false}>
    <p>0.1.4 publishes the Section example and refreshes the documentation index.</p>
</Section>`}
                    language="tsx"
                />
            </div>
        </div>
    );
}
