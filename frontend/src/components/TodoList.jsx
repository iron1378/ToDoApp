import TodoItem from './TodoItem'

/*
 * COMPOSANT TodoList
 *
 * Responsabilité: afficher la liste complète des tâches.
 * C'est un composant "passthrough": il reçoit les données et les handlers
 * du parent (App) et les transmet aux enfants (TodoItem).
 *
 * Ce pattern s'appelle "prop drilling" — on "fore" les props vers le bas.
 * Pour de petites apps c'est parfait. Pour de grandes apps, on utiliserait
 * Context API ou Zustand/Redux pour éviter le drilling excessif.
 *
 * Props reçues:
 *   - todos   : Todo[]  — le tableau de toutes les tâches
 *   - onToggle: (id) => void
 *   - onDelete: (id) => void
 *   - onUpdate: (id, title, completed) => void
 */
function TodoList({ todos, onToggle, onDelete, onUpdate }) {

  /* Affiche un message si la liste est vide */
  if (todos.length === 0) {
    return (
      <p className="empty-message">
        Aucune tâche pour le moment. Ajoutez-en une !
      </p>
    )
  }

  return (
    <ul className="todo-list">
      {/*
        .map(): méthode JavaScript qui transforme un tableau en un autre tableau.
        Ici, on transforme chaque objet Todo en un composant TodoItem JSX.

        React requiert une prop "key" unique sur chaque élément d'une liste.
        Pourquoi? React utilise ces keys pour optimiser les re-renders:
        si on supprime le todo 2, React sait exactement quel élément DOM retirer
        sans devoir re-rendre toute la liste.

        Toujours utiliser un ID stable (de la DB) — jamais l'index du tableau!
        (l'index change quand on supprime un élément → bugs subtils)
      */}
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  )
}

export default TodoList
