import { randomUUID } from "node:crypto";
import { chmodSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const requiredKeys = [
  "ZOHO_BIGIN_CLIENT_ID",
  "ZOHO_BIGIN_CLIENT_SECRET",
  "ZOHO_BIGIN_REFRESH_TOKEN",
];

function configuredLine(lines, key) {
  return lines.findLast((line) => {
    if (!line.startsWith(`${key}=`)) return false;
    const value = line.slice(key.length + 1).trim();
    return value !== "" && value !== "''" && value !== '""';
  });
}

export function prepareProductionEnv(basePath, currentPath) {
  const baseLines = readFileSync(basePath, "utf8").split(/\r?\n/);
  const currentLines = readFileSync(currentPath, "utf8").split(/\r?\n/);
  const credentials = requiredKeys.map((key) => {
    const line = configuredLine(baseLines, key) ?? configuredLine(currentLines, key);
    if (!line) throw new Error(`Missing required Zoho configuration: ${key}`);
    return line;
  });

  const keptLines = baseLines.filter(
    (line) => !requiredKeys.some((key) => line.startsWith(`${key}=`)),
  );
  while (keptLines.at(-1) === "") keptLines.pop();
  const content = [...keptLines, ...credentials].join("\n") + "\n";
  const temporaryPath = `${currentPath}.${randomUUID()}.tmp`;

  try {
    writeFileSync(temporaryPath, content, { encoding: "utf8", mode: 0o600, flag: "wx" });
    chmodSync(temporaryPath, 0o600);
    renameSync(temporaryPath, currentPath);
  } catch (error) {
    rmSync(temporaryPath, { force: true });
    throw error;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 4) throw new Error("Usage: node prepare-production-env.mjs <base.env> <current.env>");
    prepareProductionEnv(process.argv[2], process.argv[3]);
    process.stdout.write("Production environment prepared.\n");
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  }
}
