# Fashion

Fashion helps you build React interfaces with consistent component styles,
spacing, and responsive layouts. It includes reusable UI components, sizing
utilities, theme builders, a ready-to-use dark theme, and a demo site.

## Packages

| Package                                                              | Description                                                               |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| [@zthun/fashion-boutique](./packages/fashion-boutique/README.md)     | React UI components and hooks for themes, sizing, and responsive layouts. |
| [@zthun/fashion-tailor](./packages/fashion-tailor/README.md)         | Size charts, spacing utilities, and responsive breakpoints.               |
| [@zthun/fashion-theme](./packages/fashion-theme/README.md)           | Color utilities and builders for component color states and themes.       |
| [@zthun/fashion-theme-dark](./packages/fashion-theme-dark/README.md) | The default dark theme for the Fashion system.                            |
| [@zthun/fashion-web](./packages/fashion-web/README.md)               | A demo website for the components and themes.                             |

## Development

Use Node.js 22.16.0 or later and Yarn 4.19.0. From the repository root, install
dependencies and start the demo.

```sh
yarn install
yarn workspace @zthun/fashion-web start
```

Open [http://localhost:5173](http://localhost:5173). Run `yarn check` for
TypeScript checks, `yarn lint` for linting, `yarn test` for unit tests with
coverage, or `yarn build` to build all workspaces.

## License

Fashion is licensed under the [MIT License](./LICENSE.md).
