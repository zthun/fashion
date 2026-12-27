FROM node:lts-alpine AS fashion-web-install
RUN npm install -g @zthun/fashion-web

FROM nginx:bookworm
COPY --from=fashion-web-install /usr/local/lib/node_modules/@zthun/fashion-web/dist/. /usr/share/nginx/html/