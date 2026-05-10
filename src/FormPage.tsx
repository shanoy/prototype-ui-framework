import { Component } from './fw';

interface IFormPageState {
    meno: string;
    email: string;
    heslo: string;
    vek: string;
    telefon: string;
    sprava: string;
    pohlavie: string;
    zaujmy: string[];
    krajina: string;
    hodnotenie: string;
    farba: string;
    datum: string;
    isSubmitted: boolean;
}

export class FormPage extends Component<{}, IFormPageState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            meno: '',
            email: '',
            heslo: '',
            vek: '',
            telefon: '',
            sprava: '',
            pohlavie: '',
            zaujmy: [],
            krajina: 'sk',
            hodnotenie: '5',
            farba: '#6366f1',
            datum: '',
            isSubmitted: false,
        };
    }

    handleInput = (field: keyof IFormPageState) => (e: Event) => {
        const target = e.target as HTMLInputElement;
        this.setState({ [field]: target.value } as any);
    };

    handleCheckbox = (e: Event) => {
        const target = e.target as HTMLInputElement;
        const value = target.value;
        const checked = target.checked;
        const zaujmy = checked
            ? [...this.state.zaujmy, value]
            : this.state.zaujmy.filter((z) => z !== value);
        this.setState({ zaujmy });
    };

    handleSubmit = (e: Event) => {
        e.preventDefault();
        this.setState({ isSubmitted: true });
    };

    renderSubmitted() {
        const s = this.state;
        const zaujmyLabels: Record<string, string> = {
            sport: 'Šport',
            hudba: 'Hudba',
            technologie: 'Technológie',
            cestovanie: 'Cestovanie',
        };
        const krajinyLabels: Record<string, string> = {
            sk: 'Slovensko',
            cz: 'Česká republika',
            de: 'Nemecko',
            at: 'Rakúsko',
            pl: 'Poľsko',
        };
        const pohlavieLabels: Record<string, string> = {
            muz: 'Muž',
            zena: 'Žena',
            ine: 'Iné',
        };

        const rows: [string, string][] = [
            ['Meno a priezvisko', s.meno || '—'],
            ['E-mail', s.email || '—'],
            ['Heslo', s.heslo ? '•'.repeat(s.heslo.length) : '—'],
            ['Vek', s.vek ? `${s.vek} rokov` : '—'],
            ['Telefón', s.telefon || '—'],
            ['Pohlavie', pohlavieLabels[s.pohlavie] ?? '—'],
            ['Záujmy', s.zaujmy.length ? s.zaujmy.map((z) => zaujmyLabels[z]).join(', ') : '—'],
            ['Krajina', krajinyLabels[s.krajina] ?? s.krajina],
            ['Spokojnosť', `${s.hodnotenie} / 10`],
            ['Obľúbená farba', s.farba],
            ['Dátum narodenia', s.datum || '—'],
            ['Správa', s.sprava || '—'],
        ];

        return (
            <div>
                <h1 style='margin-bottom: 0.25rem;'>Odoslané!</h1>
                <p style='color: var(--text-muted); margin-top: 0; margin-bottom: 2rem;'>
                    Prehľad zadaných hodnôt formulára:
                </p>
                <div style='border: 1.5px solid var(--border); border-radius: 12px; overflow: hidden;'>
                    {rows.map(([label, value], i) => (
                        <div style={`display: flex; padding: 0.85rem 1.25rem; background: ${i % 2 === 0 ? 'var(--surface)' : 'var(--bg)'}; gap: 1rem; align-items: flex-start;`}>
                            <span style='flex: 0 0 200px; font-weight: 600; font-size: 0.875rem; color: var(--text-muted);'>{label}</span>
                            {label === 'Obľúbená farba'
                                ? <span style='display: flex; align-items: center; gap: 0.6rem; font-size: 0.95rem;'>
                                    <span style={`display: inline-block; width: 20px; height: 20px; border-radius: 50%; background: ${value}; border: 2px solid var(--border);`}></span>
                                    {value}
                                  </span>
                                : <span style='font-size: 0.95rem; color: var(--text); white-space: pre-wrap;'>{value}</span>
                            }
                        </div>
                    ))}
                </div>
                <button
                    style='margin-top: 1.5rem;'
                    onClick={() => this.setState({
                        meno: '', email: '', heslo: '', vek: '', telefon: '',
                        sprava: '', pohlavie: '', zaujmy: [], krajina: 'sk',
                        hodnotenie: '5', farba: '#6366f1', datum: '',
                        isSubmitted: false,
                    })}
                >
                    ← Nový formulár
                </button>
            </div>
        );
    }

    render() {
        if (this.state.isSubmitted) return this.renderSubmitted();

        const s = this.state;
        const labelStyle = 'font-weight: 600; font-size: 0.875rem; color: var(--text-muted); margin-bottom: 0.35rem; display: block;';
        const groupStyle = 'display: flex; flex-direction: column; gap: 0.35rem;';
        const rowStyle = 'display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;';

        return (
            <div>
                <h1 style='margin-bottom: 0.25rem;'>Kontaktný formulár</h1>
                <p style='color: var(--text-muted); margin-top: 0; margin-bottom: 2rem;'>
                    Ukážka práce s rôznymi typmi formulárových prvkov.
                </p>
                <form onSubmit={this.handleSubmit}>

                    {/* Riadok: Meno + Email */}
                    <div style={rowStyle}>
                        <div style={groupStyle}>
                            <label style={labelStyle}>Meno a priezvisko *</label>
                            <input
                                type='text'
                                value={s.meno}
                                placeholder='Ján Novák'
                                onInput={this.handleInput('meno')}
                                required
                            />
                        </div>
                        <div style={groupStyle}>
                            <label style={labelStyle}>E-mail *</label>
                            <input
                                type='email'
                                value={s.email}
                                placeholder='jan@priklad.sk'
                                onInput={this.handleInput('email')}
                                required
                            />
                        </div>
                    </div>

                    {/* Riadok: Heslo + Vek */}
                    <div style={rowStyle}>
                        <div style={groupStyle}>
                            <label style={labelStyle}>Heslo</label>
                            <input
                                type='password'
                                value={s.heslo}
                                placeholder='••••••••'
                                onInput={this.handleInput('heslo')}
                            />
                        </div>
                        <div style={groupStyle}>
                            <label style={labelStyle}>Vek</label>
                            <input
                                type='number'
                                value={s.vek}
                                placeholder='25'
                                min='1'
                                max='120'
                                onInput={this.handleInput('vek')}
                            />
                        </div>
                    </div>

                    {/* Riadok: Telefón + Dátum */}
                    <div style={rowStyle}>
                        <div style={groupStyle}>
                            <label style={labelStyle}>Telefónne číslo</label>
                            <input
                                type='tel'
                                value={s.telefon}
                                placeholder='+421 900 000 000'
                                onInput={this.handleInput('telefon')}
                            />
                        </div>
                        <div style={groupStyle}>
                            <label style={labelStyle}>Dátum narodenia</label>
                            <input
                                type='date'
                                value={s.datum}
                                onInput={this.handleInput('datum')}
                            />
                        </div>
                    </div>

                    {/* Krajina */}
                    <div style={groupStyle}>
                        <label style={labelStyle}>Krajina</label>
                        <select onchange={this.handleInput('krajina') as any} value={s.krajina}>
                            <option value='sk' selected={s.krajina === 'sk'}>Slovensko</option>
                            <option value='cz' selected={s.krajina === 'cz'}>Česká republika</option>
                            <option value='de' selected={s.krajina === 'de'}>Nemecko</option>
                            <option value='at' selected={s.krajina === 'at'}>Rakúsko</option>
                            <option value='pl' selected={s.krajina === 'pl'}>Poľsko</option>
                        </select>
                    </div>

                    {/* Pohlavie - radio */}
                    <div style={groupStyle}>
                        <label style={labelStyle}>Pohlavie</label>
                        <div style='display: flex; gap: 1.5rem;'>
                            {(['muz', 'zena', 'ine'] as const).map((val) => {
                                const labels: Record<string, string> = { muz: 'Muž', zena: 'Žena', ine: 'Iné' };
                                return (
                                    <label style='display: flex; align-items: center; gap: 0.4rem; font-size: 0.95rem; cursor: pointer;'>
                                        <input
                                            type='radio'
                                            name='pohlavie'
                                            value={val}
                                            checked={s.pohlavie === val}
                                            onchange={this.handleInput('pohlavie') as any}
                                        />
                                        {labels[val]}
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    {/* Záujmy - checkboxy */}
                    <div style={groupStyle}>
                        <label style={labelStyle}>Záujmy</label>
                        <div style='display: flex; flex-wrap: wrap; gap: 0.75rem 1.5rem;'>
                            {([['sport', 'Šport'], ['hudba', 'Hudba'], ['technologie', 'Technológie'], ['cestovanie', 'Cestovanie']] as [string, string][]).map(([val, lbl]) => (
                                <label style='display: flex; align-items: center; gap: 0.4rem; font-size: 0.95rem; cursor: pointer;'>
                                    <input
                                        type='checkbox'
                                        value={val}
                                        checked={s.zaujmy.includes(val)}
                                        onchange={this.handleCheckbox}
                                    />
                                    {lbl}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Range - hodnotenie */}
                    <div style={groupStyle}>
                        <label style={labelStyle}>
                            Spokojnosť so službou: <strong style='color: var(--primary);'>{s.hodnotenie} / 10</strong>
                        </label>
                        <input
                            type='range'
                            min='1'
                            max='10'
                            value={s.hodnotenie}
                            onInput={this.handleInput('hodnotenie')}
                            style='accent-color: var(--primary); width: 100%;'
                        />
                        <div style='display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted);'>
                            <span>1 – Veľmi nespokojný</span>
                            <span>10 – Veľmi spokojný</span>
                        </div>
                    </div>

                    {/* Color picker */}
                    <div style={groupStyle}>
                        <label style={labelStyle}>Obľúbená farba</label>
                        <div style='display: flex; align-items: center; gap: 0.75rem;'>
                            <input
                                type='color'
                                value={s.farba}
                                onInput={this.handleInput('farba')}
                                style='width: 48px; height: 48px; border: 1.5px solid var(--border); border-radius: 8px; cursor: pointer; padding: 2px;'
                            />
                            <span style='font-size: 0.9rem; color: var(--text-muted);'>{s.farba}</span>
                        </div>
                    </div>

                    {/* Textarea */}
                    <div style={groupStyle}>
                        <label style={labelStyle}>Správa / poznámka</label>
                        <textarea
                            placeholder='Napíšte nám niečo...'
                            rows='4'
                            onInput={this.handleInput('sprava') as any}
                            style='padding: 0.7rem 1rem; border: 1.5px solid var(--border); border-radius: 8px; font-family: inherit; font-size: 0.95rem; resize: vertical; outline: none; color: var(--text);'
                        >{s.sprava}</textarea>
                    </div>

                    <button type='submit'>Odoslať formulár →</button>
                </form>
            </div>
        );
    }
}
