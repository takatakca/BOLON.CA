# Déploiement Coolify — site statique, aucune base de données requise pour cette étape.
# Si une base devient nécessaire : PostgreSQL sur Coolify seulement.
FROM node:22-alpine AS build
WORKDIR /app
COPY data ./data
COPY site ./site
COPY scripts ./scripts
RUN node scripts/build.mjs

FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
