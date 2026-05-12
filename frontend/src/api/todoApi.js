import axios from 'axios'

/*
 * COUCHE API (Communication avec le backend Spring Boot)
 *
 * Ce fichier centralise TOUS les appels HTTP vers l'API.
 * Avantages:
 *   - Si l'URL de l'API change, on ne modifie qu'ici
 *   - Les composants React ne savent pas comment les données arrivent
 *   - Facile à mocker pour les tests
 *
 * Axios: bibliothèque HTTP plus puissante que fetch() natif.
 *   - Convertit automatiquement le JSON (parse la réponse, sérialise le body)
 *   - Meilleure gestion des erreurs
 *   - Support des intercepteurs (ex: ajouter un token d'auth à chaque requête)
 *
 * Chaque fonction:
 *   - Est ASYNCHRONE (retourne une Promise)
 *   - Extrait .data de la réponse Axios (qui contient: data, status, headers, etc.)
 *   - Peut être appelée avec await dans les composants React
 */

const API_BASE_URL = 'http://localhost:8081/api/todos'

/* GET /api/todos → retourne Promise<Todo[]> */
export const getAllTodos = () =>
  axios.get(API_BASE_URL).then(res => res.data)

/*
 * POST /api/todos → retourne Promise<Todo>
 * On envoie { title } comme corps JSON.
 * Spring Boot crée l'objet Todo et retourne le todo créé (avec son ID).
 */
export const createTodo = (title) =>
  axios.post(API_BASE_URL, { title }).then(res => res.data)

/*
 * PATCH /api/todos/{id}/toggle → retourne Promise<Todo>
 * Template literal: `${API_BASE_URL}/${id}/toggle`
 * Ex: http://localhost:8080/api/todos/42/toggle
 */
export const toggleTodo = (id) =>
  axios.patch(`${API_BASE_URL}/${id}/toggle`).then(res => res.data)

/*
 * PUT /api/todos/{id} → retourne Promise<Todo>
 * On envoie le titre modifié et l'état completed actuel.
 */
export const updateTodo = (id, title, completed) =>
  axios.put(`${API_BASE_URL}/${id}`, { title, completed }).then(res => res.data)

/*
 * DELETE /api/todos/{id} → retourne Promise<void>
 * Le backend retourne 204 No Content, donc pas de .data à extraire.
 */
export const deleteTodo = (id) =>
  axios.delete(`${API_BASE_URL}/${id}`)
