# ToDoApp — Architecture du projet

Application full-stack de gestion de tâches (Todo) avec un backend Spring Boot et un frontend React.

---

## Stack technique

| Couche | Technologie |
|---|---|
| Frontend | React 18, Vite, Axios |
| Backend | Spring Boot 3.2, Spring Data JPA |
| Base de données | PostgreSQL |
| Build backend | Maven |
| Build frontend | Vite |

---

## Structure du projet

```
toDoApp/
├── backend/                        # API REST Spring Boot
│   ├── pom.xml                     # Dépendances Maven
│   ├── start.ps1                   # Script de démarrage PowerShell
│   └── src/
│       ├── main/
│       │   ├── java/com/todo/
│       │   │   ├── TodoApplication.java       # Point d'entrée Spring Boot
│       │   │   ├── controller/
│       │   │   │   └── TodoController.java    # Endpoints REST
│       │   │   ├── model/
│       │   │   │   └── Todo.java              # Entité JPA (table todos)
│       │   │   ├── repository/
│       │   │   │   └── TodoRepository.java    # Accès base de données
│       │   │   └── service/
│       │   │       └── TodoService.java       # Logique métier
│       │   └── resources/
│       │       └── application.properties     # Configuration Spring Boot
│       └── test/
│           └── java/com/todo/
│               └── TodoApplicationTests.java
├── frontend/                       # Interface React
│   ├── index.html                  # Point d'entrée HTML
│   ├── vite.config.js              # Configuration Vite
│   ├── package.json
│   └── src/
│       ├── main.jsx                # Montage React 18
│       ├── App.jsx                 # Composant racine
│       ├── App.css                 # Styles globaux
│       ├── api/
│       │   └── todoApi.js          # Client HTTP Axios
│       └── components/
│           ├── AddTodo.jsx         # Formulaire d'ajout
│           ├── TodoList.jsx        # Conteneur de liste
│           └── TodoItem.jsx        # Élément individuel
└── .github/
    └── java-upgrade/               # Traces de session d'upgrade Java
        ├── hooks/                  # Scripts de hook Claude Code
        └── 20260505133819/
            ├── plan.md             # Plan d'upgrade généré
            └── logs/               # Journaux d'exécution
```

---

## Architecture en couches

```
┌─────────────────────────────────┐
│         Frontend React           │  localhost:5173
│   App.jsx → components → API    │
└────────────────┬────────────────┘
                 │ HTTP / Axios
                 ▼
┌─────────────────────────────────┐
│      Backend Spring Boot        │  localhost:8081
│       TodoController (REST)     │
│            ↓                    │
│        TodoService              │
│            ↓                    │
│      TodoRepository (JPA)       │
└────────────────┬────────────────┘
                 │ JDBC
                 ▼
┌─────────────────────────────────┐
│          PostgreSQL              │  localhost:5432
│          base: todoapp           │
└─────────────────────────────────┘
```

---

## Backend

### Points d'entrée API

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/api/todos` | Récupérer toutes les tâches |
| GET | `/api/todos/{id}` | Récupérer une tâche par ID |
| POST | `/api/todos` | Créer une nouvelle tâche |
| PUT | `/api/todos/{id}` | Mettre à jour une tâche |
| PATCH | `/api/todos/{id}/toggle` | Basculer l'état complété |
| DELETE | `/api/todos/{id}` | Supprimer une tâche |

### Modèle de données

```sql
CREATE TABLE todos (
  id         BIGSERIAL PRIMARY KEY,
  title      VARCHAR(255) NOT NULL,
  completed  BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP
);
```

### Configuration (`application.properties`)

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/todoapp
spring.datasource.username=postgres
spring.datasource.password=1234
spring.jpa.hibernate.ddl-auto=update
server.port=8081
```

### Rôle de chaque classe Java

- **`TodoApplication.java`** — point d'entrée, démarre le contexte Spring Boot
- **`TodoController.java`** — reçoit les requêtes HTTP, applique CORS pour le frontend (ports 5173/5174)
- **`TodoService.java`** — contient la logique métier (validation, toggle, création)
- **`TodoRepository.java`** — étend `JpaRepository`, fournit les opérations CRUD automatiques
- **`Todo.java`** — entité JPA mappée sur la table `todos`, avec `@PrePersist` pour horodater la création

---

## Frontend

### Composants React

| Composant | Rôle |
|---|---|
| `App.jsx` | Gère l'état global (todos, loading, erreur), orchestre les appels API |
| `AddTodo.jsx` | Formulaire contrôlé pour ajouter une tâche |
| `TodoList.jsx` | Parcourt la liste et affiche les `TodoItem` |
| `TodoItem.jsx` | Affiche une tâche avec toggle, édition inline (double-clic) et suppression |

### Client API (`todoApi.js`)

Toutes les requêtes HTTP passent par un module centralisé Axios avec l'URL de base `http://localhost:8081/api/todos` :

```js
getAllTodos()              // GET  /api/todos
createTodo(title)         // POST /api/todos
toggleTodo(id)            // PATCH /api/todos/{id}/toggle
updateTodo(id, title, completed) // PUT /api/todos/{id}
deleteTodo(id)            // DELETE /api/todos/{id}
```

### Fonctionnalités UI

- Affichage du nombre de tâches en attente / complétées
- Barre de progression animée selon l'avancement
- Édition inline par double-clic sur le titre
- Spinner de chargement
- Gestion des erreurs avec message utilisateur

---

## Démarrage du projet

### Prérequis

- Java 17+
- Maven
- Node.js 18+
- PostgreSQL avec une base `todoapp` créée

### Backend

```powershell
cd backend
mvn spring-boot:run
```

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

L'application est accessible sur [http://localhost:5173](http://localhost:5173).

---

## Dossiers générés (ne pas versionner)

| Dossier | Contenu |
|---|---|
| `backend/target/` | Classes Java compilées par Maven |
| `frontend/node_modules/` | Dépendances npm |

Ces dossiers sont exclus du dépôt Git via `.gitignore`.
