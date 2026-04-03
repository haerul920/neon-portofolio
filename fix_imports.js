const fs = require("fs");
const path = require("path");

const dir = "d:/big project/project/app/components/ui";

function fixImports(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const newContent = content.replace(/from "([^"]+)@[\d\.]+"/g, 'from "$1"');

  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, "utf8");
    console.log(`Fixed ${filePath}`);
  }
}

function traverseDir(directory) {
  const files = fs.readdirSync(directory);
  for (const file of files) {
    const fullPath = path.join(directory, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverseDir(fullPath);
    } else if (fullPath.endsWith(".tsx") || fullPath.endsWith(".ts")) {
      fixImports(fullPath);
    }
  }
}

traverseDir(dir);
