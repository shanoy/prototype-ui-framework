import { Component } from './fw';

type SortStep = {
    array: number[];
    comparisonIndices: number[];
    sortedIndex: number[];
    logMessage: string;
};

type AlgorithmType = 'bubble' | 'selection' | 'quicksort';

const generateRandomArray = (size = 15) => {
    const array = [];
    for (let i = 0; i < size; i++) {
        array.push(Math.floor(Math.random() * 90) + 10);
    }
    return array;
};


const generateBubbleSortHistory = (initialArray: number[]): SortStep[] => {
    const history: SortStep[] = [];
    const arr = [...initialArray];
    const n = arr.length;
    history.push({
        array: [...arr],
        comparisonIndices: [],
        sortedIndex: [],
        logMessage: 'Bubble Sort: Pripravený na spustenie.',
    });
    let swapped;
    let lastSortedIndex = n;
    do {
        swapped = false;
        const sortedIndices = Array.from(
            { length: n - lastSortedIndex },
            (_, k) => lastSortedIndex + k
        );
        for (let i = 0; i < lastSortedIndex - 1; i++) {
            history.push({
                array: [...arr],
                comparisonIndices: [i, i + 1],
                sortedIndex: sortedIndices,
                logMessage: `Porovnávam ${arr[i]} s ${arr[i + 1]}.`,
            });
            if (arr[i] > arr[i + 1]) {
                swapped = true;
                history.push({
                    array: [...arr],
                    comparisonIndices: [i, i + 1],
                    sortedIndex: sortedIndices,
                    logMessage: `Je väčší (${arr[i]} > ${
                        arr[i + 1]
                    }). Prehadzujem...`,
                });
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                history.push({
                    array: [...arr],
                    comparisonIndices: [i, i + 1],
                    sortedIndex: sortedIndices,
                    logMessage: 'Prvky boli prehodené.',
                });
            }
        }
        lastSortedIndex--;
    } while (swapped && lastSortedIndex > 0);
    history.push({
        array: [...arr],
        comparisonIndices: [],
        sortedIndex: Array.from({ length: n }, (_, k) => k),
        logMessage: 'Hotovo! Pole je úspešne utriedené.',
    });
    return history;
};
const generateSelectionSortHistory = (initialArray: number[]): SortStep[] => {
    const history: SortStep[] = [];
    const arr = [...initialArray];
    const n = arr.length;
    history.push({
        array: [...arr],
        comparisonIndices: [],
        sortedIndex: [],
        logMessage: 'Selection Sort: Pripravený na spustenie.',
    });
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        const sortedIndices = Array.from({ length: i }, (_, k) => k);
        history.push({
            array: [...arr],
            comparisonIndices: [i],
            sortedIndex: sortedIndices,
            logMessage: `Hľadám minimum pre pozíciu ${i}. Začínam s ${arr[minIndex]}.`,
        });
        for (let j = i + 1; j < n; j++) {
            history.push({
                array: [...arr],
                comparisonIndices: [minIndex, j],
                sortedIndex: sortedIndices,
                logMessage: `Porovnávam minimum ${arr[minIndex]} s prvkom ${arr[j]}.`,
            });
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
                history.push({
                    array: [...arr],
                    comparisonIndices: [minIndex],
                    sortedIndex: sortedIndices,
                    logMessage: `Našiel som nové minimum: ${arr[minIndex]}.`,
                });
            }
        }
        if (minIndex !== i) {
            history.push({
                array: [...arr],
                comparisonIndices: [i, minIndex],
                sortedIndex: sortedIndices,
                logMessage: `Vymením prvok na pozícii ${i} (${arr[i]}) s minimom (${arr[minIndex]}).`,
            });
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        }
        sortedIndices.push(i);
        history.push({
            array: [...arr],
            comparisonIndices: [i],
            sortedIndex: [...sortedIndices],
            logMessage: `Prvok ${arr[i]} je na správnom mieste.`,
        });
    }
    history.push({
        array: [...arr],
        comparisonIndices: [],
        sortedIndex: Array.from({ length: n }, (_, k) => k),
        logMessage: 'Hotovo! Pole je úspešne utriedené.',
    });
    return history;
};
const generateQuickSortHistory = (initialArray: number[]): SortStep[] => {
    const history: SortStep[] = [];
    const arr = [...initialArray];
    const sortedIndices: number[] = [];
    history.push({
        array: [...arr],
        comparisonIndices: [],
        sortedIndex: [],
        logMessage: 'Quick Sort: Pripravený na spustenie.',
    });
    quickSortRecursive(arr, 0, arr.length - 1, history, sortedIndices);
    history.push({
        array: [...arr],
        comparisonIndices: [],
        sortedIndex: Array.from({ length: arr.length }, (_, k) => k),
        logMessage: 'Hotovo! Pole je úspešne utriedené.',
    });
    return history;
};

