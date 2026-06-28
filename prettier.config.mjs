/**
 * @type {import("prettier").Config}
 */
const config = {
  semi: true,
  tabWidth: 2,
  endOfLine: 'lf',
  printWidth: 100,
  singleQuote: true,
  trailingComma: 'es5',

  // 🔽 evita che Prettier spezzi gli import in js/ts/tsx
  overrides: [
    {
      files: ['*.js', '*.jsx', '*.ts', '*.tsx'],
      options: {
        printWidth: 160,
      },
    },
  ],
};

export default config;
