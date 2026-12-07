# @zthun/fashion-web

A React demo website for the Fashion system. It showcases components from
`@zthun/fashion-boutique` and color schemes from `@zthun/fashion-theme`, using
`@zthun/fashion-theme-dark` as the application theme.

The site includes interactive examples of form controls, layout components,
dialogs, navigation, typography, loading indicators, and embedded YouTube
videos. Browse the examples in the Explorer sidebar or use the header's GitHub
link to open the maintainer's profile.

## Run from the repository

Use Node.js 22.16.0 or later and the repository's Yarn version. From the
repository root, install dependencies and start the demo.

```sh
yarn install
yarn workspace @zthun/fashion-web start
```

Open [http://localhost:5173](http://localhost:5173).

## Serve a static build

From the repository root, run the workspace build.

```sh
yarn workspace @zthun/fashion-web build
```

Set the web server's document root to `packages/fashion-web/dist`. The site uses
hash-based routes, so nested demo URLs work with a static web server.

The published npm package also includes a static build.

```sh
npm install --global @zthun/fashion-web
printf '%s\n' "$(npm root --global)/@zthun/fashion-web/dist"
```

Use the printed directory as the web server's document root.

## Run with Docker

```sh
docker run --rm --publish 127.0.0.1:5173:80 zthun/fashion-web:latest
```

Open [http://localhost:5173](http://localhost:5173).