const quickSortRecursive = (
    arr: number[],
    low: number,
    high: number,
    history: SortStep[],
    sortedIndices: number[]
) => {
    if (low >= high) {
        if (low >= 0 && low < arr.length && !sortedIndices.includes(low))
            sortedIndices.push(low);
        if (high >= 0 && high < arr.length && !sortedIndices.includes(high))
            sortedIndices.push(high);
        return;
    }
    const pivotIndex = high;
    const pivotValue = arr[pivotIndex];
    let i = low - 1;
    history.push({
        array: [...arr],
        comparisonIndices: [pivotIndex],
        sortedIndex: [...sortedIndices],
        logMessage: `Vyberám pivot ${pivotValue} v rozsahu [${low}-${high}].`,
    });

    for (let j = low; j < high; j++) {
        history.push({
            array: [...arr],
            comparisonIndices: [j, pivotIndex],
            sortedIndex: [...sortedIndices],
            logMessage: `Porovnávam ${arr[j]} s pivotom ${pivotValue}.`,
        });
        if (arr[j] < pivotValue) {
            i++;
            if (i !== j) {
                history.push({
                    array: [...arr],
                    comparisonIndices: [i, j],
                    sortedIndex: [...sortedIndices],
                    logMessage: `Vymieňam ${arr[i]} s ${arr[j]}.`,
                });
                [arr[i], arr[j]] = [arr[j], arr[i]];
            }
        }
    }

    const finalPivotIndex = i + 1;
    if (finalPivotIndex !== pivotIndex) {
        history.push({
            array: [...arr],
            comparisonIndices: [finalPivotIndex, pivotIndex],
            sortedIndex: [...sortedIndices],
            logMessage: `Umiestňujem pivot ${pivotValue} na finálnu pozíciu.`,
        });
        [arr[finalPivotIndex], arr[pivotIndex]] = [
            arr[pivotIndex],
            arr[finalPivotIndex],
        ];
    }
    sortedIndices.push(finalPivotIndex);
    history.push({
        array: [...arr],
        comparisonIndices: [finalPivotIndex],
        sortedIndex: [...sortedIndices],
        logMessage: `Pivot ${arr[finalPivotIndex]} je na mieste. Rozdeľujem zvyšok.`,
    });
    quickSortRecursive(arr, low, finalPivotIndex - 1, history, sortedIndices);
    quickSortRecursive(arr, finalPivotIndex + 1, high, history, sortedIndices);
};


class IndexAxis extends Component<{ count: number }> {
    render() {
        const { count } = this.props;
        if (count > 50) return null;
        const indices = Array.from({ length: count }, (_, i) => i);
        return (
            <div class='index-container'>
                {indices.map((index) => (
                    <div class='index-label' key={index}>
                        {index}
                    </div>
                ))}
            </div>
        );
    }
}

class StepCounter extends Component<{ current: number; total: number }> {
    render() {        
        const { current, total } = this.props;
        return (
            <div style='margin-top: 15px; font-family: monospace; font-size: 14px;'>
                Krok: {current + 1} / {total}
            </div>
        );
    }
}

class LogDisplay extends Component<{ message: string }> {
    render() {
        return (
            <div style='margin-top: 5px; height: 20px; font-style: italic; color: #555;'>
                {this.props.message}
            </div>
        );
    }
}

class Controls extends Component<{
    onNext: () => void;
    onPrev: () => void;
    isFirstStep: boolean;
    isLastStep: boolean;
}> {
    render() {
        const { onNext, onPrev, isFirstStep, isLastStep } = this.props;
        console.log('this.props', this.props);

        return (
            <div style='margin-top: 10px; display: flex; align-items: center; gap: 20px;'>
                <button onClick={onPrev} disabled={isFirstStep}>
                    {'<<'} Predchádzajúci krok
                </button>
                <button
                    onClick={onNext}
                    disabled={isLastStep}
                >
                    Ďalší krok {'>>'}
                </button>
            </div>
        );
    }
}

