#!/usr/bin/env bash
set -e

IMAGE_NAME="no-ethical-billionaire-frontend:pre-push"
CONTAINER_NAME="neb-frontend-validation-test"
PORT=8080

# S'assurer d'être à la racine du dépôt Git
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$REPO_ROOT"

# Nettoyage automatique à la fin du script (succès ou échec)
cleanup() {
  docker rm -f "$CONTAINER_NAME" >/dev/null 2>&1 || true
}
trap cleanup EXIT

echo "1/3 - Construction de l'image Docker (npm ci + npm run build)..."
docker build -f devops/frontend/Dockerfile -t "$IMAGE_NAME" .

echo "2/3 - Démarrage du conteneur de test sur http://localhost:$PORT..."
cleanup
docker run -d --name "$CONTAINER_NAME" -p "$PORT:80" "$IMAGE_NAME"

# Attendre 2 secondes que Nginx démarre
sleep 2

echo "3/3 - Vérification de la réponse HTTP..."
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:$PORT")

if [ "$HTTP_STATUS" -eq 200 ]; then
  echo "✅ Validation réussie (HTTP 200) : votre frontend compile et tourne dans Docker. Vous pouvez pusher !"
else
  echo "❌ Échec de la validation (Code HTTP : $HTTP_STATUS). Vérifiez les logs avec : docker logs $CONTAINER_NAME"
  exit 1
fi
