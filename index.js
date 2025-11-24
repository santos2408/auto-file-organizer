import fs from "node:fs";
import readline from "node:readline";

const mapper = [
  {
    folder: "images",
    extensions: [".png", ".png", ".jpg", ".avif", ".jpeg", ".webp"],
  },
  {
    folder: "documents",
    extensions: [".pdf", ".docx", ".txt"],
  },
];

const displayReport = (items) => {
  const total = items.imagesCounter + items.documentsCounter;
  const filesWordSingularOrPlural = total > 1 ? "arquivos" : "arquivo";
  const orderingWordSingularOrPlural = total > 1 ? "organizados" : "organizado";

  console.log(`✅ ${total} ${filesWordSingularOrPlural} ${orderingWordSingularOrPlural}:`);
  console.log(`-> Imagens: ${items.imagesCounter}`);
  console.log(`-> Documentos: ${items.documentsCounter}`);
};

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question("Digite o diretório que deseja organizar: ", (target) => {
  process.chdir(target);

  const files = fs.readdirSync("./");
  const imagesExtensions = mapper[0].extensions;
  const documentsExtensions = mapper[1].extensions;
  let imagesCounter = 0;
  let documentsCounter = 0;
  let othersCounter = 0;

  for (const file of files) {
    const index = files.indexOf(file);
    const last = file.lastIndexOf(".");
    const extension = file.slice(last);
    const isLastFile = files.length - 1 === index;
    const fileMap = mapper.find((item) => item.extensions.includes(extension));

    if (!fileMap) {
      othersCounter = othersCounter + 1;

      if (!fs.existsSync("./others")) {
        fs.mkdirSync("./others");
      }

      fs.renameSync(`./${file}`, `./others/${file}`);

      if (isLastFile) {
        displayReport({ imagesCounter, documentsCounter, othersCounter });
        process.exit();
      }

      return;
    }

    if (imagesExtensions.includes(extension)) {
      imagesCounter = imagesCounter + 1;
    }

    if (documentsExtensions.includes(extension)) {
      documentsCounter = documentsCounter + 1;
    }

    if (!fs.existsSync(`./${fileMap.folder}`)) {
      fs.mkdirSync(`./${fileMap.folder}`);
    }

    fs.renameSync(`./${file}`, `./${fileMap.folder}/${file}`);

    if (isLastFile) {
      displayReport({ imagesCounter, documentsCounter, othersCounter });
      process.exit();
    }
  }
});
