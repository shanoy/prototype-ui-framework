// Deklarujeme globálny menný priestor JSX (aby TS vedel ako zaobchádzať s JSX)
declare namespace JSX {
  /**
   * Všeobecná definícia akéhokoľvek HTML tagu (napr. 'div', 'a', 'p') 
   * Môže prijať akékoľvek atribúty.
   */
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}