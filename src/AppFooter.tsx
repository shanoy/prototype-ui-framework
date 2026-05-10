import { Component } from './fw';

export class AppFooter extends Component {
    render() {
        const currentYear = new Date().getFullYear();
        return (
            <footer>
                <p>© {currentYear} Bakalarsky UI framework</p>
            </footer>
        );
    }
}
