import { initRouterListeners, setOutlet, setRoutes } from './router';
import { createStore, setAppStore } from './store';
import { AnyObject, IAppConfig } from './types';
import { mount } from './vdom';

/**
 * Inicializačná funkcia celej aplikácie.
 * @param config Konfiguračný objekt definovaný rozhraním IAppConfig.
 */
export function createApp<T extends AnyObject>(config: IAppConfig<T>) {
    // Vytvoríme globálny store z počiatočného stavu a registrujeme ho ako appStore.
    setAppStore(createStore(config.initialState));

    setRoutes(config.routes); // Uložíme si routy do premennej modulu.
    const rootElement = document.querySelector<HTMLElement>(
        config.rootSelector
    ); // Nájdeme koreňový element v HTML.

    if (!rootElement) {
        throw new Error(
            `Koreňový element "${config.rootSelector}" nebol nájdený.`
        );
    }

    // Vytvoríme inštanciu hlavného "shell" komponentu a pripojíme ho do root elementu.
    const shellInstance = new config.AppShell({});
    const shellVNode = shellInstance.render();
    shellInstance._vnode = shellVNode; // Uložíme VNode aj pre shell.
    mount(shellVNode, rootElement);

    // Po pripojení shellu si nájdeme v ňom element, ktorý slúži ako "outlet" pre stránky.
    const outletElement = document.querySelector<HTMLElement>(config.outletSelector);
    if (!outletElement) {
        throw new Error(
            `Outlet element "${config.outletSelector}" nebol nájdený.`
        );
    }
    setOutlet(outletElement);
    
    // Spustíme router
    initRouterListeners();
}
