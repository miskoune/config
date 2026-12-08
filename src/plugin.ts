import { type ESLint } from 'eslint';

import { noComments } from './rules/no-comments.js';
import { oneComponentPerFile } from './rules/one-component-per-file.js';
import { propsInterfaceName } from './rules/props-interface-name.js';

const rules = {
  'no-comments': noComments,
  'one-component-per-file': oneComponentPerFile,
  'props-interface-name': propsInterfaceName,
};

export const miskounePlugin: ESLint.Plugin = {
  meta: { name: '@miskoune/eslint-plugin' },
  rules: rules as unknown as ESLint.Plugin['rules'],
};
