// Tento súbor implementuje logiku Virtuálneho DOMu (VDOM).
// Obsahuje funkcie na vytváranie virtuálnych uzlov (`h`), pripájanie VDOM do reálneho DOM (`mount`),
// a porovnávanie a aktualizáciu DOMu na základe zmien vo VDOM (`patch`).

import { Fragment } from './component';
import { AnyObject, ComponentClass, VNode } from './types';

/**
 * "Hyperscript" funkcia, bežne označovaná ako `h`.
 * Slúži ako zjednodušený spôsob (syntax sugar) na vytváranie VNode objektov.
 * Namiesto písania { tag: 'div', props: { class: '...' }, children: [...] } píšeme h('div', { class: '...' }, [...]).
 *
 * @param tag Názov HTML tagu alebo trieda komponentu.
 * @param props Objekt s atribútmi/props. Môže byť `null`.
 * @param children Pole detí (ďalšie VNode, stringy, null, boolean).
 * @returns Vytvorený VNode objekt.
 */
export function h(
    tag: string | ComponentClass,
    props: AnyObject | null,
    children: (VNode | string | null | boolean)[]
): VNode {
    return {
        tag,
        props: props || {}, // Ak sú props `null`, použijeme prázdny objekt.
        // Odfiltrujeme deti, ktoré sú `null` alebo `false`. To umožňuje podmienené renderovanie typu `{isLoggedIn && <p>Vitaj</p>}`
        // kde ak `isLoggedIn` je false, výsledkom je `false`, ktoré sa jednoducho ignoruje.
        children: children.filter((c) => c != null && c !== false) as (
            | VNode
            | string
        )[],
    };
}

/**
 * Pripojí VNode (a jeho deti) do reálneho DOMu.
 * Transformuje virtuálnu reprezentáciu na skutočné DOM elementy.
 * @param vnode VNode alebo string, ktorý sa má pripojiť.
 * @param container Rodičovský DOM element, do ktorého sa má obsah pripojiť.
 * @returns Vytvorený DOM uzol alebo pole uzlov.
 */
export function mount(
    vnode: VNode | string,
    container: Element
): Node | Node[] {
    // Ak je `vnode` len string, vytvoríme textový uzol a pripojíme ho.
    if (typeof vnode === 'string') {
        const textNode = document.createTextNode(vnode);
        container.appendChild(textNode);
        return textNode;
    }

    // Ak je to Fragment, rekurzívne pripojíme všetky jeho deti priamo do kontajnera.
    if (vnode.tag === Fragment) {
        const domNodes: Node[] = [];
        vnode.children.forEach((child) => {
            const result = mount(child, container);
            // `mount` môže vrátiť jeden uzol alebo pole (v prípade vnoreného Fragmentu), tak to tu zlúčime.
            domNodes.push(...(Array.isArray(result) ? result : [result]));
        });
        vnode._dom = domNodes; // Uložíme si referenciu na všetky vytvorené DOM uzly.
        return domNodes;
    }

    // Ak je tag funkcia (teda trieda komponentu).
    if (typeof vnode.tag === 'function') {
        // Vytvoríme novú inštanciu komponentu s danými props.
        const instance = new vnode.tag(vnode.props);
        vnode._instance = instance; // Uložíme si inštanciu do VNode.
        // Zavoláme `render()` metódu komponentu, aby sme získali jeho vnútorný VNode.
        const subVNode = instance.render();
        instance._vnode = subVNode; // Uložíme si vnútorný VNode do inštancie.

        // Rekurzívne zavoláme `mount` pre tento vnútorný VNode.
        const dom = mount(subVNode, container);
        vnode._dom = dom; // Uložíme si výsledný DOM do VNode komponentu.

        // Po pripojení do DOMu zavoláme lifecycle metódu.
        instance.componentDidMount();
        return dom;
    }

    // Ak ide o bežný HTML element.
    const el = document.createElement(vnode.tag);
    vnode._dom = el; // Uložíme si referenciu na vytvorený DOM element.

    // Nastavíme všetky atribúty a event listenery.
    patchProps(el, {}, vnode.props);

    // Rekurzívne pripojíme všetky deti do tohto novovytvoreného elementu.
    vnode.children.forEach((child) => mount(child, el));

    // Nakoniec pripojíme celý strom do hlavného kontajnera.
    container.appendChild(el);
    return el;
}

