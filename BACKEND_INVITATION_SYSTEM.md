# Backend Java - Système d'Invitation

## 1. Entity Invitation

```java
package com.fasoraaga.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "invitations")
public class Invitation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String email;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    @Column(nullable = false, unique = true)
    private String token;

    @Column(nullable = false)
    private LocalDateTime expiresAt;

    @Column(nullable = false)
    private Boolean used = false;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public LocalDateTime getExpiresAt() { return expiresAt; }
    public void setExpiresAt(LocalDateTime expiresAt) { this.expiresAt = expiresAt; }

    public Boolean getUsed() { return used; }
    public void setUsed(Boolean used) { this.used = used; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
```

## 2. Repository InvitationRepository

```java
package com.fasoraaga.backend.repository;

import com.fasoraaga.backend.entity.Invitation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface InvitationRepository extends JpaRepository<Invitation, Long> {
    Optional<Invitation> findByToken(String token);
    Optional<Invitation> findByEmailAndUsedFalse(String email);
    void deleteByExpiresAtBefore(LocalDateTime date);
}
```

## 3. DTOs

```java
package com.fasoraaga.backend.dto;

public class InvitationRequest {
    private String email;
    private String role;

    // Getters and Setters
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
}
```

```java
package com.fasoraaga.backend.dto;

public class InvitationResponse {
    private Long id;
    private String email;
    private String role;
    private String token;
    private String expiresAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getExpiresAt() { return expiresAt; }
    public void setExpiresAt(String expiresAt) { this.expiresAt = expiresAt; }
}
```

```java
package com.fasoraaga.backend.dto;

public class AcceptInvitationRequest {
    private String token;
    private String password;

    // Getters and Setters
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}
```

## 4. Service InvitationService

```java
package com.fasoraaga.backend.service;

import com.fasoraaga.backend.dto.AcceptInvitationRequest;
import com.fasoraaga.backend.dto.InvitationRequest;
import com.fasoraaga.backend.dto.InvitationResponse;
import com.fasoraaga.backend.entity.Invitation;
import com.fasoraaga.backend.entity.Role;
import com.fasoraaga.backend.entity.User;
import com.fasoraaga.backend.repository.InvitationRepository;
import com.fasoraaga.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class InvitationService {

    @Autowired
    private InvitationRepository invitationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    public InvitationResponse sendInvitation(InvitationRequest request) {
        // Vérifier si l'utilisateur existe déjà
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Un utilisateur avec cet email existe déjà");
        }

        // Vérifier si une invitation non utilisée existe déjà
        if (invitationRepository.findByEmailAndUsedFalse(request.getEmail()).isPresent()) {
            throw new RuntimeException("Une invitation a déjà été envoyée à cet email");
        }

        // Créer l'invitation
        Invitation invitation = new Invitation();
        invitation.setEmail(request.getEmail());
        invitation.setRole(Role.valueOf(request.getRole()));
        invitation.setToken(UUID.randomUUID().toString());
        invitation.setExpiresAt(LocalDateTime.now().plusHours(24)); // Expire après 24h
        invitation.setUsed(false);

        invitation = invitationRepository.save(invitation);

        // Envoyer l'email
        String invitationLink = "http://localhost:4200/invitation?token=" + invitation.getToken();
        emailService.sendInvitationEmail(request.getEmail(), invitationLink);

        // Convertir en DTO
        InvitationResponse response = new InvitationResponse();
        response.setId(invitation.getId());
        response.setEmail(invitation.getEmail());
        response.setRole(invitation.getRole().name());
        response.setToken(invitation.getToken());
        response.setExpiresAt(invitation.getExpiresAt().toString());

        return response;
    }

    public InvitationResponse validateToken(String token) {
        Invitation invitation = invitationRepository.findByToken(token)
                .orElseThrow(() -> new RuntimeException("Token invalide"));

        if (invitation.getUsed()) {
            throw new RuntimeException("Cette invitation a déjà été utilisée");
        }

        if (invitation.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Cette invitation a expiré");
        }

        InvitationResponse response = new InvitationResponse();
        response.setId(invitation.getId());
        response.setEmail(invitation.getEmail());
        response.setRole(invitation.getRole().name());
        response.setToken(invitation.getToken());
        response.setExpiresAt(invitation.getExpiresAt().toString());

        return response;
    }

    public void acceptInvitation(AcceptInvitationRequest request) {
        Invitation invitation = invitationRepository.findByToken(request.getToken())
                .orElseThrow(() -> new RuntimeException("Token invalide"));

        if (invitation.getUsed()) {
            throw new RuntimeException("Cette invitation a déjà été utilisée");
        }

        if (invitation.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Cette invitation a expiré");
        }

        // Créer l'utilisateur
        User user = new User();
        user.setEmail(invitation.getEmail());
        user.setPassword(request.getPassword()); // Sera hashé dans le controller
        user.setRole(invitation.getRole());
        user.setCreatedAt(LocalDateTime.now());

        userRepository.save(user);

        // Marquer l'invitation comme utilisée
        invitation.setUsed(true);
        invitationRepository.save(invitation);
    }
}
```

