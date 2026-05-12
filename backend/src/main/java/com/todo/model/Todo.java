package com.todo.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/*
 * MODÈLE / ENTITÉ JPA
 *
 * Cette classe représente à la fois:
 *   - Un objet Java (Todo) utilisé dans le code
 *   - Une table PostgreSQL (todos) avec ses colonnes
 *
 * JPA/Hibernate lit ces annotations et génère automatiquement le SQL:
 *   CREATE TABLE todos (
 *     id         BIGSERIAL PRIMARY KEY,
 *     title      VARCHAR(255) NOT NULL,
 *     completed  BOOLEAN DEFAULT FALSE,
 *     created_at TIMESTAMP
 *   );
 */
@Entity                    // Indique que cette classe est une entité JPA (= une table en DB)
@Table(name = "todos")     // Nom de la table en base de données (sinon, serait "todo" par défaut)
public class Todo {

    /*
     * Clé primaire auto-incrémentée.
     * IDENTITY = délègue la génération de l'ID à la base de données (SERIAL en PostgreSQL)
     * Chaque nouveau Todo reçoit un ID unique: 1, 2, 3, ...
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /*
     * @Column(nullable = false) → correspond à NOT NULL en SQL
     * Le titre est obligatoire: impossible d'insérer un Todo sans titre.
     */
    @Column(nullable = false)
    private String title;

    /*
     * Champ boolean avec valeur par défaut.
     * En Java: boolean (primitif) = jamais null, vaut false par défaut.
     * En base: colonne BOOLEAN qui vaut FALSE à la création.
     */
    private boolean completed = false;

    /*
     * @Column(name = "created_at"): mappe le champ Java "createdAt" (camelCase)
     * vers la colonne SQL "created_at" (snake_case) — convention SQL standard.
     *
     * LocalDateTime: type Java qui représente une date+heure sans fuseau horaire.
     */
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    /*
     * @PrePersist: méthode de callback JPA.
     * Spring/Hibernate l'appelle AUTOMATIQUEMENT juste avant chaque INSERT en base.
     * Ainsi, createdAt est toujours rempli, même si on oublie de le définir.
     */
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    /*
     * Constructeur sans arguments OBLIGATOIRE pour JPA.
     * Hibernate a besoin de pouvoir créer des instances vides pour les remplir
     * avec les données lues en base (réflexion Java).
     */
    public Todo() {}

    /* Constructeur pratique pour créer un Todo avec juste un titre */
    public Todo(String title) {
        this.title = title;
    }

    // ===== GETTERS & SETTERS =====
    // Nécessaires pour que Jackson (JSON) et Hibernate puissent lire/écrire les champs

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
