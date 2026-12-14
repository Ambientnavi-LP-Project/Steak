const fs = require("fs");
const path = require("path");

module.exports = function(eleventyConfig) {
  // Copy /src/assets directly to output (no processing)
  // NOTE: This brand uses `assets/` not `image/`
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // src/assets 配下のファイルが存在するか（店舗写真が無い店舗で 404 を出さないために使う）
  eleventyConfig.addFilter("assetExists", function(rel) {
    return fs.existsSync(path.join(__dirname, "src", "assets", rel || ""));
  });

  eleventyConfig.addFilter("urlencode", function(str) {
    return encodeURIComponent(str || "");
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["njk", "html", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};
