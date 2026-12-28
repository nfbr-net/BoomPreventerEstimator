// Emit the committed HTML with the source revision in the footer.
const { execFileSync } = require("node:child_process");
const git = (...args) =>
  execFileSync("git", args, { cwd: __dirname, encoding: "utf8" });
const revision = git("log", "-1", "--format=%h · %cs").trim();
const html = git("show", "HEAD:index.html");
const marker = '<span id="build">Local copy</span>';
if (html.split(marker).length !== 2) throw Error("Missing build marker");
process.stdout.write(
  html.replace(marker, '<span id="build">Build ' + revision + "</span>"),
);
