#!/usr/bin/env node

import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";
import { mkdirSync, existsSync } from "fs";
import { green, cyan, red, yellow } from "kolorist";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function copyDir(srcDir, destDir) {
  if (!existsSync(destDir)) {
    mkdirSync(destDir, { recursive: true });
  }

  const entries = fs.readdirSync(srcDir, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function main() {
  const targetDir = process.argv[2] || "my-app";
  const root = path.resolve(process.cwd(), targetDir);

  if (existsSync(root) && fs.readdirSync(root).length > 0) {
    console.log(
      red(
        `\nDirectory '${targetDir}' already exists and is not empty. Aborting.\n`
      )
    );
    process.exit(1);
  }

  const templateDir = path.resolve(__dirname, "../template");

  if (!existsSync(templateDir)) {
    console.log(
      red(
        "Template directory not found. Something is wrong with the package installation."
      )
    );
    process.exit(1);
  }

  console.log(
    cyan(`\nCreating Next + Tailwind + Redux Toolkit app in ${targetDir}...\n`)
  );

  copyDir(templateDir, root);

  // Update package.json name
  const pkgPath = path.join(root, "package.json");
  if (existsSync(pkgPath)) {
    try {
      const pkgRaw = fs.readFileSync(pkgPath, "utf8");
      const pkg = JSON.parse(pkgRaw);
      pkg.name = targetDir;
      fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
    } catch (e) {
      console.log(yellow("Warning: could not update package.json name."));
    }
  }

  console.log(green("\nSuccess! Project created.\n"));
  console.log("Next steps:");
  console.log(`  cd ${targetDir}`);
  console.log("  npm install");
  console.log("  npm run dev");
  console.log("\nHappy hacking!");
}

main();
