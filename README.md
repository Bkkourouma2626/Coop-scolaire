# Coop Scolaire — Boutique en ligne

Application web full-stack de commande d'articles scolaires, avec panneau d'administration protégé par mot de passe.

**Démo en ligne :** [lien à venir après déploiement]

---

## Aperçu

Ce projet simule une petite coopérative scolaire en ligne : les clients se connectent avec leur nom et leur courriel, consultent les produits disponibles, remplissent un formulaire de commande avec calcul automatique du montant (incluant des rabais selon le niveau scolaire et des codes promotionnels), puis reçoivent une confirmation. Un panneau d'administration séparé, protégé par authentification, permet de gérer le catalogue de produits et de consulter les commandes reçues.

## Fonctionnalités

- Formulaire de commande avec validation en temps réel (par champ, côté client)
- Calcul dynamique du montant total, incluant :
  - un supplément fixe pour sac d'école et calculatrice scientifique
  - un rabais automatique selon le niveau scolaire (primaire, secondaire)
  - l'application d'un code promotionnel optionnel
- Règle métier : les calculatrices scientifiques ne sont pas autorisées au niveau primaire
- Panneau d'administration protégé par mot de passe (authentification vérifiée côté serveur, pas seulement côté client)
- Gestion des produits (ajout, suppression) et consultation des commandes depuis l'admin
- Design responsive (mobile, tablette, bureau)

## Stack technique

**Frontend** — HTML5, CSS3, JavaScript vanilla (aucun framework)
**Backend** — Python, Flask
**Base de données** — SQLite

## Structure du projet

```
├── app.py                 # Serveur Flask (API + service des fichiers frontend)
├── BD_TP3.db               # Base de données SQLite
├── requirements.txt         # Dépendances Python
├── Procfile                 # Configuration de déploiement (Render)
├── index.html               # Page de connexion client
├── html/
│   ├── formulaire.html      # Formulaire de commande
│   ├── confirmation.html    # Page de confirmation
│   ├── admin_login.html     # Connexion administrateur
│   └── admin.html           # Panneau d'administration
├── css/
├── js/
└── images/
```

## Lancer le projet en local

**Prérequis** — Python 3.9 ou plus récent

```bash
# 1. Cloner le dépôt
git clone https://github.com/<ton-nom-utilisateur>/coop-scolaire.git
cd coop-scolaire

# 2. Installer les dépendances
pip install -r requirements.txt

# 3. Lancer le serveur
python3 app.py
```

Le site est ensuite accessible sur **http://127.0.0.1:5000**.

Mot de passe administrateur par défaut : `coop2026` (modifiable via la variable d'environnement `ADMIN_PASSWORD`).

## Ce que ce projet démontre

- Construction d'une API REST avec Flask (routes GET/POST/DELETE)
- Authentification par mot de passe avec vérification côté serveur (pas seulement une redirection côté client)
- Manipulation d'une base de données SQLite avec requêtes paramétrées (protection contre l'injection SQL)
- Validation de formulaire en JavaScript vanilla, sans librairie
- Logique métier avec règles conditionnelles (rabais, restrictions par niveau)
- Design responsive en CSS pur

## Auteur

**Bakary Kourouma**
Projet réalisé dans le cadre du cours INF3191 — Certificat en développement d'applications web, UQAM (2026)
