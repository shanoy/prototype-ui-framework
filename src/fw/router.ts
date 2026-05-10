import { Component } from './component';
import { appStore } from './store';
import { ComponentClass, RouteMatch } from './types';
import { mount, unmount } from './vdom';

// Premenné v module-scope, ktoré držia stav routera. Sú "privátne" pre tento modul.
export let _routes: Record<string, ComponentClass> = {}; // Mapa ciest na komponenty.
export let _outletElement: HTMLElement | null = null; // Referencia na DOM element, kde sa majú stránky renderovať.
let _currentPageInstance: Component<any, any> | null = null; // Referencia na inštanciu aktuálne zobrazenej stránky.

// Settery, ktoré umožnia iným modulom bezpečne meniť hodnoty _routes a _outletElement
export function setRoutes(routes: Record<string, ComponentClass>) {
    _routes = routes;
}

export function setOutlet(element: HTMLElement | null) {
    _outletElement = element;
}

/**
 * Funkcia inicializuje listenery pre routing a spustí prvé načítanie.
 */
export function initRouterListeners() {
    // Globálny listener na kliknutia (Intercepting Links)
    document.addEventListener('click', (e) => {
        // Zistíme, či bolo kliknuté na element (alebo jeho potomka), ktorý má atribút `data-link`.
        const target = (e.target as Element).closest('[data-link]');
        if (target) {
            // Zabránime prehliadaču, aby vykonal klasický full-page reload.
            e.preventDefault();
            // Získame cieľovú URL z `href` atribútu.
            const path = target.getAttribute('href');
            if (path) {
                // Programovo zmeníme URL v adresnom riadku bez reloadu stránky.
                window.history.pushState({}, '', path);
                // Manuálne spustíme našu logiku na zmenu stránky.
                handleRouteChange();
                // Aktualizujeme global store
                updateStorePath();
            }
        }
    });

    // Listener na udalosti 'popstate', ktoré prehliadač vyvolá pri použití tlačidiel Späť/Vpred.
    window.addEventListener('popstate', () => {
        // Spustíme zmenu stránky.
        handleRouteChange();
        // Aktualizujeme global store
        updateStorePath();
    });

    // Počiatočné načítanie - aby sa zobrazila správna stránka hneď po načítaní aplikácie.
    handleRouteChange();
    updateStorePath();
}

/**
 * Pomocná funkcia na update storu (aby sme neopakovali kód)
 */
function updateStorePath() {
    // Ak existuje globálny store, aktualizujeme v ňom informáciu o aktuálnej stránke.
    if (appStore) {
        appStore.setState({ currentPage: window.location.pathname });
    }
}

/**
 * Hlavná funkcia routera. Spustí sa pri zmene URL.
 */
export function handleRouteChange() {
    // Zistí aktuálnu cestu z URL (napr. '/posts').
    const path = window.location.pathname;

    // Nájdeme komponent priradený k tejto ceste. Ak sa nenájde, použije sa fallback '*' (napr. pre 404 stránku).
    const { component: ComponentToRender, params } = matchRoute(path);

    // const ComponentToRender = _routes[path] || _routes['*'];

    // Ak sme našli komponent a máme kam renderovať...
    if (ComponentToRender && _outletElement) {
        // Ak už nejaká stránka bola zobrazená, zavoláme jej "upratovaciu" metódu.
        if (_currentPageInstance && _currentPageInstance._vnode) {
            // necháme VDOM, nech korektne a rekurzívne odpojí celú starú stránku.
            unmount(_currentPageInstance._vnode);
        }
        // Vyčistíme obsah outletu.
        _outletElement.innerHTML = '';

        // Vytvoríme novú inštanciu komponentu pre danú stránku.
        _currentPageInstance = new ComponentToRender({ params });
        // Získame jej VNode reprezentáciu.
        const vnode = _currentPageInstance.render();
        // Uložíme si VNode do inštancie pre budúce `patch` operácie.
        _currentPageInstance._vnode = vnode;

        // Pripojíme (mount) VNode do reálneho DOMu v rámci outletu.
        mount(vnode, _outletElement);
        // Po pripojení do DOMu zavoláme lifecycle metódu.
        _currentPageInstance.componentDidMount();
    }
}

/**
 * Funkcia nájde komponent a parametre podľa aktuálnej cesty.
 */
export function matchRoute(path: string): RouteMatch {
    for (const routePath in _routes) {
        const paramNames: string[] = [];
        const placeholder = '__PARAM__'; // Náš bezpečný zástupný znak

        // KROK 1: Nahradíme dynamické časti ako /:name za bezpečný placeholder.
        // Výsledok pre '/hello/:name' bude '/hello/__PARAM__'.
        const pathWithPlaceholders = routePath.replace(
            /\/:([a-zA-Z0-9_]+)/g,
            (_, key) => {
                paramNames.push(key);
                return `/${placeholder}`;
            },
        );

        // KROK 2: Teraz bezpečne "escapujeme" VŠETKY špeciálne znaky. Placeholderu sa to nedotkne.
        // Výsledok bude '\/hello\/__PARAM__'.
        const regexPathEscaped = pathWithPlaceholders.replace(
            /([.*+?^=!:${}()|\[\]\/\\])/g,
            '\\$1',
        );

        // KROK 3: Nakoniec nahradíme placeholder za skutočný, neescapovaný regex.
        // Výsledok bude '\/hello\/([^\/]+)'. Toto je správny tvar.
        const finalRegexPath = regexPathEscaped.replace(
            new RegExp(placeholder, 'g'),
            '([^/]+)',
        );

        const regex = new RegExp(`^${finalRegexPath}$`);
        const match = path.match(regex);

        if (match) {
            const params: Record<string, string> = {};
            paramNames.forEach((name, i) => {
                params[name] = match[i + 1];
            });
            return { component: _routes[routePath], params };
        }
    }

    console.log('Fallback pre 404, url:', path);
    return { component: _routes['*'], params: {} };
}
