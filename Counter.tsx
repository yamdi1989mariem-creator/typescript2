import React, { Component } from "react";

/**
 * Étape 1 : Définir une interface pour le state
 */
interface CounterState {
  count: number;
}

/**
 * Étape 2 : Le composant n’a pas de props → {}
 * Component<{}, CounterState>
 */
class Counter extends Component<{}, CounterState> {
  /**
   * Étape 3 : Initialiser le state avec le type défini
   */
  state: CounterState = {
    count: 0,
  };

  /**
   * Étape 4 : Méthode pour incrémenter le compteur
   */
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  /**
   * Étape 5 : Méthode render
   */
  render() {
    return (
      <div>
        <p>Count : {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
