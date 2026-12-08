# @miskoune/config

[![npm](https://img.shields.io/npm/v/@miskoune/config)](https://www.npmjs.com/package/@miskoune/config)

Reusable ESLint and Prettier configuration for TypeScript and React projects.

## Features

- **ESLint**: TypeScript, import ordering, unused-import removal, and Prettier integration in a single flat config.
- **Code style**: the shared code style rules, enforced instead of written as prose (see below).
- **Prettier**: Consistent formatting defaults.

## Installation

```bash
npm install --save-dev @miskoune/config eslint typescript
```

## Usage

### ESLint

Create an `eslint.config.js` in your project root:

```javascript
import { eslintConfig } from "@miskoune/config";

export default eslintConfig;
```

Or extend it:

```javascript
import { eslintConfig } from "@miskoune/config";

export default [
  ...eslintConfig,
  {
    rules: {
      "custom-rule": "error",
    },
  },
];
```

### Prettier

Create a `prettier.config.js` in your project root:

```javascript
import { prettierConfig } from "@miskoune/config";

export default prettierConfig;
```

Or extend it:

```javascript
import { prettierConfig } from "@miskoune/config";

export default {
  ...prettierConfig,
  printWidth: 100,
};
```

Every `no-restricted-syntax` selector of the package is exported as `restrictedSyntax`. A project that sets `no-restricted-syntax` replaces the whole list, so spread it to keep the shared selectors:

```javascript
import { eslintConfig, restrictedSyntax } from "@miskoune/config";

export default [
  ...eslintConfig,
  {
    rules: {
      "no-restricted-syntax": ["error", ...restrictedSyntax, "WithStatement"],
    },
  },
];
```

## Code style rules

| Rule                                                                                                      | Enforced by                                                                |
| --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| No comments, except tool directives (`eslint-*`, `@ts-*`, `/// <reference>`, `prettier-ignore`)           | `miskoune/no-comments`                                                     |
| Arrow functions for callbacks                                                                             | `prefer-arrow-callback`                                                    |
| Top-level functions and components use the `function` keyword                                             | `no-restricted-syntax`                                                     |
| Functions declared inside functions or hooks are arrow functions                                          | `no-restricted-syntax`                                                     |
| No `switch`                                                                                               | `no-restricted-syntax`                                                     |
| No `if`/`else if` chain of 3 or more branches                                                             | `no-restricted-syntax`                                                     |
| No `else` after `return`                                                                                  | `no-else-return`                                                           |
| `Boolean()` instead of `!!`                                                                               | `no-implicit-coercion`                                                     |
| No nested ternary                                                                                         | `no-nested-ternary`                                                        |
| No ternary for a side effect or an async call                                                             | `@typescript-eslint/no-unused-expressions`, `no-restricted-syntax`         |
| RORO: a function or hook with 2 or more parameters takes one object                                       | `no-restricted-syntax`                                                     |
| No inline parameter object type                                                                           | `no-restricted-syntax`                                                     |
| Braces on every `if`, body on its own line                                                                | `curly`                                                                    |
| Blank line between a declaration and the block that follows                                               | `@stylistic/padding-line-between-statements`                               |
| `const` unless reassigned                                                                                 | `prefer-const`                                                             |
| No `as` type assertion (`as const` is fine)                                                               | `@typescript-eslint/consistent-type-assertions`                            |
| Named exports only (config files excepted)                                                                | `import-x/no-default-export`                                               |
| Kebab-case file names (`routes/` excepted)                                                                | `check-file/filename-naming-convention`                                    |
| No barrel files                                                                                           | `unicorn/no-barrel-files`                                                  |
| At most 150 lines per component file and per `use-*` hook file                                            | `max-lines`                                                                |
| One component per file                                                                                    | `miskoune/one-component-per-file`                                          |
| Component props typed by an interface named `<Component>Props`, which may only extend a shared props type | `miskoune/props-interface-name`, `@typescript-eslint/no-empty-object-type` |
| No `useCallback` or `useMemo`                                                                             | `no-restricted-syntax`                                                     |
| No IIFE, inline array, object, Set or Map, or computed array in a JSX prop                                | `no-restricted-syntax`                                                     |
| No static value in `style={{}}`                                                                           | `no-restricted-syntax`                                                     |

## Peer dependencies

- `eslint` >= 10.4
- `typescript` >= 5

## Supported file types

- JavaScript (`.js`, `.mjs`, `.cjs`)
- TypeScript (`.ts`)
- JSX (`.jsx`), TSX (`.tsx`)

## License

MIT
