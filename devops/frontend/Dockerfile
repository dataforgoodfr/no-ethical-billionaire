# --- Étape 1 : Build ---
FROM node:22-bookworm-slim AS builder

WORKDIR /app

# Copier les fichiers de dépendances en premier pour profiter du cache Docker
COPY frontend/package.json frontend/package-lock.json frontend/.npmrc ./

# Installation stricte des dépendances exactes
RUN npm ci

# Copier le code source et compiler l'application
COPY frontend/ .
RUN npm run build


# --- Étape 2 : Exécution figée ---
FROM nginx:alpine AS runner

# Copier la configuration Nginx personnalisée
COPY devops/frontend/nginx.conf /etc/nginx/conf.d/default.conf

# Copier les fichiers compilés depuis l'étape builder
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
