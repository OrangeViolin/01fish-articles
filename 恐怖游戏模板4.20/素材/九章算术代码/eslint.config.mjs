export default [
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "script",
      globals: {
        window: "readonly",
        document: "readonly",
        confirm: "readonly",
        localStorage: "readonly",
        setTimeout: "readonly",
        fetch: "readonly",
        FileReader: "readonly",
        Promise: "readonly",
        Math: "readonly",
        Object: "readonly",
        Array: "readonly",
        String: "readonly",
        parseInt: "readonly",
        JSON: "readonly",
        console: "readonly",
        AppInsight: "readonly",
        runtimeApiClient: "readonly",
        RuntimeShare: "readonly",
        CHAPTERS: "readonly",
        ENDING: "readonly",
        Puzzles: "readonly",
        ImageStore: "readonly"
      }
    },
    rules: {
      "no-unused-vars": "warn",
      "no-undef": "error"
    }
  }
];
