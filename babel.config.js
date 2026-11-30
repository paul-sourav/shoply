module.exports = function (api) {
  api.cache(true);

  return {
    presets: [["babel-preset-expo"], "nativewind/babel"],

    plugins: [
      [
        "module-resolver",
        {
          root: ["./"],

          alias: {
            "@": ["./src", "./"],
            "tailwind.config": "./tailwind.config.js",
          },
          extensions: [
            ".ios.tsx",
            ".android.tsx",
            ".native.tsx",
            ".web.tsx",
            ".tsx",
            ".ios.ts",
            ".android.ts",
            ".native.ts",
            ".web.ts",
            ".ts",
            ".ios.jsx",
            ".android.jsx",
            ".native.jsx",
            ".web.jsx",
            ".jsx",
            ".ios.js",
            ".android.js",
            ".native.js",
            ".web.js",
            ".js",
            ".json",
            ".css",
          ],
        },
      ],
      "react-native-worklets/plugin",
    ],
  };
};
