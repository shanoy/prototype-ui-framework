import { Component, appStore } from './fw';

export class AppHeader extends Component<{}, { activePath: string; menuOpen: boolean }> {
    private unsubscribe: (() => void) | null = null;

    constructor(props: {}) {
        super(props);
        this.state = { activePath: appStore.getState().currentPage, menuOpen: false };
    }

    componentDidMount() {
        this.unsubscribe = appStore.subscribe((newState) => {
            this.setState({ activePath: newState.currentPage });
        });
    }

    componentWillUnmount() {
        if (this.unsubscribe) this.unsubscribe();
    }

    activeClass = (path: string): string =>
        this.state.activePath === path ? 'active' : '';

    toggleMenu = () => {
        this.setState({ menuOpen: !this.state.menuOpen });
    };

    closeMenu = () => {
        this.setState({ menuOpen: false });
    };

    render() {
        const { menuOpen } = this.state;
        return (
            <header class={menuOpen ? 'nav-open' : ''}>
                <div class='logo'>BC UI Framework</div>
                <button class='hamburger' onClick={this.toggleMenu} aria-label='Menu'>
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <nav class={menuOpen ? 'nav-open' : ''}>
                    <a href='/' data-link='true' class={this.activeClass('/')} onClick={this.closeMenu}>
                        Domov
                    </a>
                    <a href='/posts' data-link='true' class={this.activeClass('/posts')} onClick={this.closeMenu}>
                        Príspevky (API)
                    </a>
                    <a href='/form' data-link='true' class={this.activeClass('/form')} onClick={this.closeMenu}>
                        Formulár
                    </a>
                    <a href='/komunikacia' data-link='true' class={this.activeClass('/komunikacia')} onClick={this.closeMenu}>
                        Komunikácia komponentov
                    </a>
                    <a href='/about' data-link='true' class={this.activeClass('/about')} onClick={this.closeMenu}>
                        O projekte
                    </a>
                    <a href='/sorting' data-link='true' class={this.activeClass('/sorting')} onClick={this.closeMenu}>
                        Triedenie
                    </a>
                    <a href='/game' data-link='true' class={this.activeClass('/game')} onClick={this.closeMenu}>
                        Game of Life
                    </a>
                </nav>
            </header>
        );
    }
}
