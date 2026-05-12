package com.todo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/*
 * @SpringBootApplication est une annotation composite qui combine 3 annotations:
 *
 *   1. @Configuration      → cette classe peut définir des beans Spring (objets gérés par Spring)
 *   2. @EnableAutoConfiguration → Spring Boot configure automatiquement tout ce dont il a besoin
 *                                 (détecte les dépendances dans pom.xml et les configure)
 *   3. @ComponentScan       → Spring scanne ce package et ses sous-packages pour trouver
 *                             les classes annotées (@Service, @Repository, @Controller, etc.)
 *
 * C'est le point d'entrée de toute l'application Spring Boot.
 */
@SpringBootApplication
public class TodoApplication {

    public static void main(String[] args) {
        /*
         * SpringApplication.run() :
         * 1. Crée le contexte Spring (le "conteneur" qui gère tous les beans)
         * 2. Démarre le serveur HTTP Tomcat intégré (port 8080 par défaut)
         * 3. Configure automatiquement JPA, la source de données, etc.
         * 4. Scanne et instancie tous les composants (@Service, @Repository, @Controller)
         */
        SpringApplication.run(TodoApplication.class, args);
    }
}
