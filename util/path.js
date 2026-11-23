const path = require("path");

//const absolutePath = path.dirname(process.mainModule.filename);

const absolutePath = path.dirname(require.main.filename);
module.exports = absolutePath;
