import { Component } from './fw';

export class HomePage extends Component {
    render() {
        const pillars = [
            {
                icon: '⬡',
                title: 'Komponentová architektúra',
                desc: 'Abstraktná trieda Component<P,S> inšpirovaná triedami v React. Každý komponent má vlastný stav, metódu render() a lifecycle metódy componentDidMount / componentWillUnmount.',
                href: '/komunikacia',
                linkLabel: 'Ukážka komponentu →',
            },
            {
                icon: '◈',
                title: 'Virtuálny DOM & Patch',
                desc: 'Vlastná implementácia VDOM stromu (VNode). Pri každej zmene stavu sa nový strom porovná s predchádzajúcim a do reálneho DOM sa aplikujú len minimálne rozdiely.',
                href: null,
                linkLabel: null,
            },
            {
                icon: '⇄',
                title: 'Klientský Routing',
                desc: 'Router postavený na HTML5 History API. Podporuje statické cesty (/about), parametrizované cesty (/posts/:id) a fallback 404 stránku. Navigácia prebieha bez reloadu stránky.',
                href: '/posts',
                linkLabel: 'Ukážka dynamickej cesty →',
            },
            {
                icon: '◎',
                title: 'Globálny Store',
                desc: 'Centralizovaná správa stavu inšpirovaná vzorom Observer. Komponenty sa prihlásia na odber zmien cez subscribe() a automaticky sa znovu vykreslia pri každej aktualizácii stavu.',
                href: null,
                linkLabel: null,
            },
        ];

        const demos = [
            { href: '/posts', label: 'Príspevky (API)', desc: 'Asynchrónne načítanie dát, dynamický routing' },
            { href: '/form', label: 'Formulár', desc: 'Všetky typy formulárových prvkov, riadený stav' },
            { href: '/komunikacia', label: 'Komunikácia komponentov', desc: 'Komunikácia rodič ↔ dieťa cez props callback' },
            { href: '/sorting', label: 'Triedenie', desc: 'Vizualizácia algoritmov, sub-komponenty' },
            { href: '/game', label: 'Game of Life', desc: 'Canvas-like grid, interval, životný cyklus' },
        ];

        return (
            <div>
                {/* Hero */}
                <div style='text-align: center; padding: 2.5rem 0 3rem;'>
                    <div style='display: inline-block; background: var(--primary-light); color: var(--primary); font-size: 0.8rem; font-weight: 600; padding: 0.35rem 1rem; border-radius: 9999px; margin-bottom: 1.25rem; letter-spacing: 0.04em; text-transform: uppercase;'>
                        Bakalárska práca · PEVŠ 2026
                    </div>
                    <h1 style='font-size: 2.25rem; letter-spacing: -0.04em; margin-bottom: 1rem; line-height: 1.2;'>
                        Prototypový UI Framework
                    </h1>
                    <p style='color: var(--text-muted); font-size: 1.05rem; max-width: 560px; margin: 0 auto 2rem; line-height: 1.7;'>
                        Implementácia minimalistického SPA frameworku v TypeScripte — analýza
                        kľúčových architektonických princípov moderných webových aplikácií
                        prostredníctvom vlastnej implementácie.
                    </p>
                    <div style='display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;'>
                        <a href='/sorting' data-link='true' style='display: inline-block; padding: 0.65rem 1.5rem; background: var(--primary); color: #fff; border-radius: 8px; font-weight: 600; font-size: 0.9rem; text-decoration: none;'>
                            Pozrieť ukážky
                        </a>
                        <a href='/about' data-link='true' style='display: inline-block; padding: 0.65rem 1.5rem; background: var(--primary-light); color: var(--primary); border-radius: 8px; font-weight: 600; font-size: 0.9rem; text-decoration: none;'>
                            O projekte
                        </a>
                    </div>
                </div>

                {/* Divider */}
                <div style='border-top: 1px solid var(--border); margin: 0 0 2.5rem;'></div>

                {/* 4 pillars */}
                <h2 style='font-size: 1.1rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); margin-bottom: 1.25rem;'>
                    Implementované koncepty
                </h2>
                <div style='display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2.5rem;'>
                    {pillars.map((p) => (
                        <div style='border: 1.5px solid var(--border); border-radius: 12px; padding: 1.5rem; display: flex; flex-direction: column; gap: 0.6rem;'>
                            <span style='font-size: 1.5rem; line-height: 1;'>{p.icon}</span>
                            <strong style='font-size: 1rem; color: var(--text);'>{p.title}</strong>
                            <p style='font-size: 0.875rem; color: var(--text-muted); margin: 0; line-height: 1.6;'>{p.desc}</p>
                            {p.href
                                ? <a href={p.href} data-link='true' style='font-size: 0.85rem; font-weight: 600; color: var(--primary); margin-top: auto; padding-top: 0.5rem;'>{p.linkLabel}</a>
                                : null
                            }
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div style='border-top: 1px solid var(--border); margin: 0 0 2.5rem;'></div>

                {/* Demo pages */}
                <h2 style='font-size: 1.1rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); margin-bottom: 1.25rem;'>
                    Ukážkové stránky
                </h2>
                <div style='display: flex; flex-direction: column; gap: 0.5rem;'>
                    {demos.map((d, i) => (
                        <a
                            href={d.href}
                            data-link='true'
                            style='display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.25rem; border: 1.5px solid var(--border); border-radius: 10px; text-decoration: none; transition: border-color 0.18s, background 0.18s; background: var(--surface);'
                        >
                            <div style='display: flex; align-items: center; gap: 1rem;'>
                                <span style='width: 28px; height: 28px; background: var(--primary-light); color: var(--primary); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.8rem; flex-shrink: 0;'>{i + 1}</span>
                                <div>
                                    <div style='font-weight: 600; font-size: 0.95rem; color: var(--text);'>{d.label}</div>
                                    <div style='font-size: 0.8rem; color: var(--text-muted);'>{d.desc}</div>
                                </div>
                            </div>
                            <span style='color: var(--primary); font-size: 1.1rem;'>→</span>
                        </a>
                    ))}
                </div>

                {/* Footer note */}
                <p style='text-align: center; color: var(--text-muted); font-size: 0.8rem; margin-top: 2.5rem;'>
                    Jonáš Boor · Aplikovaná informatika · Paneurópska vysoká škola · 2026
                </p>
            </div>
        );
    }
}
