import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/*
 * Configuration de Vite (outil de build moderne pour le frontend).
 *
 * Vite remplace Create React App (CRA) — il est beaucoup plus rapide car:
 *   - En développement: il sert les modules ES natifs (pas de bundle)
 *   - En production: il utilise Rollup pour créer un bundle optimisé
 *
 * @vitejs/plugin-react: active le support JSX et le Fast Refresh
 *   (rechargement instantané du composant modifié sans perdre l'état)
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173  // Port du serveur de développement (par défaut Vite)
  }
})
