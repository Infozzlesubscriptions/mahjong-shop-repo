const mammoth = require("mammoth");
const fs = require("fs");
const path = require("path");

const input = path.join(process.cwd(), "public", "playdays-source.docx");
const output = path.join(process.cwd(), "public", "playdays-source.txt");

mammoth
  .extractRawText({ path: input })
  .then((result) => {
    fs.writeFileSync(output, result.value);
    console.log("Extracted to", output);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