/**
 * Porovná starý VNode s novým a aplikuje iba nevyhnutné zmeny do reálneho DOMu.
 * @param oldVNode Starý VNode (z predchádzajúceho renderu).
 * @param newVNode Nový VNode (z aktuálneho renderu).
 * @returns Aktualizovaný DOM uzol alebo pole uzlov.
 */
export function patch(oldVNode: VNode, newVNode: VNode): Node | Node[] {
    // Ak sa tagy nerovnajú, je to úplne iný element. Najjednoduchšie je starý odstrániť a nový pripojiť.
    if (oldVNode.tag !== newVNode.tag) {
        const parent = (
            Array.isArray(oldVNode._dom)
                ? (oldVNode._dom[0] as Element)
                : (oldVNode._dom! as Element)
        ).parentElement;
        unmount(oldVNode); // Odstráni starý element z DOMu.
        return mount(newVNode, parent!); // Pripojí nový na jeho miesto.
    }

    // Ak sú tagy rovnaké, prenesieme referenciu na existujúci DOM element do nového VNode.
    // Nebudeme vytvárať nový element, ale budeme modifikovať ten starý.
    newVNode._dom = oldVNode._dom;

    if (typeof oldVNode.tag === 'function') {
        // Patchujeme Komponent
        const instance = oldVNode._instance!;
        newVNode._instance = instance; // Prenesieme inštanciu.
        instance.props = newVNode.props; // Aktualizujeme props na inštancii.
        const subVNode = instance.render(); // Necháme komponent, nech sa prekreslí s novými props.
        patch(instance._vnode!, subVNode); // Rekurzívne patchujeme jeho vnútorný obsah.
        instance._vnode = subVNode; // Aktualizujeme referenciu na vnútorný VNode.
    } else if (oldVNode.tag === Fragment) {
        // Patchujeme Fragment
        const parent = (oldVNode._dom as Node[])[0].parentElement!;
        // Patchujeme deti, fragment sám o sebe nemá DOM element.
        // Posielame štvrtý parameter 'oldVNode._dom'.
        // Fragment nemá vlastný rodičovský element (zdieľa ho s ostatnými). 
        // Ak by sme to neposlali, patchChildren by bral všetky deti rodiča 
        // a indexy by nesedeli, ak je fragment až X-tý v poradí.
        patchChildren(parent, oldVNode.children, newVNode.children, oldVNode._dom as Node[]);
    } else {
        // Patchujeme HTML element
        const el = oldVNode._dom as Element;
        patchProps(el, oldVNode.props, newVNode.props); // Porovnáme a aktualizujeme atribúty.
        patchChildren(el, oldVNode.children, newVNode.children); // Porovnáme a aktualizujeme deti.
    }
    return newVNode._dom!;
}

/**
 * Porovná staré a nové props a aplikuje zmeny na reálny DOM element.
 * @param el DOM element, na ktorom sa majú props aktualizovať.
 * @param oldProps Objekt so starými props.
 * @param newProps Objekt s novými props.
 */
function patchProps(
    el: Element,
    oldProps: Record<string, any>,
    newProps: Record<string, any>
) {
    // Prejdeme cez všetky nové props.
    for (const key in newProps) {
        const oldValue = oldProps[key];
        const newValue = newProps[key];
        // Ak sa hodnota zmenila, aplikujeme ju.
        if (oldValue !== newValue) {
            if (key.startsWith('on')) {
                // Ak je to event listener (napr. onClick).
                const eventName = key.slice(2).toLowerCase(); // Z onClick spraví 'click'.
                if (oldValue) el.removeEventListener(eventName, oldValue); // Odstránime starý listener.
                el.addEventListener(eventName, newValue); // Pridáme nový.
            } else if (key === 'style' && typeof newValue === 'object') {
                const style = (el as HTMLElement).style;
                const oldStyleObj = (oldValue as Record<string, string>) || {};

                // Odstránime staré štýly, ktoré v novom objekte nie sú.
                for (const styleName in oldStyleObj) {
                    if (!(styleName in newValue)) {
                        style[styleName as any] = ''; // Nastavíme na prázdny reťazec pre reset.
                    }
                }

                // Nastavíme nové alebo zmenené štýly.
                for (const styleName in newValue) {
                    if (style[styleName as any] !== newValue[styleName]) {
                        style[styleName as any] = newValue[styleName];
                    }
                }
            } else {
                // Inak je to bežný HTML atribút.
                if (newValue == null || newValue === false) {
                    // Ak je hodnota false, null alebo undefined, atribút odstránime.
                    el.removeAttribute(key);
                } else {
                    // Ak je hodnota `true`, nastavíme atribút bez hodnoty (napr. <button disabled>).
                    // Inak nastavíme atribút s danou textovou hodnotou.
                    el.setAttribute(key, newValue === true ? '' : newValue);
                }
            }
        }
    }
    // Prejdeme cez všetky staré props, aby sme zistili, ktoré boli odstránené.
    for (const key in oldProps) {
        if (!(key in newProps)) {
            // Ak starý kľúč neexistuje v nových props...
            if (key.startsWith('on')) {
                const eventName = key.slice(2).toLowerCase();
                el.removeEventListener(eventName, oldProps[key]);
            } else {
                el.removeAttribute(key);
            }
        }
    }
}

