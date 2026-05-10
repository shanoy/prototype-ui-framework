import { AnyObject, VNode } from './types';
import { patch } from './vdom';

/**
 * Unikátny symbol (v tomto prípade string) na identifikáciu špeciálneho typu VNode,
 * ktorý sa volá Fragment. Fragment slúži na zoskupenie viacerých detí bez toho,
 * aby sa v reálnom DOM vytváral extra rodičovský element (napr. <div>).
 */
export const Fragment = 'FRAGMENT';

/**
 * Abstraktná trieda, od ktorej dedia všetky ostatné komponenty v aplikácii.
 * Definuje základný životný cyklus a spôsob práce so stavom a props.
 * P (Props) a S (State) sú generické typy pre lepšiu typovú kontrolu.
 */
export class Component<P extends AnyObject = {}, S extends AnyObject = {}> {
    public props: P; // Objekt s vlastnosťami (props) odovzdanými z rodičovského komponentu. Sú "read-only" z pohľadu komponentu.
    public state: S; // Interný stav komponentu, ktorý môže komponent sám meniť pomocou `setState`.
    public _vnode: VNode | null = null; // Interná referencia na virtuálny uzol (VNode) reprezentujúci tento komponent. Potrebné pre `patch` mechanizmus.

    /**
     * Konštruktor sa volá pri vytváraní novej inštancie komponentu.
     * @param props Vlastnosti odovzdané z rodiča.
     */
    constructor(props: P = {} as P) {
        this.props = props;
        this.state = {} as S; // Inicializujeme stav ako prázdny objekt. Komponent si ho nastaví v svojom konštruktore.
    }

    /**
     * Hlavná metóda na zmenu interného stavu komponentu.
     * @param newState Objekt s novými hodnotami stavu. Bude zlúčený s existujúcim stavom.
     */
    setState(newState: Partial<S>) {
        // Zlúči starý stav s novým, podobne ako v `createStore`.
        this.state = { ...this.state, ...newState };
        // Po zmene stavu zavolá `_update`, čo spustí prekreslenie komponentu.
        this._update();
    }

    /**
     * Interná metóda, ktorá riadi proces prekreslenia (re-rendering).
     */
    _update() {
        // Ak komponent ešte nebol pripojený do DOM (`_vnode` je null), nerobíme nič.
        if (!this._vnode) {
            return;
        }
    
        // Zavolá `render()` metódu, aby získala novú verziu virtuálneho DOMu.
        const newVNode = this.render();
        // Zavolá `patch` funkciu z vdom.ts, ktorá porovná starý VNode s novým a efektívne aktualizuje reálny DOM.
        patch(this._vnode, newVNode);
        // Uloží si referenciu na nový VNode, aby bol pri ďalšej zmene pripravený na porovnanie.
        this._vnode = newVNode;
    }

    /**
     * Metóda, ktorú musí implementovať každý komponent.
     * @returns Virtuálny uzol (VNode), ktorý popisuje, ako má komponent vyzerať.
     */
    render(): VNode {
        // Ak potomok neimplementuje túto metódu, vyhodí chybu.
        throw new Error(
            'Render metóda musí byť implementovaná a vracať VNode!'
        );
    }

    // --- Lifecycle metódy ---
    // Tieto metódy sú volané frameworkom v kľúčových momentoch života komponentu.

    /**
     * Volá sa hneď po tom, ako bol komponent a jeho DOM reprezentácia vložená do reálneho DOMu.
     * Ideálne miesto pre fetchovanie dát, nastavovanie odberov (subscriptions) atď.
     */
    componentDidMount() {}

    /**
     * Volá sa tesne predtým, ako je komponent odstránený z DOMu.
     * Ideálne miesto na "upratovanie" - odhlásenie odberov, zrušenie časovačov atď.
     */
    componentWillUnmount() {}
}
