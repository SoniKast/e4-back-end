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
COPY proto/ ./proto/
COPY prisma/ ./prisma/

# Générer les types Prisma
RUN npx prisma generate

# Créer les tables de la base de données (nécessite une connexion à la base)
# Cette commande sera exécutée au démarrage via start.sh pour s'assurer que la base est disponible

# Construire l'application
RUN npm run build

# Copier le fichier proto dans le répertoire dist pour qu'il soit accessible en production
RUN mkdir -p ./dist/proto && cp ./proto/salarie.proto ./dist/proto/

# Supprimer les dépendances de développement inutiles
RUN npm prune --production

# Exposer le port
EXPOSE 5000

# Créer le script de démarrage directement dans le conteneur pour éviter les problèmes de fin de ligne
RUN echo '#!/bin/sh' > /app/start.sh && \
    echo 'echo "Attente de la base de données..."' >> /app/start.sh && \
    echo 'while ! nc -z db 5432; do' >> /app/start.sh && \
    echo '  sleep 1' >> /app/start.sh && \
    echo 'done' >> /app/start.sh && \
    echo 'echo "Base de données disponible!"' >> /app/start.sh && \
    echo 'echo "Application des migrations de la base de données..."' >> /app/start.sh && \
    echo 'npx prisma db push' >> /app/start.sh && \
    echo 'echo "Démarrage de l'\''application..."' >> /app/start.sh && \
    echo 'npm run start:prod' >> /app/start.sh && \
    chmod +x /app/start.sh

# Démarrer l'application avec le script
CMD ["/app/start.sh"]