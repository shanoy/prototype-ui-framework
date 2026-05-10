import { AnyObject, IStore } from './types';

// Globálna premenná, ktorá drží inštanciu store.
export let appStore: IStore<any>;

/**
 * Funkcia, ktorá priradí vytvorený store do globálnej premennej `appStore`.
 * Aplikácia si nevytvára store sama, ale je jej poskytnutý (setnutý).
 * @param store Inštancia store, ktorá sa má použiť v aplikácii.
 */
export function setAppStore(store: IStore<any>) {
    appStore = store;
}

/**
 * Factory function na vytvorenie novej inštancie Store.
 * @param initialState Počiatočný stav, s ktorým bude store inicializovaný.
 * @returns Objekt, ktorý implementuje rozhranie IStore.
 */
export function createStore<T extends AnyObject>(initialState: T): IStore<T> {
    // Premenná `state` je "uzavretá" v tomto scope (closure) a nie je prístupná zvonku inak ako cez vrátené metódy.
    let state: T = initialState;
    // `Set` je kolekcia unikátnych hodnôt, v tomto prípade funkcií (listenerov), ktoré sa majú zavolať pri zmene stavu.
    const listeners = new Set<(state: T) => void>();

    // Vrátime objekt s metódami, ktoré pracujú s uzavretým stavom `state` a `listeners`.
    return {
        // Jednoducho vráti aktuálnu hodnotu premennej `state`.
        getState() {
            return state;
        },

        // Metóda na zmenu stavu.
        setState(newState: Partial<T>) {
            // Vytvorí nový objekt stavu skopírovaním starého stavu (...state) a prepísaním/pridaním hodnôt z nového stavu (...newState).
            // Týmto sa zabezpečí "immutability" (nemeniteľnosť) na najvyššej úrovni.
            state = { ...state, ...newState };
            // Po zmene stavu prejdeme cez všetkých zaregistrovaných listenerov a zavoláme ich s novým stavom.
            listeners.forEach((listener) => listener(state));
        },

        // Metóda na registráciu nového listenera.
        subscribe(listener: (state: T) => void) {
            listeners.add(listener); // Pridá funkciu do Setu.
            // Vráti anonymnú funkciu, ktorá po zavolaní odstráni listenera zo Setu.
            // Toto umožňuje jednoduché odhlásenie odberu (napr. v componentWillUnmount).
            return () => listeners.delete(listener);
        },
    };
}