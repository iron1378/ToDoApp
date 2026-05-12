import { useState } from 'react'

/*
 * COMPOSANT TodoItem
 *
 * Responsabilité: afficher UNE tâche avec ses actions (toggle, édition, suppression).
 *
 * Props reçues:
 *   - todo    : objet { id, title, completed, createdAt }
 *   - onToggle: (id) => void — appelé quand on coche/décoche
 *   - onDelete: (id) => void — appelé quand on supprime
 *   - onUpdate: (id, title, completed) => void — appelé quand on modifie le titre
 *
 * Ce composant a son propre état LOCAL pour le mode édition.
 * C'est normal: l'état "est en train d'éditer" est purement UI,
 * pas besoin de le partager avec les autres composants.
 */
function TodoItem({ todo, onToggle, onDelete, onUpdate }) {

  /* État local: est-on en mode édition? */
  const [isEditing, setIsEditing] = useState(false)
  /* État local: valeur temporaire du champ d'édition */
  const [editTitle, setEditTitle] = useState(todo.title)

  /* Valide et sauvegarde la modification */
  const handleUpdate = () => {
    if (!editTitle.trim()) return
    onUpdate(todo.id, editTitle.trim(), todo.completed)
    setIsEditing(false)
  }

  /* Gestion des touches clavier en mode édition */
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleUpdate()           /* Entrée = valider */
    if (e.key === 'Escape') {                       /* Échap = annuler */
      setEditTitle(todo.title)                       /* restaure le titre original */
      setIsEditing(false)
    }
  }

  /* Formate la date de création */
  const formatDate = (dateString) => {
    if (!dateString) return ''
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    })
  }

  return (
    /*
     * className conditionnelle: si completed est true, on ajoute la classe CSS "completed"
     * qui applique un style barré et atténué.
     * Template literal: `todo-item ${condition ? 'classe-si-vrai' : ''}`
     */
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>

      {/* Checkbox pour cocher/décocher la tâche */}
      <input
        type="checkbox"
        checked={todo.completed}     /* état contrôlé par React */
        onChange={() => onToggle(todo.id)}  /* appelle le handler parent */
        className="todo-checkbox"
      />

      {/*
        Rendu conditionnel: si isEditing, affiche un input; sinon affiche le texte.
        En JSX: {condition ? <ElementA /> : <ElementB />}
      */}
      {isEditing ? (
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleUpdate}   /* valide quand on clique ailleurs */
          className="todo-edit-input"
          autoFocus               /* focus automatique quand on entre en édition */
        />
      ) : (
        <div className="todo-content">
          <span
            className="todo-title"
            onDoubleClick={() => !todo.completed && setIsEditing(true)}
            title={todo.completed ? '' : 'Double-cliquez pour modifier'}
          >
            {todo.title}
          </span>
          {todo.createdAt && (
            <span className="todo-date">{formatDate(todo.createdAt)}</span>
          )}
        </div>
      )}

      {/* Bouton supprimer */}
      <button
        onClick={() => onDelete(todo.id)}
        className="btn btn-delete"
        title="Supprimer cette tâche"
      >
        ✕
      </button>
    </li>
  )
}

export default TodoItem
