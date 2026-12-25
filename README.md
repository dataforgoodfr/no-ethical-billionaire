# No Ethical Billionaire

Un projet mono repo contenant un sous projet backend, un sous projet fontend et un sous projet devops.

# Quick start

## Installation

- npm
- [uv](https://docs.astral.sh/uv/)
- (optionnel : Docker)

# Run

Pour lancer le front et le backend ensemble, et les tester:

- En local : `make run-local`
- Ou, avec les images Docker: `make run-docker`

Et ensuite, pour accéder :
- au front : http://127.0.0.1:8080/
- au back : http://127.0.0.1:8000/health

# Contribuer

## Récupérer le projet

- Installez Github: [Installation de Github Desktop](#installation-de-github-desktop)
  https://docs.github.com/en/desktop/installing-and-authenticating-to-github-desktop/installing-github-desktop

- Récupérez le code source: [Cloner le dépôt Github](#clone-github)
  https://github.com/dataforgoodfr/no-ethical-billionaire

## Workflow de déploiement

Merger un changement sur `main` va:
- déployer le code dans l'environnement de staging
- ouvrir une PR de release (exemple https://github.com/dataforgoodfr/no-ethical-billionaire/pull/64)

Merger la PR de release va:
- déployer le code dans l'environnement de production

/!\ Attention à bien préfixer les PRs avec des préfixes [conventional commit](https://www.conventionalcommits.org/en/v1.0.0/#summary):
- `feat!:` va créer une version majeure
- `feat:` une version mineure
- `fix:`, `chore:`, etc.: une version patch


## Développer côté backend

- Vérifiez l'installation de python: [Installation de Python](#installation-de-python)

Le backend utilise [uv](https://docs.astral.sh/uv/) pour la gestion des dépendances Python. Il est préréquis pour son installation.

Une fois installé, il suffit de lancer les commandes suivantes pour installer la version de Python adéquate, créer un environnement virtuel et installer les dépendances du projet.

```bash
cd backend
uv sync
```

- Rassurez-vous que Tox, utilisé pour l'exécution des tests est bien installé:
  - À partir du dossier source du projet:

  ```bash
  	uv add --project backend --dev tox tox-uv
  ```

  - À partir du dossier backend:

  ```bash
  	uv add --dev tox tox-uv
  ```

Si vous utilisez VSCode, l'environnement virtuel du backend sera automatiquement activé lorsque vous ouvrirez le projet. Sinon, il suffit de l'activer manuellement avec la commande suivante :

```bash
source backend/.venv/bin/activate
```

<!--Ou alors, utilisez la commande `uv run ...` (au lieu de `python ...`) pour lancer un script Python. Par exemple:

```bash
uv run pipelines/run.py run build_database
```
-->

## Développer côté frontend

- Vérifiez la version de Node: Rassurez d'avoir au moins la version 22.19 de Nodejs:

```bash
node -v
```

ou

```bash
nvm list
```

- Installez les dépendences:

```bash
cd frontend
npm install
```

- Lancez le projet frontend:

```bash
cd frontend
npm run dev
```

- Avant de pousser : Une fois votre code frontend finalisé, exécuter la commande suivante depuis le dossier racine du projet:

```bash
./devops/frontend/validate.sh
```

Cette commande vérifie que votre code sera fonctionnel dans l'environnement de production et donc ne cassera pas ce qui marche déjà côté frontend en production.

# Bonnes pratiques

- Pour tout développement, créez votre branche à partir de la dernière mise à jour de la branche main,
- Une fois votre code finalisé, poussez votre branche et créez une pull request vers la branche main.
<!--

## Lancer les precommit-hook localement

[Installer les precommit](https://pre-commit.com/)

    pre-commit run --all-files

## Utiliser Tox pour tester votre code

    tox -vv

-->
