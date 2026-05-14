import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const PKG_PATH = new URL("../package.json", import.meta.url).pathname;
const pkg = JSON.parse(readFileSync(PKG_PATH, "utf8"));
const originalVersion = pkg.version;
const originalSdkDep = pkg.dependencies["@atbash/sdk"];

// Strip any existing prerelease suffix and append -dev.0
const baseVersion = originalVersion.replace(/-.*$/, "");
pkg.version = `${baseVersion}-dev.0`;
pkg.dependencies["@atbash/sdk"] = "*";
writeFileSync(PKG_PATH, JSON.stringify(pkg, null, 2) + "\n");

try {
  execSync("npm publish --tag dev --access public", { stdio: "inherit" });
} finally {
  pkg.version = originalVersion;
  pkg.dependencies["@atbash/sdk"] = originalSdkDep;
  writeFileSync(PKG_PATH, JSON.stringify(pkg, null, 2) + "\n");
}