/**
 * Odstráni VNode a jeho reprezentáciu z reálneho DOMu.
 * @param vnode VNode, ktorý sa má odpojiť.
 */
export function unmount(vnode: VNode | string) {
    if (typeof vnode === 'string') {
        // Textový reťazec nemá čo odpojiť
        return
    }; 

    if (vnode.tag === Fragment) {
        // Pre fragment najprv zavolame unmount na deti (aby componentWillUnmount bežal kým je DOM živý)
        vnode.children.forEach((child) => unmount(child));

        // Potom odstránime DOM uzly
        (vnode._dom as Node[]).forEach((node) => (node as Element).remove());
    } else if (vnode._instance) {
        // Pre komponent zavoláme jeho lifecycle metódu
        vnode._instance.componentWillUnmount();
        
        // A rekurzívne odpojíme jeho vnútorný VNode
        unmount(vnode._instance._vnode!);
    } else {
        // HTML element (tj. všetko čo nie je Fragment ani Komponent)
        const el = vnode._dom as Element;

        // Najprv odpojíme deti
        vnode.children.forEach((child) => unmount(child));

        // Až potom odstránime samotný element
        el.remove(); 
    }
}

/**
 * Porovná staré a nové pole detí a aktualizuje DOM.
 * Toto je zjednodušený "reconciliation" algoritmus.
 *
 * @param parentEl Rodičovský DOM element, v ktorom sa zmeny odohrávajú.
 * @param oldChildren Pole starých detských VNodes (alebo stringov).
 * @param newChildren Pole nových detských VNodes (alebo stringov).
 * @param domNodesContext (Voliteľné) Explicitný zoznam DOM uzlov pre Fragmenty.
 */
function patchChildren(
    parentEl: Element,
    oldChildren: (VNode | string)[],
    newChildren: (VNode | string)[],
    domNodesContext?: Node[]
) {
    // Ak parentEl neexistuje, nemáme kde mountovať/patchovať. 
    if (!parentEl) {
        return;
    }

    // Ak máme kontext (sme vo Fragmente), použijeme ten. Inak berieme všetky deti rodiča.
    const oldDoms = domNodesContext || Array.from(parentEl.childNodes);
    const maxLength = Math.max(newChildren.length, oldChildren.length);
    
    // Iterujeme cez deti. Dĺžka cyklu je maximum z dĺžok oboch polí.
    for (let i = 0; i < maxLength; i++) {
        const oldChild = oldChildren[i];
        const newChild = newChildren[i];
        const oldDom = oldDoms[i];

        if (newChild === undefined) {
            // Nové dieťa neexistuje -> odstránime staré
            if (oldChild !== undefined) {
                unmount(oldChild);
            }
        } else if (oldChild === undefined) {
            // Staré dieťa neexistuje -> pridáme úplne nové
            if (typeof newChild === 'string') {
                parentEl.appendChild(document.createTextNode(newChild));
            } else {
                mount(newChild, parentEl);
            }
        } else if (typeof newChild === 'string') {
            // Nové dieťa je text
            if (typeof oldChild === 'string') {
                if (newChild !== oldChild && oldDom) {
                    oldDom.textContent = newChild;
                }
            } else if (oldDom) {
                (oldDom as ChildNode).replaceWith(document.createTextNode(newChild));
            }
        } else {
            // Nové dieťa je VNode (element alebo Fragment)
            if (typeof oldChild === 'string') {
                if (oldDom) {
                    const newDom = mount(newChild, parentEl);
                    const nodeToInsert = Array.isArray(newDom) ? newDom[0] : newDom;
                    (oldDom as ChildNode).replaceWith(nodeToInsert);
                }
            } else {
                // Obe sú VNode, ideme hlbšie
                patch(oldChild, newChild);
            }
        }
    }
}
