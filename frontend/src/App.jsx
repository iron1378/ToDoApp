import { useState, useEffect } from 'react'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'
import { getAllTodos, createTodo, toggleTodo, deleteTodo, updateTodo } from './api/todoApi'

/*
 * COMPOSANT RACINE - App
 *
 * C'est le composant principal qui orchestre toute l'application.
 * Il contient l'état global (liste des todos) et toute la logique
 * de communication avec l'API.
 *
 * FLUX DE DONNÉES (unidirectionnel en React):
 *
 *         ┌─── App (état: todos[]) ───────────────────────┐
 *         │                                                │
 *         │  state: todos ──────────►  TodoList           │
 *         │                               └──► TodoItem   │
 *         │                                                │
 *         │  handlers ◄────────────  AddTodo              │
 *         │  (onAdd, onToggle,   ◄────  TodoItem          │
 *         │   onDelete, onUpdate)                          │
 *         └────────────────────────────────────────────────┘
 *
 * Les données descendent (state → props).
 * Les événements remontent (props callbacks → setState).
 */
function App() {

  /*
   * ÉTAT PRINCIPAL DE L'APPLICATION
   *
   * useState<Todo[]>([]) : state = liste vide au début
   * React re-rend l'interface chaque fois que setTodos() est appelé.
   */
  const [todos, setTodos] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  /*
   * useEffect: hook pour les "effets de bord" (side effects).
   * Un effet de bord = toute action qui sort du rendu pur:
   *   - Requêtes HTTP/fetch
   *   - Timers
   *   - Abonnements à des événements
   *   - Manipulation directe du DOM
   *
   * useEffect(fn, deps):
   *   - deps = [] (tableau vide): s'exécute UNE SEULE FOIS après le premier rendu
   *     Équivalent de componentDidMount dans les class components.
   *   - deps = [var1, var2]: s'exécute quand var1 ou var2 change
   *   - pas de deps: s'exécute après CHAQUE rendu (attention aux boucles infinies!)
   *
   * Ici, on charge les todos une seule fois au montage du composant.
   */
  useEffect(() => {
    fetchTodos()
  }, []) // [] = pas de dépendances = une seule fois

  /* Charge toutes les tâches depuis l'API */
  const fetchTodos = async () => {
    try {
      setLoading(true)
      const data = await getAllTodos()  // await = attend la réponse HTTP
      setTodos(data)
      setError(null)
    } catch (err) {
      setError('Impossible de charger les tâches. Le serveur est-il démarré ?')
      console.error('Erreur fetchTodos:', err)
    } finally {
      setLoading(false)  // toujours exécuté (succès ou erreur)
    }
  }

  /* Crée une nouvelle tâche */
  const handleAdd = async (title) => {
    try {
      const newTodo = await createTodo(title)
      /*
       * Pattern "mise à jour fonctionnelle" de useState:
       * setTodos(prev => [...])
       *
       * prev = l'état actuel garanti (évite les problèmes de closure stale).
       * On crée un NOUVEAU tableau (jamais muter l'état directement!).
       * [newTodo, ...prev] = le nouveau todo en tête de liste.
       */
      setTodos(prev => [newTodo, ...prev])
    } catch (err) {
      setError('Erreur lors de la création de la tâche.')
    }
  }

  /* Bascule l'état completed d'une tâche */
  const handleToggle = async (id) => {
    try {
      const updated = await toggleTodo(id)
      /*
       * .map(): parcourt chaque todo.
       * Si l'ID correspond, remplace par la version mise à jour.
       * Sinon, garde le todo inchangé.
       * → nouveau tableau avec UN élément modifié, le reste identique.
       */
      setTodos(prev => prev.map(t => t.id === id ? updated : t))
    } catch (err) {
      setError('Erreur lors de la mise à jour.')
    }
  }

  /* Supprime une tâche */
  const handleDelete = async (id) => {
    try {
      await deleteTodo(id)
      /*
       * .filter(): garde uniquement les todos dont l'ID ≠ id supprimé.
       * Retourne un nouveau tableau sans l'élément supprimé.
       */
      setTodos(prev => prev.filter(t => t.id !== id))
    } catch (err) {
      setError('Erreur lors de la suppression.')
    }
  }

  /* Met à jour le titre d'une tâche */
  const handleUpdate = async (id, title, completed) => {
    try {
      const updated = await updateTodo(id, title, completed)
      setTodos(prev => prev.map(t => t.id === id ? updated : t))
    } catch (err) {
      setError('Erreur lors de la modification.')
    }
  }

  /* Statistiques calculées à partir de l'état (pas de useState supplémentaire) */
  const completedCount = todos.filter(t => t.completed).length
  const totalCount = todos.length
  const pendingCount = totalCount - completedCount

  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo App</h1>
        <div className="stats">
          <span className="stat">{pendingCount} à faire</span>
          <span className="stat-separator">·</span>
          <span className="stat">{completedCount} terminées</span>
        </div>
      </header>

      <main className="app-main">
        {/* Formulaire d'ajout */}
        <AddTodo onAdd={handleAdd} />

        {/* Message d'erreur (rendu conditionnel) */}
        {error && (
          <div className="error-message">
            <span>{error}</span>
            {/* onClick inline pour fermer l'erreur */}
            <button onClick={() => setError(null)}>✕</button>
          </div>
        )}

        {/* Indicateur de chargement ou liste */}
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Chargement des tâches...</p>
          </div>
        ) : (
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        )}
      </main>

      {/* Pied de page avec progression */}
      {!loading && totalCount > 0 && (
        <footer className="app-footer">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            ></div>
          </div>
          <p className="progress-text">
            {Math.round((completedCount / totalCount) * 100)}% complété
          </p>
        </footer>
      )}
    </div>
  )
}

export default App
