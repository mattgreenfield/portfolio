import autoprefixer from "autoprefixer";
import tailwindcss from "@tailwindcss/postcss";
import postcssImport from "postcss-import";
import postcssNested from "postcss-nested";
import type { Config } from "postcss-load-config";

const config: Config = {
  plugins: [postcssImport, tailwindcss, autoprefixer, postcssNested],
};

export default config;
