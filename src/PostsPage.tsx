import { Component } from './fw';

interface IPost {
    id: number;
    title: string;
    body: string;
}

interface IPostsPageState {
    posts: IPost[];
    loading: boolean;
    error: string | null;
}

interface IPostDetailPageState {
    post: IPost | null;
    loading: boolean;
    error: string | null;
}

export class PostsPage extends Component<{}, IPostsPageState> {
    constructor(props: {}) {
        super(props);
        this.state = { posts: [], loading: true, error: null };
    }

    async componentDidMount() {
        try {
            const response = await fetch(
                'https://jsonplaceholder.typicode.com/posts?_limit=10',
            );
            if (!response.ok)
                throw new Error(`Chyba servera: ${response.status}`);
            const data = (await response.json()) as IPost[];
            this.setState({ posts: data, loading: false });
        } catch (error: any) {
            this.setState({ error: error.message, loading: false });
        }
    }

    render() {
        if (this.state.loading) {
            return (
                <div>
                    <h1>Príspevky</h1>
                    <p>Načítavam dáta zo servera...</p>
                </div>
            );
        }

        if (this.state.error) {
            return (
                <div>
                    <h1>Chyba</h1>
                    <p style='color: red;'>
                        Nepodarilo sa načítať dáta: {this.state.error}
                    </p>
                </div>
            );
        }

        return (
            <div>
                <h1>Príspevky z API</h1>
                <div class='posts-list'>
                    {this.state.posts.map((post) => (
                        <article>
                            <h3>
                                {post.id}. {post.title}
                            </h3>
                            <p>{post.body.substring(0, 50)}...</p>
                            <a href={`/posts/${post.id}`} data-link='true'>
                                Čítať viac →
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        );
    }
}

export class PostDetailPage extends Component<
    { params: { id: string } },
    IPostDetailPageState
> {
    constructor(props: { params: { id: string } }) {
        super(props);
        this.state = { post: null, loading: true, error: null };
    }

    async componentDidMount() {
        const postId = this.props.params.id;

        if (!postId) {
            this.setState({ error: 'Chýbajúce ID príspevku', loading: false });
            return;
        }

        try {
            const response = await fetch(
                `https://jsonplaceholder.typicode.com/posts/${postId}`,
            );

            if (!response.ok) {
                throw new Error(
                    `Príspevok sa nenašiel (Status: ${response.status})`,
                );
            }

            const data = (await response.json()) as IPost;
            this.setState({ post: data, loading: false });
        } catch (error: any) {
            this.setState({ error: error.message, loading: false });
        }
    }

    render() {
        if (this.state.loading) {
            return <div>Načítavam detail príspevku...</div>;
        }

        if (this.state.error) {
            return (
                <div>
                    <h2>Chyba</h2>
                    <p style='color: #ef4444;'>{this.state.error}</p>
                    <a href='/posts' data-link='true'>
                        ← Späť na zoznam
                    </a>
                </div>
            );
        }

        const post = this.state.post!;

        return (
            <div>
                <a
                    href='/posts'
                    data-link='true'
                    style='display: inline-block; margin-bottom: 1.5rem;'
                >
                    ← Späť na zoznam
                </a>
                <article style='border: 1px solid var(--border); padding: 1.75rem; border-radius: 12px;'>
                    <h1 style='margin-top: 0'>Detail príspevku #{post.id}</h1>
                    <h2>{post.title}</h2>
                    <p style='line-height: 1.7; font-size: 1.05rem; color: var(--text-muted);'>
                        {post.body}
                    </p>
                    <hr style='border: none; border-top: 1px solid var(--border); margin: 1.25rem 0;' />
                    <small style='color: var(--text-muted); font-size: 0.8rem;'>Načítané cez dynamický parameter v URL.</small>
                </article>
            </div>
        );
    }
}
