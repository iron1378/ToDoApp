package com.todo.service;

import com.todo.model.Todo;
import com.todo.repository.TodoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/*
 * SERVICE (Couche logique métier)
 *
 * Le Service contient la LOGIQUE MÉTIER de l'application.
 * Il fait l'intermédiaire entre le Controller (HTTP) et le Repository (DB).
 *
 * Architecture en couches:
 *
 *   [HTTP Request]
 *        ↓
 *   [Controller]  → reçoit la requête HTTP, valide les paramètres
 *        ↓
 *   [Service]     → applique les règles métier (ex: vérifier que le todo existe)
 *        ↓
 *   [Repository]  → exécute la requête SQL
 *        ↓
 *   [PostgreSQL]  → retourne les données
 *
 * Pourquoi séparer Service et Controller?
 *   - Si on change l'API REST en gRPC ou CLI demain, on garde la même logique métier
 *   - Plus facile à tester unitairement (on peut mocker le Repository)
 *   - Réutilisabilité: plusieurs controllers peuvent utiliser le même service
 *
 * @Service: indique à Spring de créer une instance unique (singleton) de cette classe
 * et de l'injecter partout où elle est demandée.
 */
@Service
public class TodoService {

    /*
     * INJECTION DE DÉPENDANCE par constructeur.
     *
     * Spring voit que TodoService a besoin d'un TodoRepository.
     * Il crée automatiquement une instance de TodoRepository et la passe
     * au constructeur quand il crée TodoService.
     *
     * C'est le principe d'Inversion of Control (IoC): on ne crée pas
     * les dépendances nous-mêmes (new TodoRepository()), Spring le fait.
     *
     * final = le repository ne peut pas être réassigné après construction
     * (bonne pratique: garantit l'immutabilité de la dépendance)
     */
    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    /* Récupérer TOUTES les tâches → SELECT * FROM todos */
    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    /*
     * Récupérer une tâche par ID → SELECT * FROM todos WHERE id = ?
     *
     * findById() retourne un Optional<Todo> (peut être vide si l'ID n'existe pas).
     * orElseThrow() : si l'Optional est vide, lance une RuntimeException.
     * Spring Boot convertira cette exception en réponse HTTP 500.
     * (On pourrait créer une exception personnalisée pour retourner 404.)
     */
    public Todo getTodoById(Long id) {
        return todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo non trouvé avec l'id: " + id));
    }

    /*
     * Créer une nouvelle tâche → INSERT INTO todos (title, completed, created_at) VALUES (?, ?, ?)
     *
     * save() détecte si c'est un nouvel objet (id = null) → INSERT
     * ou un objet existant (id != null) → UPDATE
     * Retourne l'entité sauvegardée avec l'ID généré par la base.
     */
    public Todo createTodo(Todo todo) {
        return todoRepository.save(todo);
    }

    /*
     * Mettre à jour une tâche → UPDATE todos SET title=?, completed=? WHERE id=?
     *
     * Pattern: charger l'entité existante, modifier ses champs, re-sauvegarder.
     * Hibernate trackera les changements et générera le bon UPDATE.
     */
    public Todo updateTodo(Long id, Todo todoDetails) {
        Todo todo = getTodoById(id);          // charge depuis la DB (lance exception si inexistant)
        todo.setTitle(todoDetails.getTitle());
        todo.setCompleted(todoDetails.isCompleted());
        return todoRepository.save(todo);     // UPDATE avec les nouvelles valeurs
    }

    /*
     * Basculer l'état completed (true → false, false → true)
     * C'est une logique MÉTIER: on n'expose pas setCompleted directement,
     * on fournit une action "toggle" plus sémantique.
     */
    public Todo toggleTodo(Long id) {
        Todo todo = getTodoById(id);
        todo.setCompleted(!todo.isCompleted()); // inverse le boolean
        return todoRepository.save(todo);
    }

    /*
     * Supprimer une tâche → DELETE FROM todos WHERE id = ?
     *
     * On charge d'abord le todo pour vérifier qu'il existe.
     * delete(todo) génère: DELETE FROM todos WHERE id = ?
     */
    public void deleteTodo(Long id) {
        Todo todo = getTodoById(id);
        todoRepository.delete(todo);
    }
}
