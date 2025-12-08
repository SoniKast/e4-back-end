FROM node:18-alpine

WORKDIR /app

# Copier les fichiers de configuration
COPY package*.json ./
COPY tsconfig*.json ./
COPY nest-cli.json ./

# Installer netcat pour la vérification de connexion et les dépendances
RUN apk add --no-cache netcat-openbsd
RUN npm ci

# Copier le code source
COPY src/ ./src/

# Copier le fichier proto pour qu'il soit accessible pendant la construction
COPY src/proto/salarie.proto ./src/proto/salarie.proto

# Construire l'application
RUN npm run build

# Copier le fichier proto dans le répertoire dist pour qu'il soit accessible en production
RUN mkdir -p ./dist/proto && cp ./src/proto/salarie.proto ./dist/proto/

# Supprimer les dépendances de développement inutiles
RUN npm prune --production

# Exposer le port gRPC
EXPOSE 50051

# Copier le script de démarrage
COPY start.sh ./
RUN chmod +x start.sh

# Démarrer l'application avec le script
CMD ["./start.sh"]