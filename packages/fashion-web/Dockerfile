FROM node:lts-alpine AS fashion-web-install
ARG VERSION=latest
RUN npm install -g @zthun/fashion-web@${VERSION}

FROM nginx:bookworm
COPY --from=fashion-web-install /usr/local/lib/node_modules/@zthun/fashion-web/dist/. /usr/share/nginx/html/