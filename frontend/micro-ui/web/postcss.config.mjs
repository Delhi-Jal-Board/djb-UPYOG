import postcssImport from "postcss-import";
import tailwindcssNesting from "tailwindcss/nesting/index.js";
import tailwindcss from "tailwindcss";
import postcssPresetEnv from "postcss-preset-env";
import autoprefixer from "autoprefixer";
import cssnano from "cssnano";

const isProd = process.env.NODE_ENV === "production";

/**
 * Resolves simple `@extend .class` rules produced by digitv2/inboxv2 PostCSS-SCSS files
 * after nesting and Tailwind utilities have expanded.
 */
const postcssExtendClass = () => ({
  postcssPlugin: "postcss-extend-class",
  Once(root) {
    const rulesBySelector = new Map();
    root.walkRules((rule) => {
      if (rule.parent?.type === "atrule" && rule.parent.name === "keyframes") return;
      for (const sel of rule.selectors) {
        if (!rulesBySelector.has(sel)) rulesBySelector.set(sel, []);
        rulesBySelector.get(sel).push(rule);
      }
    });

    root.walkAtRules("extend", (atRule) => {
      const target = atRule.params.trim();
      const parentRule = atRule.parent;
      if (parentRule?.type === "rule" && target.startsWith(".")) {
        const matchedRules = rulesBySelector.get(target) || [];
        for (const targetRule of matchedRules) {
          const merged = new Set([...targetRule.selectors, ...parentRule.selectors]);
          targetRule.selectors = [...merged];
        }
      }
      atRule.remove();
    });
  },
});
postcssExtendClass.postcss = true;

export default {
  parser: "postcss-scss",

  plugins: [
    postcssImport(),
    tailwindcssNesting(),
    tailwindcss(),
    postcssExtendClass(),
    postcssPresetEnv({
      stage: 2,
      autoprefixer: {
        cascade: false,
      },
      features: {
        "custom-properties": true,
      },
    }),
    autoprefixer(),
    ...(isProd ? [cssnano()] : []),
  ],
};