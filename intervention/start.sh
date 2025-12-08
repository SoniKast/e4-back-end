#!/bin/sh

# Attendre que la base de données soit disponible
echo "Attente de la base de données..."
while ! nc -z db 5432; do
  sleep 1
done
echo "Base de données disponible!"

# Appliquer les migrations Prisma.
# Cette commande attendra que la base de données soit prête avant de s'exécuter.
echo "Application des migrations de la base de données..."
npx prisma db push

# Démarrer l'application
echo "Démarrage de l'application..."
npm run start:prod