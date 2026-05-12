package com.todo;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

/*
 * Test de démarrage du contexte Spring.
 * Vérifie que toute la configuration (DB, JPA, beans) se charge correctement.
 * Ce test nécessite une vraie connexion PostgreSQL pour passer.
 */
@SpringBootTest
class TodoApplicationTests {

    @Test
    void contextLoads() {
        // Si ce test passe, le contexte Spring se charge sans erreur
    }
}
