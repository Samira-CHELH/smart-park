# SmartPark — Espace client uniquement

Ce dossier contient uniquement la partie **Espace client** du projet SmartPark. Il ne contient pas la page d'accueil Smart Park Agadir, les pages de recherche de parking, les statistiques, ni une interface d'administration.

## Contenu

- `index.html` : interface client en français.
- `css/style.css` : thème Deep Navy / Bright Blue / Pale Blue / Light Blue / White et mise en page responsive.
- `js/app.js` : profil client, modification des informations, QR Code personnel, téléchargement du QR Code et suivi local des entrées/sorties.

## Lancer dans VS Code

1. Ouvrir le dossier `SmartPark-Espace-Client` dans Visual Studio Code.
2. Ouvrir `index.html` avec l'extension **Live Server**.
3. Une connexion Internet est nécessaire pour charger la bibliothèque QR Code depuis son CDN.

## Fonctionnement actuel

- Le profil et le dernier mouvement sont conservés dans le `localStorage` du navigateur.
- Les données initiales affichées sont : `EL HASSAN OUARARA`, `0623335040`, `Voiture`, identifiant `SP-0e2566ee-c3a`.
- Le matricule du véhicule est à saisir par le client avant la création du QR Code.
- Le QR Code encode l'identifiant client et le matricule du véhicule.
- Les actions d'entrée/sortie sont enregistrées localement dans le navigateur. Elles ne mettent pas à jour un parking réel et ne remplacent pas une validation par serveur ou lecteur connecté.

## Intégration future

Ce module peut être intégré dans le projet commun en conservant les IDs HTML (`profileForm`, `fullName`, `phone`, `vehicleType`, `vehiclePlate`, `qrcode`, etc.) et en remplaçant ultérieurement le stockage local par les API du projet.
