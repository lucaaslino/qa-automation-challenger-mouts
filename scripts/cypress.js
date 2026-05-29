delete process.env.ELECTRON_RUN_AS_NODE;

const path = require("node:path");
const packagePath = require.resolve("cypress/package.json");
const cypressPackage = require(packagePath);

require(path.join(path.dirname(packagePath), cypressPackage.bin.cypress));
