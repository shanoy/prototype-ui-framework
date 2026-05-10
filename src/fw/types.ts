import type { Component } from './component';

/**
 * Rozhranie definujúce štruktúru virtuálneho uzla (Virtual Node - VNode).
 * VNode je JavaScript objekt, ktorý popisuje, ako má vyzerať reálny DOM element.
 */
export interface VNode {
    tag: string | ComponentClass; // Názov HTML tagu (napr. 'div', 'p') alebo trieda komponentu.
    props: Record<string, any>; // Objekt s atribútmi, event listenermi a vlastnosťami (props) pre komponenty.
    children: (VNode | string)[]; // Pole detí, ktoré môžu byť ďalšie VNode alebo jednoduché textové reťazce.

    // Interné (private) vlastnosti používané frameworkom
    _dom?: Node | Node[]; // Referencia na skutočný DOM uzol (alebo pole uzlov v prípade Fragmentu), ktorý tento VNode reprezentuje.
    _instance?: Component<any, any>; // Ak je VNode komponent, tu je uložená jeho inštancia.
}

/**
 * Typ pre "triedu" komponentu. Toto nie je inštancia, ale samotná trieda.
 * 'new (props: any) => Component<any, any>' znamená, že to musí byť trieda,
 * ktorú je možné inštanciovať pomocou 'new' s jedným argumentom 'props'
 * a ktorá vytvorí objekt kompatibilný s našou triedou Component.
 */
export type ComponentClass = new (props: any) => Component<any, any>;

/**
 * Všeobecný typ pre akýkoľvek objekt s kľúčmi typu string.
 * Umožňuje flexibilne pracovať s props a state objektmi.
 * Record<string, any> znamená: objekt, kde kľúče sú stringy a hodnoty sú čokoľvek (any).
 */
export type AnyObject = Record<string, any>;

/**
 * Rozhranie pre konfiguračný objekt aplikácie, ktorý sa odovzdáva funkcii `createApp`.
 * Definuje, čo všetko je potrebné na inicializáciu aplikácie.
 * Generický parameter T určuje tvar globálneho stavu (store).
 */
export interface IAppConfig<T extends AnyObject = AnyObject> {
    AppShell: ComponentClass; // Hlavný komponent, ktorý obaľuje celú aplikáciu (napr. obsahuje header, footer).
    routes: Record<string, ComponentClass>; // Objekt, kde kľúč je URL cesta (napr. '/about') a hodnota je trieda komponentu, ktorá sa má na tej ceste zobraziť.
    rootSelector: string; // CSS selektor pre element v HTML, do ktorého sa má celá aplikácia pripojiť (mountnuť).
    outletSelector: string; // CSS selektor pre element vnútri AppShell, do ktorého sa budú dynamicky vkladať stránky podľa routingu.
    initialState: T; // Počiatočný stav globálneho store, s ktorým bude aplikácia inicializovaná.
}

/**
 * Výsledok matchovania routy.
 */
export interface RouteMatch {
    component: ComponentClass;
    params: Record<string, string>;
}

/**
 * Rozhranie definujúce štruktúru a správanie globálneho "Store" (úložiska stavu).
 * Používa sa na centralizovanú správu stavu, ku ktorému môžu pristupovať rôzne komponenty.
 * T je generický typ, čo umožňuje vytvoriť store pre akýkoľvek tvar stavového objektu.
 */
export interface IStore<T> {
    getState(): T; // Metóda na získanie aktuálneho stavu.
    setState(newState: Partial<T>): void; // Metóda na aktualizáciu stavu. Partial<T> znamená, že môžeme poslať iba časť objektu T.
    subscribe(listener: (state: T) => void): () => void; // Metóda na prihlásenie sa na odber zmien v stave. Vracia funkciu na odhlásenie odberu.
}