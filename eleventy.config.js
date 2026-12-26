import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";

const IT_MONTHS = [
  "gennaio",
  "febbraio",
  "marzo",
  "aprile",
  "maggio",
  "giugno",
  "luglio",
  "agosto",
  "settembre",
  "ottobre",
  "novembre",
  "dicembre"
];

function slugify(str = "") {
  return String(str)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(syntaxHighlight);

  // Support draft: true in frontmatter
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft) return false;
  });

  // Ignore raw editorial bundle & repo readme from site output
  eleventyConfig.ignores.add("raccolta-articoli-blog-markdown.md");
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add("readme.md");

  // Static assets passthrough
  eleventyConfig.addPassthroughCopy("robots.txt");
  eleventyConfig.addPassthroughCopy("favicon.png");
  eleventyConfig.addPassthroughCopy("favicon.svg");
  eleventyConfig.addPassthroughCopy("apple-touch-icon.png");
  eleventyConfig.addPassthroughCopy("img");

  // Default layout for standalone markdown pages
  eleventyConfig.addGlobalData("layout", "page.njk");

  // Shortcodes
  eleventyConfig.addShortcode("year", () => new Date().getFullYear());

  // Filters
  eleventyConfig.addFilter("dateIt", (dateObj) => {
    const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
    if (Number.isNaN(d.getTime())) return "";
    return `${d.getUTCDate()} ${IT_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  });

  eleventyConfig.addFilter("dateIso", (dateObj) => {
    const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
    if (Number.isNaN(d.getTime())) return "";
    return d.toISOString();
  });

  eleventyConfig.addFilter("dateYmd", (dateObj) => {
    const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
    if (Number.isNaN(d.getTime())) return "";
    return d.toISOString().slice(0, 10);
  });

  eleventyConfig.addFilter("readingTime", (content = "") => {
    const plain = String(content)
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const words = plain ? plain.split(" ").length : 0;
    const minutes = Math.max(1, Math.round(words / 200));
    return `${minutes} min di lettura`;
  });

  eleventyConfig.addFilter("slugifyCategory", (name = "") => slugify(name));

  eleventyConfig.addFilter("stripHtml", (content = "") =>
    String(content)
      .replace(/<[^>]*>/g, "")
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&ldquo;|&rdquo;/g, '"')
      .replace(/&lsquo;|&rsquo;/g, "'")
      .replace(/&ndash;/g, "–")
      .replace(/&mdash;/g, "—")
      .replace(/&hellip;/g, "…")
      .replace(/&amp;/g, "&")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
  );

  // Collections
  eleventyConfig.addCollection("posts", (collectionApi) => {
    return collectionApi
      .getFilteredByTag("posts")
      .sort((a, b) => a.date - b.date);
  });

  eleventyConfig.addCollection("postsNewest", (collectionApi) => {
    return collectionApi
      .getFilteredByTag("posts")
      .sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addCollection("highlights", (collectionApi) => {
    return collectionApi
      .getFilteredByTag("posts")
      .filter((item) => item.data.highlight === true)
      .sort((a, b) => a.date - b.date);
  });

  eleventyConfig.addCollection("categories", (collectionApi) => {
    const posts = collectionApi
      .getFilteredByTag("posts")
      .sort((a, b) => b.date - a.date);

    // Keep consistent category ordering based on earliest appearance
    const chronological = [...posts].sort((a, b) => a.date - b.date);
    const map = new Map();
    for (const post of chronological) {
      const cat = post.data.category || "Riflessioni";
      if (!map.has(cat)) {
        map.set(cat, {
          name: cat,
          shortName: cat.replace(/\s*\([^)]*\)/g, "").replace(/\s{2,}/g, " ").trim(),
          slug: slugify(cat),
          posts: []
        });
      }
    }
    for (const post of posts) {
      const cat = post.data.category || "Riflessioni";
      map.get(cat).posts.push(post);
    }
    return Array.from(map.values());
  });

  return {
    dir: {
      input: ".",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"]
  };
}
