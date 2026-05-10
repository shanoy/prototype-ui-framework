import { Component } from './fw';

export class AboutPage extends Component {
    render() {
        const stack = [
            ['TypeScript', 'Staticky typovaný JavaScript — základ celého frameworku'],
            ['Webpack 5', 'Bundlovanie, kompilácia TS, vývojový server'],
            ['Vlastný JSX runtime', 'TypeScript kompilátor preloží každý JSX/HTML tag na volanie jsx() z jsx-runtime.ts — namiesto React.createElement'],
            ['Vlastný VDOM', 'vdom.ts — h(), mount(), patch(), unmount()'],
            ['Vlastný Router', 'router.ts — History API, parametrizované cesty'],
            ['Vlastný Store', 'store.ts — Observer pattern, createStore()'],
        ];

        return (
            <div>
                <h1>O projekte</h1>
                <p style='color: var(--text-muted); margin-top: -0.5rem; margin-bottom: 2rem;'>
                    Praktická časť bakalárskej práce · Jonáš Boor · PEVŠ 2026
                </p>

                <p>
                    Táto aplikácia je výsledkom bakalárskej práce na tému{' '}
                    <strong>„Analýza architektonických princípov webových aplikácií
                    so zameraním na SPA a implementácia prototypového UI frameworku"</strong>.
                    Cieľom bolo preniknúť pod povrch moderných frontendových nástrojov
                    a pochopiť ich fundamentálne mechanizmy prostredníctvom vlastnej implementácie.
                </p>

                <p>
                    Framework nepoužíva žiadnu externú UI knižnicu. Jedinými závislosťami
                    sú vývojové nástroje (TypeScript loader, CSS loader, HTML plugin),
                    čo zdôrazňuje snahu o minimalizmus a plnú kontrolu nad implementáciou.
                </p>

                <h2 style='margin-top: 2rem;'>Technologický stack</h2>
                <div style='display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 2rem;'>
                    {stack.map(([name, desc]) => (
                        <div style='display: flex; align-items: flex-start; gap: 1rem; padding: 0.85rem 1.1rem; border: 1.5px solid var(--border); border-radius: 10px;'>
                            <strong style='flex: 0 0 180px; font-size: 0.9rem; color: var(--primary);'>{name}</strong>
                            <span style='font-size: 0.875rem; color: var(--text-muted);'>{desc}</span>
                        </div>
                    ))}
                </div>

                <h2>Implementované koncepty</h2>
                <ul>
                    <li><strong>Komponentová architektúra</strong> — abstraktná trieda <code>Component&lt;P,S&gt;</code> so stavom, render() a lifecycle metódami</li>
                    <li><strong>Virtuálny DOM</strong> — vlastná reprezentácia VNode a patch algoritmus pre minimálne DOM operácie</li>
                    <li><strong>JSX runtime</strong> — TypeScript kompilátor preloží každý JSX/HTML tag na volanie <code>jsx()</code> z <code>jsx-runtime.ts</code>, namiesto štandardného <code>React.createElement</code></li>
                    <li><strong>Klientský routing</strong> — HTML5 History API, statické aj parametrizované cesty</li>
                    <li><strong>Globálny Store</strong> — centralizovaná správa stavu, vzor Observer</li>
                    <li><strong>Asynchrónne operácie</strong> — fetch API, lifecycle metódy</li>
                </ul>

                <div style='margin-top: 2rem; padding: 1.25rem 1.5rem; background: var(--primary-light); border-radius: 10px;'>
                    <strong style='color: var(--primary);'>Školiteľ:</strong>
                    <span style='color: var(--text); margin-left: 0.5rem;'>Mgr. Marek Špilda</span>
                    <br />
                    <strong style='color: var(--primary);'>Študijný program:</strong>
                    <span style='color: var(--text); margin-left: 0.5rem;'>Aplikovaná informatika · Paneurópska vysoká škola</span>
                </div>
            </div>
        );
    }
}