class BarChart extends Component<SortStep> {
    render() {
        const { array, comparisonIndices, sortedIndex } = this.props;

        const getBarClassName = (index: number) => {
            if (comparisonIndices.includes(index)) {
                return 'bar bar-comparing';
            }
            if (sortedIndex.includes(index)) {
                return 'bar bar-sorted';
            }
            return 'bar';
        };

        const showValues = array.length <= 30;

        return (
            <div class='chart-container'>
                {array.map((value, idx) => (
                    <div class='bar-wrapper' key={idx}>
                        {showValues && <span class='bar-value'>{value}</span>}
                        <div
                            class={getBarClassName(idx)}
                            style={{ height: `${value * 2.5}px` }}
                        ></div>
                    </div>
                ))}
            </div>
        );
    }
}

class AlgorithmSelector extends Component<{
    selected: string;
    onChange: (newAlgo: string) => void;
}> {
    render() {
        const { selected, onChange } = this.props;
        return (
            <div style='display: flex; align-items: center;'>
                <label for='algorithm-select' style='margin-right: 10px;'>
                    Zvoľte algoritmus:
                </label>
                <select
                    id='algorithm-select'
                    value={selected}
                    onchange={(e: Event) => {
                        const target = e.target as HTMLSelectElement;
                        onChange(target.value);
                    }}
                >
                    <option value='bubble'>Bubble Sort</option>
                    <option value='selection'>Selection Sort</option>
                    <option value='quicksort'>Quick Sort</option>
                </select>
            </div>
        );
    }
}


interface ISortingVisualizerState {
    numberSet: number[];
    history: SortStep[];
    currentStep: number;
    algorithm: AlgorithmType;
}

export class SortingVisualizerPage extends Component<
    {},
    ISortingVisualizerState
> {
    constructor(props: {}) {
        super(props);
        this.state = {
            numberSet: [],
            history: [],
            currentStep: 0,
            algorithm: 'bubble',
        };
    }

    componentDidMount() {
        this.generateNewSet();
    }

    handleNextStep = () => {
        this.setState({
            currentStep: Math.min(
                this.state.currentStep + 1,
                this.state.history.length - 1
            ),
        });
    };

    handlePrevStep = () => {
        this.setState({
            currentStep: Math.max(this.state.currentStep - 1, 0),
        });
    };

    regenerateHistory = (algo: AlgorithmType, numbers: number[]) => {
        let newHistory: SortStep[];
        const numbersCopy = [...numbers];

        if (algo === 'bubble') {
            newHistory = generateBubbleSortHistory(numbersCopy);
        } else if (algo === 'selection') {
            newHistory = generateSelectionSortHistory(numbersCopy);
        } else {
            newHistory = generateQuickSortHistory(numbersCopy);
        }

        this.setState({ history: newHistory, currentStep: 0 });
    };

    generateNewSet = () => {
        const newNumbers = generateRandomArray();
        this.setState({ numberSet: newNumbers });
        this.regenerateHistory(this.state.algorithm, newNumbers);
    };

    handleAlgorithmChange = (newAlgo: string) => {
        const typedAlgo = newAlgo as AlgorithmType;
        this.setState({ algorithm: typedAlgo });
        this.regenerateHistory(typedAlgo, this.state.numberSet);
    };

    render() {
        if (this.state.history.length === 0) {
            return <div>Generujem históriu...</div>;
        }

        const currentFrame = this.state.history[this.state.currentStep];
        const isFirstStep = this.state.currentStep === 0;
        const isLastStep =
            this.state.currentStep === this.state.history.length - 1;

        return (
            <div>
                <h2>Vizualizácia triediacich algoritmov</h2>
                <div style='display: flex; align-items: center; gap: 20px;'>
                    <AlgorithmSelector
                        selected={this.state.algorithm}
                        onChange={this.handleAlgorithmChange}
                    />
                    <button onClick={this.generateNewSet}>
                        Generovať nový set
                    </button>
                </div>

                <Controls
                    onNext={this.handleNextStep}
                    onPrev={this.handlePrevStep}
                    isFirstStep={isFirstStep}
                    isLastStep={isLastStep}
                />

                <StepCounter
                    current={this.state.currentStep}
                    total={this.state.history.length}
                />
                <LogDisplay message={currentFrame.logMessage} />
                <BarChart
                    array={currentFrame.array}
                    comparisonIndices={currentFrame.comparisonIndices}
                    sortedIndex={currentFrame.sortedIndex}
                    logMessage={currentFrame.logMessage}
                />
                <IndexAxis count={currentFrame.array.length} />
            </div>
        );
    }
}
