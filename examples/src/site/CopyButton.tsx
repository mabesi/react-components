import { useEffect, useRef, useState } from 'react';

interface CopyButtonProps {
    text: string;
    label: string;
    copiedLabel: string;
    className?: string;
}

export function CopyButton({ text, label, copiedLabel, className }: CopyButtonProps) {
    const [copied, setCopied] = useState(false);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    const handleCopy = async () => {
        let copiedNow = false;
        try {
            await navigator.clipboard.writeText(text);
            copiedNow = true;
        } catch {
            const area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            try {
                copiedNow = document.execCommand('copy');
            } finally {
                document.body.removeChild(area);
            }
        }

        setCopied(copiedNow);
        if (copiedNow) {
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => setCopied(false), 1800);
        }
    };

    return (
        <button
            className={`copy${copied ? ' is-copied' : ''}${className ? ` ${className}` : ''}`}
            type="button"
            onClick={handleCopy}
            aria-live="polite"
        >
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="9" y="9" width="11" height="11" rx="2" />
                <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </svg>
            <span>{copied ? copiedLabel : label}</span>
        </button>
    );
}
