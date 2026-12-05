import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { siteCopy } from './copy';

export function NotFoundPage() {
    const { language } = useLanguage();
    const copy = siteCopy[language];

    return (
        <div className="notfound">
            <div className="shell notfound__in">
                <span className="notfound__code">404</span>
                <h1>{copy.notFound.title}</h1>
                <p>{copy.notFound.body}</p>
                <Link className="btn btn--primary" to="/components">
                    {copy.notFound.cta} <span aria-hidden="true">→</span>
                </Link>
            </div>
        </div>
    );
}
