import React from "react";

/**
 * Étape 1 : Définir une interface pour les props
 * Ici, le composant reçoit une prop "name" de type string
 */
interface GreetingProps {
  name: string;
}

/**
 * Étape 2 : Utiliser React.FC avec les props typées
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name} !</div>;
};

export default Greeting;