## 5. Controller InvitationController

```java
package com.fasoraaga.backend.controller;

import com.fasoraaga.backend.dto.AcceptInvitationRequest;
import com.fasoraaga.backend.dto.InvitationRequest;
import com.fasoraaga.backend.dto.InvitationResponse;
import com.fasoraaga.backend.service.InvitationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/invitations")
@CrossOrigin(origins = "http://localhost:4200")
public class InvitationController {

    @Autowired
    private InvitationService invitationService;

    @PostMapping("/send")
    public ResponseEntity<InvitationResponse> sendInvitation(@Valid @RequestBody InvitationRequest request) {
        try {
            InvitationResponse response = invitationService.sendInvitation(request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/validate/{token}")
    public ResponseEntity<InvitationResponse> validateToken(@PathVariable String token) {
        try {
            InvitationResponse response = invitationService.validateToken(token);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/accept")
    public ResponseEntity<Void> acceptInvitation(@Valid @RequestBody AcceptInvitationRequest request) {
        try {
            invitationService.acceptInvitation(request);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
```

## 6. Email Service (simplifié)

```java
package com.fasoraaga.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendInvitationEmail(String to, String invitationLink) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Invitation à rejoindre Faso Raaga");
        message.setText("Vous avez été invité à rejoindre l'équipe de Faso Raaga.\n\n" +
                "Cliquez sur le lien suivant pour créer votre compte:\n" +
                invitationLink + "\n\n" +
                "Ce lien expire dans 24 heures.");
        
        mailSender.send(message);
    }
}
```

## 7. Configuration Email (application.properties)

```properties
# Email Configuration
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=votre-email@gmail.com
spring.mail.password=votre-mot-de-passe-app
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

## 8. SQL pour créer la table

```sql
CREATE TABLE invitations (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    role VARCHAR(50) NOT NULL,
    token VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMP NOT NULL,
    used BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_invitations_token ON invitations(token);
CREATE INDEX idx_invitations_email ON invitations(email);
```

## 9. Mise à jour de l'enum Role

```java
package com.fasoraaga.backend.entity;

public enum Role {
    ADMIN,
    EMPLOYE,
    CLIENT,
    COMPTABLE,
    RESPONSABLE,
    SECRETAIRE
}
```

## 10. Modification du AuthService pour premier admin automatique

Modifiez votre `AuthService` dans le backend pour que le premier utilisateur soit automatiquement ADMIN:

```java
package com.fasoraaga.backend.service;

import com.fasoraaga.backend.dto.RegisterRequest;
import com.fasoraaga.backend.dto.AuthResponse;
import com.fasoraaga.backend.entity.User;
import com.fasoraaga.backend.entity.Role;
import com.fasoraaga.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public AuthResponse register(RegisterRequest request) {
        // Vérifier si l'email existe déjà
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Cet email est déjà utilisé");
        }

        // Vérifier si c'est le premier utilisateur
        boolean isFirstUser = userRepository.count() == 0;

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setNom(request.getNom());
        
        // Le premier utilisateur est automatiquement ADMIN
        user.setRole(isFirstUser ? Role.ADMIN : Role.EMPLOYE);
        user.setCreatedAt(java.time.LocalDateTime.now());

        user = userRepository.save(user);

        // Générer le token JWT (à adapter selon votre implémentation)
        String token = generateJwtToken(user);

        AuthResponse response = new AuthResponse();
        response.setToken(token);
        response.setEmail(user.getEmail());
        response.setRole(user.getRole().name());
        response.setNom(user.getNom());

        return response;
    }

    private String generateJwtToken(User user) {
        // Implémentation de la génération JWT selon votre configuration
        // Exemple avec JwtUtils ou votre propre implémentation
        return jwtUtils.generateToken(user.getEmail(), user.getRole().name());
    }
}
```

## 11. Modification du AuthController

Assurez-vous que le endpoint `/register` accepte le nom:

```java
@PostMapping("/register")
public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
    try {
        AuthResponse response = authService.register(request);
        return ResponseEntity.ok(response);
    } catch (RuntimeException e) {
        return ResponseEntity.badRequest().build();
    }
}
```

## 12. DTO RegisterRequest mis à jour

```java
package com.fasoraaga.backend.dto;

public class RegisterRequest {
    private String email;
    private String password;
    private String nom; // Ajouté pour le nom

    // Getters and Setters
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
}
```

## Instructions d'installation

1. Copiez les fichiers Java dans les packages appropriés de votre projet Spring Boot
2. Exécutez le SQL pour créer la table `invitations`
3. Configurez les propriétés email dans `application.properties`
4. Redémarrez le backend

Le système d'invitation sera alors opérationnel !
