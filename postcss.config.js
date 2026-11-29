import purgeCSSPlugin from "@fullhuman/postcss-purgecss";

export default {
  plugins: [
    purgeCSSPlugin({
      content: ["src/**/*.{astro,ts,json}"],
      // Astro adds these to scoped component styles.
      safelist: { greedy: [/data-astro-cid/] },
    }),
  ],
};
