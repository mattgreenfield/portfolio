import CleanCSS from "clean-css";
import PostCSSPlugin from "eleventy-plugin-postcss";
import { DateTime } from "luxon";
import Image from "@11ty/eleventy-img";

async function imageShortcode(src, alt, sizes = null) {
  let metadata = await Image(src, {
    widths: [300, 600, 1200],
    formats: ["avif", "webp", "jpeg"],
    urlPath: "/assets/images/",
    outputDir: "./_site/assets/images/",
  });

  let imageAttributes = {
    alt,
    sizes,
    loading: "lazy",
    decoding: "async",
  };

  // You bet we throw an error on missing alt in `imageAttributes` (alt="" works okay)
  return Image.generateHTML(metadata, imageAttributes, { whitespaceMode: "inline" });
}

export default function (eleventyConfig) {
  // Copy `img/` to `_site/img`
  eleventyConfig.addPassthroughCopy("assets/fonts");
  eleventyConfig.addPassthroughCopy("assets/scripts");
  eleventyConfig.addPassthroughCopy("assets/slop");
  eleventyConfig.addPassthroughCopy("assets/images/stickers");
  eleventyConfig.addPassthroughCopy({
    "node_modules/alpinejs/dist/cdn.min.js": "assets/scripts/alpine.min.js",
  });
  eleventyConfig.addPassthroughCopy({ "assets/favicon": "/" });
  eleventyConfig.addPassthroughCopy("_redirects");

  eleventyConfig.addLiquidShortcode("image", imageShortcode);

  // uses postcss.config.js
  eleventyConfig.addPlugin(PostCSSPlugin);

  eleventyConfig.addFilter("cssmin", function (code) {
    return new CleanCSS({}).minify(code).styles;
  });

  // Date formating
  eleventyConfig.addFilter("date", function (date, format = "LLL yyyy") {
    return DateTime.fromJSDate(date).toFormat(format);
  });
  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

  // Wraps each word of an HTML string in <span class="ink-word"> with its index (--i) and
  // the word count (--n), for the scroll-driven ink fill in assets/styles/motion.css.
  // Tags are left alone, so inline markup like <br> or <a> keeps working.
  eleventyConfig.addFilter("inkWords", function (html = "") {
    const parts = String(html)
      .trim()
      .split(/(<[^>]+>)/);
    const total = parts
      .filter((part) => !part.startsWith("<"))
      .join(" ")
      .split(/\s+/)
      .filter(Boolean).length;
    let index = 0;

    return parts
      .map((part) => {
        if (part.startsWith("<")) {
          return part;
        }
        return part.replace(/\S+/g, (word) => {
          const span = `<span class="ink-word" style="--i: ${index}; --n: ${total}">${word}</span>`;
          index += 1;
          return span;
        });
      })
      .join("");
  });

  return {
    // markdownTemplateEngine: "njk",
  };
}
