import { Component } from './fw';
import { AppHeader } from './AppHeader';
import { AppFooter } from './AppFooter';

export class App extends Component {
    render() {
        return (
            <div>
                <AppHeader />
                <main id="router-outlet"></main>
                <AppFooter />
            </div>
        );
    }
}
