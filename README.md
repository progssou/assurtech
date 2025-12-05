# AssurTech - Plateforme de Gestion d'Assurance

AssurTech est une plateforme complète de gestion d'assurance basée sur une architecture de microservices. Elle permet de gérer les clients, les contrats, les sinistres et le calcul des primes d'assurance.

## Architecture du Projet

Le projet est organisé en plusieurs microservices indépendants :

- `clients-microservice` : Gestion des clients
- `contracts-microservice` : Gestion des contrats d'assurance
- `claims-microservice` : Gestion des sinistres
- `pricing-microservice` : Calcul des primes d'assurance avec GraphQL
- `frontend-react-app` : Interface utilisateur React
- `integrationassurtech` : API Gateway MuleSoft

## Technologies Utilisées

### Backend
- Java 17
- Spring Boot 3.1.0
- Spring Cloud (Eureka Client)
- Maven
- GraphQL (pour le service de pricing)
- MuleSoft (pour l'API Gateway)

### Frontend
- React 18+
- Vite
- Tailwind CSS
- Axios

## Structure des Microservices

Chaque microservice backend suit une architecture standardisée :
```
microservice-name/
├── src/main/java/com/assurtech/{service}/
│   ├── controller/     # Contrôleurs REST
│   ├── dto/           # Objets de transfert de données
│   ├── model/         # Entités du domaine
│   ├── repository/    # Accès aux données
│   ├── service/       # Logique métier
│   └── Application.java # Point d'entrée
└── src/main/resources/
    └── application.properties # Configuration
```

## Configuration des Services

### Ports par défaut
- Clients Service : 3030
- Contracts Service : 4000
- Claims Service : 4444
- Pricing Service : 5000
- API Gateway MuleSoft : 8081

### Configuration Eureka
Tous les microservices sont configurés pour s'enregistrer auprès d'un serveur Eureka :
```properties
spring.application.name={service-name}
eureka.client.service-url.defaultZone=http://localhost:8761/eureka/
```

## Installation et Démarrage

### Prérequis
- Java 17+
- Maven 3.8+
- Node.js 16+ (pour le frontend)
- Serveur Eureka (pour la découverte de services)

### Démarrage des Microservices

1. Compiler tous les microservices :
```bash
mvn clean install
```

2. Démarrer chaque service individuellement :
```bash
# Dans chaque dossier de microservice
mvn spring-boot:run
```

### Démarrage du Frontend

```bash
cd frontend-react-app
npm install
npm run dev
```

### Démarrage de l'API Gateway

Déployer l'application MuleSoft `integrationassurtech` dans un runtime Mule.

## API Endpoints

### Clients Service
- `GET /clients` - Liste tous les clients
- `POST /clients` - Crée un nouveau client
- `GET /clients/{id}` - Récupère un client par ID
- `PUT /clients/{id}` - Met à jour un client
- `DELETE /clients/{id}` - Supprime un client

### Contracts Service
- `GET /contracts` - Liste tous les contrats
- `POST /contracts` - Crée un nouveau contrat
- `GET /contracts/{id}` - Récupère un contrat par ID
- `PUT /contracts/{id}` - Met à jour un contrat
- `DELETE /contracts/{id}` - Supprime un contrat

### Claims Service
- `GET /claims` - Liste tous les sinistres
- `POST /claims` - Crée un nouveau sinistre
- `GET /claims/{id}` - Récupère un sinistre par ID
- `PUT /claims/{id}` - Met à jour un sinistre
- `DELETE /claims/{id}` - Supprime un sinistre

### Pricing Service (GraphQL)
- `POST /graphql` - Endpoint GraphQL pour le calcul des primes

## Utilisation de l'API Gateway

L'API Gateway MuleSoft expose les services via :
- `GET /api/clients` - Accès au service clients
- `GET /api/contracts` - Accès au service contrats
- `GET /api/claims` - Accès au service sinistres
- `POST /api/pricing` - Accès au service de pricing

## Développement

### Structure du Frontend
```
frontend-react-app/
├── src/
│   ├── components/     # Composants React
│   ├── services/       # Services API
│   └── App.jsx         # Composant principal
└── vite.config.js      # Configuration Vite
```

### Création d'un Nouveau Microservice

Pour ajouter un nouveau microservice :
1. Créer un nouveau module Maven
2. Ajouter les dépendances Spring Boot et Eureka Client
3. Implémenter la structure standard (controller, service, repository)
4. Configurer le port et l'enregistrement Eureka
5. Ajouter le module au pom.xml parent

## Contribution

1. Fork le projet
2. Créer une branche pour votre feature (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## License

Ce projet est distribué sous la licence MIT. Voir le fichier `LICENSE` pour plus d'informations.

## Contact

Pour toute question concernant ce projet, veuillez ouvrir une issue sur GitHub.