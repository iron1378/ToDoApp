import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './App.css'

/*
 * Point d'entrée de l'application React.
 *
 * ReactDOM.createRoot(element):
 *   Crée la "racine" React connectée au <div id="root"> du HTML.
 *   API React 18 (moderne) — remplace l'ancienne API ReactDOM.render().
 *   La nouvelle API active les fonctionnalités "Concurrent Mode" de React 18
 *   (rendu asynchrone, transitions, Suspense amélioré).
 *
 * .render(<App />):
 *   Démarre le rendu de l'arbre de composants React.
 *   React prend le contrôle du <div id="root"> et gère tout le DOM à l'intérieur.
 *
 * <React.StrictMode>:
 *   Wrapper de développement uniquement (n'affecte pas la production).
 *   Il:
 *     - Détecte les usages dépréciés de l'API React
 *     - Identifie les effets de bord inattendus (rend les composants 2x en dev)
 *     - Avertit des anti-patterns
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
