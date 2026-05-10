# Minimalistický prototypový UI framework

Bakalárska práca — Jonáš Boor, Paneurópska vysoká škola, Fakulta informatiky, 2026

Minimalistický UI framework implementovaný v TypeScripte ako súčasť bakalárskej práce na tému *Analýza architektonických princípov webových aplikácií so zameraním na SPA a implementácia prototypového UI frameworku*. Framework demonštruje základné princípy fungovania moderných UI knižníc (React, Vue) — bez externých UI závislostí a bez skrytých abstrakcií.

## Funkcie frameworku

- **Komponentový model** — abstraktná trieda `Component<P, S>` s podporou props, lokálneho stavu a lifecycle metód
- **Virtuálny DOM** — vlastná implementácia VNode stromu s patch algoritmom pre efektívnu aktualizáciu DOM
- **JSX runtime** — vlastný JSX runtime kompatibilný s automatic JSX transform, nezávislý od Reactu
- **Klientsky router** — HTML5 History API, statické aj parametrizované cesty, fallback 404
- **Globálny store** — reaktívna správa stavu cez Observer pattern a closure

## Požiadavky

- [Node.js](https://nodejs.org/) (odporúčaná verzia 18+)
- npm

## Inštalácia a spustenie

```bash
# Inštalácia závislostí
npm install

# Spustenie vývojového servera
npm start

# Produkčný build
npm run build
```

Po spustení je aplikácia dostupná na `http://localhost:8080`.

## Štruktúra projektu

```text
src/
├── fw/                     # Jadro frameworku
│   ├── component.ts        # Abstraktná trieda Component<P, S>
│   ├── vdom.ts             # Virtuálny DOM (mount, patch, unmount)
│   ├── router.ts           # Klientsky router
│   ├── store.ts            # Globálny store
│   ├── app.ts              # Inicializácia aplikácie (createApp)
│   ├── types.ts            # Zdieľané TypeScript rozhrania a typy
│   └── index.ts            # Verejné API frameworku
│
├── jsx-runtime.ts          # Vlastný JSX runtime
├── jsx.d.ts                # TypeScript deklarácie pre JSX
├── App.tsx                 # Koreňový komponent (AppShell)
├── AppHeader.tsx           # Komponent záhlavia
├── AppFooter.tsx           # Komponent päty
├── HomePage.tsx
├── AboutPage.tsx
├── PostsPage.tsx
├── FormPage.tsx
├── KomunikaciaPage.tsx
├── SortingVisualizerPage.tsx
├── GameOfLifePage.tsx
├── NotFoundPage.tsx
├── index.tsx               # Vstupný bod aplikácie
├── index.html              # HTML šablóna
└── style.css               # Globálne štýly
```

## Kompletná ukážková aplikácia

Minimálna aplikácia s dvoma stránkami a counter komponentom.

### `index.html`

```html
<!DOCTYPE html>
<html lang="sk">
  <head>
    <meta charset="UTF-8" />
    <title>Moja app</title>
  </head>
  <body>
    <div id="app-container"></div>
  </body>
</html>
```

### `index.tsx` — vstupný bod

```tsx
import { createApp } from './fw';
import { App } from './App';
import { HomePage } from './HomePage';
import { AboutPage } from './AboutPage';

interface IAppState {
    currentPage: string;
}

createApp<IAppState>({
    AppShell: App,
    routes: {
        '/': HomePage,
        '/about': AboutPage,
        '*': HomePage,
    },
    rootSelector: '#app-container',
    outletSelector: '#router-outlet',
    initialState: { currentPage: window.location.pathname },
});
```

### `App.tsx` — koreňový komponent

```tsx
import { Component } from './fw';

export class App extends Component {
    render() {
        return (
            <div>
                <nav>
                    <a href="/" data-link>Domov</a>
                    {' | '}
                    <a href="/about" data-link>O nás</a>
                </nav>
                <main id="router-outlet"></main>
            </div>
        );
    }
}
```

### `Counter.tsx` — znovupoužiteľný komponent

```tsx
import { Component } from './fw';

interface Props {
    title: string;
}

interface State {
    count: number;
}

export class Counter extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { count: 0 };
    }

    render() {
        return (
            <div>
                <h2>{this.props.title}</h2>
                <p>Počet: {this.state.count}</p>
                <button onClick={() => this.setState({ count: this.state.count + 1 })}>
                    +1
                </button>
                <button onClick={() => this.setState({ count: 0 })}>
                    Reset
                </button>
            </div>
        );
    }
}
```

### `HomePage.tsx`

```tsx
import { Component } from './fw';
import { Counter } from './Counter';

export class HomePage extends Component {
    render() {
        return (
            <div>
                <h1>Domovská stránka</h1>
                <Counter title="Môj counter" />
            </div>
        );
    }
}
```

### `AboutPage.tsx`

```tsx
import { Component } from './fw';

export class AboutPage extends Component {
    render() {
        return (
            <div>
                <h1>O nás</h1>
                <p>Toto je minimalistický UI framework.</p>
            </div>
        );
    }
}
```

## Použitie frameworku

### Lifecycle metódy

```tsx
componentDidMount() {
    // Volané po pripojení komponentu do DOM
    // Vhodné na fetchovanie dát, subscribovanie na store
}

componentWillUnmount() {
    // Volané pred odstránením komponentu z DOM
    // Vhodné na odhlásenie odberov, zrušenie časovačov
}
```

### Globálny store

Store sa vytvára automaticky vnútri `createApp()` z `initialState` zadaného v konfiguračnom objekte. Komponenty k nemu pristupujú cez exportovanú premennú `appStore`:

```tsx
import { Component, appStore } from './fw';

export class Header extends Component<{}, { activePath: string }> {
    private unsubscribe: (() => void) | null = null;

    constructor(props: {}) {
        super(props);
        this.state = { activePath: appStore.getState().currentPage };
    }

    componentDidMount() {
        this.unsubscribe = appStore.subscribe((newState) => {
            this.setState({ activePath: newState.currentPage });
        });
    }

    componentWillUnmount() {
        if (this.unsubscribe) this.unsubscribe();
    }

    render() {
        return <nav class={this.state.activePath === '/' ? 'home' : ''}>...</nav>;
    }
}
```

## Technológie

| Nástroj                   | Účel                          |
| ------------------------- | ----------------------------- |
| TypeScript                | Statické typovanie            |
| Webpack                   | Bundlovanie a vývojový server |
| ts-loader                 | Kompilácia TypeScriptu        |
| css-loader / style-loader | Spracovanie CSS               |
| html-webpack-plugin       | Generovanie HTML šablóny      |
