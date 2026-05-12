package com.todo.repository;

import com.todo.model.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/*
 * REPOSITORY (Couche d'accès aux données)
 *
 * Le Repository est l'interface entre notre code Java et la base de données.
 * C'est la SEULE couche qui parle directement à la base de données.
 *
 * On étend JpaRepository<Todo, Long> où:
 *   - Todo  = le type de l'entité qu'on gère
 *   - Long  = le type de la clé primaire (id)
 *
 * Spring Data JPA génère automatiquement l'IMPLÉMENTATION complète de cette interface.
 * On n'écrit AUCUN SQL pour les opérations de base, tout est fourni:
 *
 *   findAll()           → SELECT * FROM todos
 *   findById(id)        → SELECT * FROM todos WHERE id = ?
 *   save(todo)          → INSERT INTO todos ... (si nouveau) ou UPDATE (si existant)
 *   delete(todo)        → DELETE FROM todos WHERE id = ?
 *   deleteById(id)      → DELETE FROM todos WHERE id = ?
 *   count()             → SELECT COUNT(*) FROM todos
 *   existsById(id)      → SELECT EXISTS(SELECT 1 FROM todos WHERE id = ?)
 *
 * Pour des requêtes personnalisées, on peut ajouter des méthodes:
 *   List<Todo> findByCompleted(boolean completed);
 *   → Spring génère: SELECT * FROM todos WHERE completed = ?
 *
 *   List<Todo> findByTitleContaining(String keyword);
 *   → Spring génère: SELECT * FROM todos WHERE title LIKE '%keyword%'
 */
@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {
    // Aucune méthode à écrire pour le CRUD de base!
    // Spring Data JPA s'en charge automatiquement.
}
