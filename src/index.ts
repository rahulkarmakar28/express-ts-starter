const fs = require("fs-extra");
const path = require("node:path");
const { execSync } = require("child_process");

const projectName = process.argv[2];

if (!projectName) {
    console.log("Please provide project name");
    process.exit(1);
}

const targetPath = path.join(process.cwd(), projectName);

if (fs.existsSync(targetPath)) {
    console.log("Folder already exists");
    process.exit(1);
}

console.log("Creating project...");

fs.copySync(path.join(__dirname, "../template"), targetPath);

console.log("Installing dependencies...");


execSync("npm install", { cwd: targetPath, stdio: "inherit" });

console.log("Project ready!");
console.log(`
cd ${projectName}
npm run dev
`);