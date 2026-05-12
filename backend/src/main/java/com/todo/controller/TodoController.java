package com.todo.controller;

import com.todo.model.Todo;
import com.todo.service.TodoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/*
 * CONTROLLER (Couche HTTP / API REST)
 *
 * Le Controller expose des endpoints HTTP que le frontend React peut appeler.
 * Il reçoit les requêtes HTTP, délègue au Service, et retourne les réponses JSON.
 *
 * @RestController = @Controller + @ResponseBody
 *   - @Controller      : cette classe gère des requêtes HTTP
 *   - @ResponseBody    : les objets Java retournés sont convertis en JSON automatiquement
 *                        (par Jackson, inclus dans spring-boot-starter-web)
 *
 * @RequestMapping("/api/todos"): préfixe commun pour tous les endpoints.
 *   Tous les endpoints de cette classe commencent par /api/todos.
 *
 * @CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"}):
 *   CORS (Cross-Origin Resource Sharing) — politique de sécurité des navigateurs.
 *   Par défaut, un navigateur bloque les requêtes vers un domaine différent.
 *   Notre React tourne sur localhost:5173 et appelle localhost:8080 → domaines différents!
 *   Cette annotation autorise ces requêtes cross-origin pour notre frontend.
 *
 * TABLE DE ROUTAGE DE L'API:
 *   GET    /api/todos         → liste toutes les tâches
 *   GET    /api/todos/{id}    → récupère une tâche par ID
 *   POST   /api/todos         → crée une nouvelle tâche
 *   PUT    /api/todos/{id}    → met à jour une tâche (remplacement complet)
 *   PATCH  /api/todos/{id}/toggle → bascule completed (modification partielle)
 *   DELETE /api/todos/{id}    → supprime une tâche
 */
@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
public class TodoController {

    /*
     * Spring injecte automatiquement le TodoService via le constructeur.
     * (même principe qu'avec le Repository dans le Service)
     */
    private final TodoService todoService;

    public TodoController(TodoService todoService) {
        this.todoService = todoService;
    }

    /*
     * GET /api/todos
     *
     * ResponseEntity<List<Todo>>: wrapper HTTP qui contient:
     *   - Le corps de la réponse (la liste de todos, convertie en JSON)
     *   - Le code HTTP (200 OK dans ce cas)
     *   - Les en-têtes HTTP
     *
     * Exemple de réponse JSON:
     * [
     *   { "id": 1, "title": "Faire les courses", "completed": false, "createdAt": "..." },
     *   { "id": 2, "title": "Apprendre Spring Boot", "completed": true, "createdAt": "..." }
     * ]
     */
    @GetMapping
    public ResponseEntity<List<Todo>> getAllTodos() {
        return ResponseEntity.ok(todoService.getAllTodos());
        // ResponseEntity.ok() = status 200 OK + corps de la réponse
    }

    /*
     * GET /api/todos/{id}
     *
     * @PathVariable Long id: extrait {id} de l'URL.
     * Ex: GET /api/todos/42 → id = 42
     */
    @GetMapping("/{id}")
    public ResponseEntity<Todo> getTodoById(@PathVariable Long id) {
        return ResponseEntity.ok(todoService.getTodoById(id));
    }

    /*
     * POST /api/todos
     *
     * @RequestBody Todo todo: Spring lit le corps JSON de la requête
     * et le convertit automatiquement en objet Todo.
     *
     * Corps JSON envoyé par le frontend:
     * { "title": "Nouvelle tâche" }
     *
     * On retourne 201 CREATED (convention REST pour une création réussie)
     * avec le todo créé (qui a maintenant son ID généré par la DB).
     */
    @PostMapping
    public ResponseEntity<Todo> createTodo(@RequestBody Todo todo) {
        Todo created = todoService.createTodo(todo);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
        // 201 Created = indique au client que la ressource a été créée
    }

    /*
     * PUT /api/todos/{id}
     *
     * PUT = remplacement COMPLET de la ressource (envoyer tous les champs).
     * On retourne 200 OK avec le todo modifié.
     *
     * Corps JSON:
     * { "title": "Titre modifié", "completed": false }
     */
    @PutMapping("/{id}")
    public ResponseEntity<Todo> updateTodo(@PathVariable Long id, @RequestBody Todo todo) {
        return ResponseEntity.ok(todoService.updateTodo(id, todo));
    }

    /*
     * PATCH /api/todos/{id}/toggle
     *
     * PATCH = modification PARTIELLE (on ne modifie qu'un champ).
     * Ici, on bascule uniquement le champ "completed".
     * Pas de @RequestBody: on n'a besoin d'aucune donnée du client.
     */
    @PatchMapping("/{id}/toggle")
    public ResponseEntity<Todo> toggleTodo(@PathVariable Long id) {
        return ResponseEntity.ok(todoService.toggleTodo(id));
    }

    /*
     * DELETE /api/todos/{id}
     *
     * On retourne 204 No Content = succès mais sans corps de réponse.
     * (Convention REST: DELETE ne retourne pas de données)
     * ResponseEntity<Void>: le type générique Void indique "pas de corps"
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable Long id) {
        todoService.deleteTodo(id);
        return ResponseEntity.noContent().build(); // 204 No Content
    }
}
