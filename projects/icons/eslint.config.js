// @ts-check
const { createAngularConfig } = require('@snap-tech/eslint-config');

module.exports = [
  ...createAngularConfig({
    tsconfigRootDir: __dirname,
    project: ['tsconfig.lib.json', 'tsconfig.spec.json'],
    prefix: 'st',
    directiveStyle: 'camelCase',
    componentStyle: 'kebab-case',
  }),
];
