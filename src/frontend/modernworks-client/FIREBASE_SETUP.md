# Configuration Firebase pour ModernWorks Digital

## Étapes pour configurer Firebase

### 1. Créer un projet Firebase

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Cliquez sur "Créer un projet"
3. Nommez votre projet (ex: "modernworks-digital")
4. Activez Google Analytics si souhaité
5. Créez le projet

### 2. Configurer Firestore Database

1. Dans la console Firebase, allez dans "Firestore Database"
2. Cliquez sur "Créer une base de données"
3. Choisissez "Commencer en mode test" (pour le développement)
4. Sélectionnez une localisation (ex: "europe-west1")

### 3. Obtenir les clés de configuration

1. Allez dans "Paramètres du projet" (icône d'engrenage)
2. Dans l'onglet "Général", faites défiler vers "Vos applications"
3. Cliquez sur l'icône Web (</>)
4. Enregistrez l'application avec un nom (ex: "modernworks-web")
5. Copiez les clés de configuration

### 4. Configurer les variables d'environnement

Créez un fichier `.env.local` à la racine du projet avec :

```env
NEXT_PUBLIC_FIREBASE_API_KEY=votre-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=votre-projet.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=votre-projet-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=votre-projet.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=votre-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=votre-app-id
```

### 5. Configurer les règles de sécurité Firestore

Dans la console Firebase, allez dans "Firestore Database" > "Règles" et remplacez par :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permettre la lecture et l'écriture pour les consultations
    match /consultations/{document} {
      allow read, write: if true; // Pour le développement
    }
  }
}
```

⚠️ **Important** : Pour la production, remplacez `if true` par des règles plus strictes.

### 6. Tester l'intégration

1. Démarrez le serveur de développement : `npm run dev`
2. Remplissez le formulaire de consultation
3. Vérifiez dans la console Firebase que les données sont bien sauvegardées

## Structure des données

Les données du formulaire sont sauvegardées dans la collection `consultations` avec cette structure :

```typescript
{
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  message?: string;
  createdAt: Timestamp;
  status: 'pending';
}
```

## Fonctionnalités implémentées

- ✅ Sauvegarde des données du formulaire dans Firestore
- ✅ Validation des champs obligatoires
- ✅ Gestion des états de chargement
- ✅ Notifications de succès/erreur
- ✅ Réinitialisation du formulaire après soumission
- ✅ Interface utilisateur responsive

## Prochaines étapes recommandées

1. Configurer l'authentification Firebase pour l'admin
2. Créer un tableau de bord pour gérer les consultations
3. Ajouter l'envoi d'emails de confirmation
4. Implémenter des règles de sécurité plus strictes
5. Ajouter la validation côté serveur
