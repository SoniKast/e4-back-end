#!/bin/sh

# Attendre que la base de données soit disponible
echo "Attente de la base de données..."
while ! nc -z db 5432; do
  sleep 1
done
echo "Base de données disponible!"

# Démarrer l'application
echo "Démarrage du service salarié..."
npm run start:prod