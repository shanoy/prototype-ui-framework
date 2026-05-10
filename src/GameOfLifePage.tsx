import { Component } from './fw';

// --- Konštanty a Typy ---
const ROWS = 25;
const COLS = 25;

interface IGameOfLifeState {
    grid: boolean[][];
    generation: number;
    isRunning: boolean;
    speedMs: number;
}

// Pomocná funkcia na vytvorenie prázdnej mriežky
const createEmptyGrid = (): boolean[][] => {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(false));
};

// Pomocná funkcia na vytvorenie náhodnej mriežky
const createRandomGrid = (): boolean[][] => {
    return Array.from({ length: ROWS }, () =>
        Array.from({ length: COLS }, () => Math.random() > 0.7),
    );
};

// Susedia (offsety) pre výpočet
const operations = [
    [0, 1],
    [0, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
    [-1, -1],
    [1, 0],
    [-1, 0],
];

export class GameOfLifePage extends Component<{}, IGameOfLifeState> {
    private intervalId: any = null;

    constructor(props: {}) {
        super(props);
        this.state = {
            grid: createEmptyGrid(),
            generation: 0,
            isRunning: false,
            speedMs: 200, // Rýchlosť simulácie
        };
    }

    // --- Herná logika ---

    runSimulationStep = () => {
        const { grid } = this.state;
        const newGrid = createEmptyGrid();

        let hasChanges = false;

        for (let i = 0; i < ROWS; i++) {
            for (let j = 0; j < COLS; j++) {
                let neighbors = 0;
                // Spočítame živých susedov
                operations.forEach(([x, y]) => {
                    const newI = i + x;
                    const newJ = j + y;
                    // Kontrola okrajov mriežky
                    if (newI >= 0 && newI < ROWS && newJ >= 0 && newJ < COLS) {
                        neighbors += grid[newI][newJ] ? 1 : 0;
                    }
                });

                // Aplikácia pravidiel Conway's Game of Life
                if (grid[i][j]) {
                    // Bunka je živá
                    if (neighbors === 2 || neighbors === 3) {
                        newGrid[i][j] = true; // Prežije
                    } else {
                        newGrid[i][j] = false; // Zomrie (podľudnenie/preľudnenie)
                        hasChanges = true;
                    }
                } else {
                    // Bunka je mŕtva
                    if (neighbors === 3) {
                        newGrid[i][j] = true; // Ožije (reprodukcia)
                        hasChanges = true;
                    }
                }
            }
        }

        // Ak sa nič nezmenilo, zastavíme simuláciu (optimalizácia)
        if (!hasChanges && this.state.isRunning) {
            this.stopSimulation();
            return;
        }

        this.setState({
            grid: newGrid,
            generation: this.state.generation + 1,
        });
    };

    startSimulation = () => {
        if (this.state.isRunning) return;
        this.setState({ isRunning: true });
        this.intervalId = setInterval(
            this.runSimulationStep,
            this.state.speedMs,
        );
    };

    stopSimulation = () => {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        this.setState({ isRunning: false });
    };

    toggleCell = (row: number, col: number) => {
        const newGrid = this.state.grid.map((r, rIndex) =>
            r.map((c, cIndex) => (rIndex === row && cIndex === col ? !c : c)),
        );
        this.setState({ grid: newGrid });
    };

    handleRandomize = () => {
        this.stopSimulation();
        this.setState({
            grid: createRandomGrid(),
            generation: 0,
        });
    };

    handleClear = () => {
        this.stopSimulation();
        this.setState({
            grid: createEmptyGrid(),
            generation: 0,
        });
    };

    // Upratanie po odchode zo stránky
    componentWillUnmount() {
        this.stopSimulation();
    }

    render() {
        // Štýly definované priamo tu pre jednoduchosť, v reále by boli v CSS
        const gridStyle = `
            display: grid;
            grid-template-columns: repeat(${COLS}, 20px);
            gap: 1px;
            background-color: #ccc;
            width: fit-content;
            margin: 20px auto;
            border: 1px solid #999;
        `;

        return (
            <div style='text-align: center;'>
                <h1>Game of Life (Celulárny automat)</h1>
                <p style='max-width: 600px; margin: 0 auto 20px auto; color: #555;'>
                    Ide o matematický model, ktorý vytvoril{' '}
                    <strong>John Conway</strong>. Ide o hru "bez hráčov", kde
                    vývoj určuje len počiatočné nastavenie. Každý krok simulácie
                    vyžaduje porovnanie celého Virtual DOM stromu mriežky (
                    {ROWS * COLS} buniek).
                </p>

                <h2>Základné kamene</h2>
                <ul class="list-style-none">
                    <li>
                        <strong>Svet:</strong> Nekonečná mriežka štvorcových
                        buniek.
                    </li>
                    <li>
                        <strong>Stavy:</strong> Každá bunka je buď{' '}
                        <span class='highlight'>živá</span> alebo{' '}
                        <span class='highlight'>mŕtva</span>.
                    </li>
                    <li>
                        <strong>Susedstvo:</strong> Každá bunka sleduje svojich
                        8 najbližších susedov.
                    </li>
                </ul>

                <h2>Pravidlá evolúcie</h2>
                <div class='rules-grid'>
                    <div class='rule-card'>
                        <strong>1. Osamelosť</strong>
                        <br />
                        Živá bunka s menej ako 2 susedmi zomiera.
                    </div>
                    <div class='rule-card'>
                        <strong>2. Stabilita</strong>
                        <br />
                        Živá bunka s 2 alebo 3 susedmi prežíva.
                    </div>
                    <div class='rule-card'>
                        <strong>3. Premnoženie</strong>
                        <br />
                        Živá bunka s viac ako 3 susedmi zomiera.
                    </div>
                    <div class='rule-card'>
                        <strong>4. Zrodenie</strong>
                        <br />
                        Mŕtva bunka s presne 3 susedmi ožije.
                    </div>
                </div>

                <div style='margin-bottom: 15px; margin-top: 15px;'>
                    <button
                        onClick={
                            this.state.isRunning
                                ? this.stopSimulation
                                : this.startSimulation
                        }
                        style={`background-color: ${this.state.isRunning ? '#dc3545' : '#28a745'}; color: white; margin-right: 10px;`}
                    >
                        {this.state.isRunning
                            ? 'Zastaviť'
                            : 'Spustiť simuláciu'}
                    </button>

                    <button
                        onClick={this.runSimulationStep}
                        disabled={this.state.isRunning}
                        style='margin-right: 10px;'
                    >
                        +1 Krok
                    </button>

                    <button
                        onClick={this.handleRandomize}
                        style='margin-right: 10px;'
                    >
                        Náhodne
                    </button>

                    <button onClick={this.handleClear}>Vyčistiť</button>
                </div>

                <h3>Generácia: {this.state.generation}</h3>

                <div style={gridStyle}>
                    {this.state.grid.map((row, i) =>
                        row.map((col, j) => (
                            <div
                                onClick={() => this.toggleCell(i, j)}
                                style={`
                                    width: 20px;
                                    height: 20px;
                                    background-color: ${col ? '#000' : '#fff'};
                                    cursor: pointer;
                                `}
                            />
                        )),
                    )}
                </div>

                <div style='margin-top: 20px; font-size: 0.9em; color: #666;'>
                    <strong>Tip:</strong> Kliknutím na bunky môžete vytvárať
                    vlastné vzory.
                </div>
            </div>
        );
    }
}
