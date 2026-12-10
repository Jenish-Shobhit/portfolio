import { isAbsolute, relative } from "node:path";
import { text } from "node:stream/consumers";
import { fileURLToPath } from "node:url";
import { ESLint } from "eslint";

const root = fileURLToPath(new URL("../../", import.meta.url));
const { tool_input: input } = JSON.parse(await text(process.stdin));
const file = input?.file_path;
const path = file ? relative(root, file) : "";
const outside = !path || path.startsWith("..") || isAbsolute(path);

if (outside || !/\.(css|jsx?|mjs)$/.test(path)) process.exit(0);

const eslint = new ESLint({ cwd: root });
if (await eslint.isPathIgnored(file)) process.exit(0);

const results = await eslint.lintFiles([file]);
if (results.every((result) => result.errorCount + result.warningCount === 0)) process.exit(0);

const formatter = await eslint.loadFormatter("stylish");
process.stderr.write(await formatter.format(results));
process.exit(2);
