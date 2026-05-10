import './style.css';
import { createApp } from './fw';
import { App } from './App';
import { HomePage } from './HomePage';
import { AboutPage } from './AboutPage';
import { FormPage } from './FormPage';
import { PostsPage, PostDetailPage } from './PostsPage';
import { KomunikaciaPage } from './KomunikaciaPage';
import { SortingVisualizerPage } from './SortingVisualizerPage';
import { GameOfLifePage } from './GameOfLifePage';
import { NotFoundPage } from './NotFoundPage';

interface IAppState {
    currentPage: string;
}

createApp<IAppState>({
    AppShell: App,
    routes: {
        '/': HomePage,
        '/about': AboutPage,
        '/form': FormPage,
        '/komunikacia': KomunikaciaPage,
        '/posts': PostsPage,
        '/posts/:id': PostDetailPage,
        '/sorting': SortingVisualizerPage,
        '/game': GameOfLifePage,
        '*': NotFoundPage,
    },
    rootSelector: '#app-container',
    outletSelector: '#router-outlet',
    initialState: { currentPage: window.location.pathname },
});
