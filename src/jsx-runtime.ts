import { h } from './fw';

function normalizeChildren(children: any): any[] {
    if (children == null || children === false) return [];
    if (Array.isArray(children)) {
        return children.flatMap(normalizeChildren);
    }
    if (typeof children === 'number' || typeof children === 'boolean') {
        return [String(children)];
    }
    return [children];
}

export function jsx(type: any, props: any, key?: any) {
    const { children, ...rest } = props || {};
    const normalizedChildren = normalizeChildren(children);
    return h(type, rest, normalizedChildren);
}

export const jsxs = jsx;
export const Fragment = 'FRAGMENT';
