import { Component } from './fw';

interface ICounterProps {
    initialValue: string;
    onCountChange: (newCount: number) => void;
}

interface ICounterState {
    count: number;
}

interface ISelectPageOption {
    value: string;
    label: string;
}

interface ISelectPageState {
    message: string;
    newCount: number;
    totalChanges: number;
    selectedValue: string;
    options: ISelectPageOption[];
}

class Counter extends Component<ICounterProps, ICounterState> {
    constructor(props: ICounterProps) {
        super(props);
        this.state = { count: parseInt(this.props.initialValue || '0', 10) };
    }

    increment = () => {
        const newCount = this.state.count + 1;
        this.setState({ count: newCount });
        if (this.props.onCountChange) this.props.onCountChange(newCount);
    };

    decrement = () => {
        const newCount = this.state.count - 1;
        this.setState({ count: newCount });
        if (this.props.onCountChange) this.props.onCountChange(newCount);
    };

    render() {
        return (
            <div style='border: 1.5px solid var(--primary-light); background: var(--primary-light); padding: 1.5rem; border-radius: 12px; margin-top: 1rem; text-align: center;'>
                <h3 style='color: var(--primary); margin-bottom: 0.75rem;'>Počítadlo (dieťa komponenta)</h3>
                <p style='font-size: 2.5rem; font-weight: 700; margin: 0.75rem 0; color: var(--primary); letter-spacing: -0.04em;'>
                    {this.state.count}
                </p>
                <div style='display: flex; gap: 0.5rem; justify-content: center;'>
                    <button onClick={this.decrement}>− Znížiť</button>
                    <button onClick={this.increment}>+ Zvýšiť</button>
                </div>
            </div>
        );
    }
}

export class KomunikaciaPage extends Component<{}, ISelectPageState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            message: 'Čakám na zmenu v Counter komponente...',
            newCount: 10,
            totalChanges: 0,
            selectedValue: 'moznostB',
            options: [
                { value: 'moznostA', label: 'Možnosť A' },
                { value: 'moznostB', label: 'Možnosť B (predvolená)' },
                { value: 'moznostC', label: 'Možnosť C' },
            ],
        };
    }

    handleCounterUpdate = (newCount: number) => {
        this.setState({
            message: `Hodnota v Counter komponente sa zmenila na: ${newCount}`,
            totalChanges: this.state.totalChanges + 1,
            newCount,
        });
    };

    handleChange = (event: Event) => {
        const target = event.target as HTMLSelectElement;
        this.setState({ selectedValue: target.value });
    };

    render() {
        return (
            <>
                <h1>Komunikácia komponentov</h1>
                <p>{this.state.message}</p>
                <p>
                    Celkový počet zmien:{' '}
                    <strong>{this.state.totalChanges}</strong>
                </p>
                <p>
                    Hodnota v childe zobrazená v parente:{' '}
                    <strong>{this.state.newCount}</strong>
                </p>

                <Counter
                    initialValue='10'
                    onCountChange={this.handleCounterUpdate}
                />

                <p>Vyber si jednu z možností:</p>
                <select
                    onchange={this.handleChange}
                    value={this.state.selectedValue}
                >
                    {this.state.options.map((opt) => (
                        <option
                            value={opt.value}
                            selected={this.state.selectedValue === opt.value}
                        >
                            {opt.label}
                        </option>
                    ))}
                </select>

                <h3 style='margin-top: 2rem;'>
                    Aktuálne vybraná hodnota v stave:
                </h3>
                <strong>{this.state.selectedValue}</strong>
                {this.state.selectedValue === 'moznostC' ? null : (
                    <>&nbsp;Nie je to moznost C</>
                )}
                <h4>Koniec</h4>
            </>
        );
    }
}
