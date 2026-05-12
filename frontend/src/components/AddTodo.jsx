import { useState } from 'react'

/*
 * COMPOSANT AddTodo
 *
 * Responsabilité: afficher un formulaire pour ajouter une nouvelle tâche.
 *
 * Props reçues:
 *   - onAdd: fonction (title) => void
 *     Appelée quand l'utilisateur soumet le formulaire.
 *     Le composant parent (App) gère l'appel API et la mise à jour de l'état.
 *
 * Ce composant est dit "contrôlé" (Controlled Component):
 *   L'état du champ <input> est géré par React (via useState),
 *   pas par le DOM. React est la "source de vérité" pour la valeur du champ.
 */
function AddTodo({ onAdd }) {

  /*
   * useState(valeur_initiale) → [état_actuel, fonction_pour_modifier]
   *
   * title   = la valeur actuelle du champ input (commence vide)
   * setTitle = fonction pour changer title (déclenche un re-render)
   *
   * À chaque frappe au clavier: setTitle(nouvelle_valeur) → React re-rend
   * le composant avec la nouvelle valeur → l'input affiche la valeur à jour.
   * C'est le "data binding" unidirectionnel de React.
   */
  const [title, setTitle] = useState('')

  const handleSubmit = (e) => {
    /*
     * e.preventDefault(): empêche le comportement par défaut du formulaire HTML
     * (qui serait de recharger la page et d'envoyer une requête GET/POST au serveur).
     * Avec React, on gère la soumission en JavaScript.
     */
    e.preventDefault()

    /* Validation: trim() enlève les espaces avant/après.
     * On refuse les titres vides ou qui ne contiennent que des espaces. */
    if (!title.trim()) return

    /* Passe le titre au composant parent via la prop onAdd */
    onAdd(title.trim())

    /* Réinitialise le champ après l'ajout */
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className="add-todo-form">
      <input
        type="text"
        value={title}                        /* valeur contrôlée par React */
        onChange={(e) => setTitle(e.target.value)}  /* met à jour l'état à chaque frappe */
        placeholder="Ajouter une nouvelle tâche..."
        className="todo-input"
      />
      <button type="submit" className="btn btn-add">
        + Ajouter
      </button>
    </form>
  )
}

export default AddTodo
