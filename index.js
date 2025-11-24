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

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question("Digite o diretório que deseja organizar: ", (target) => {
  process.chdir(target);

  const files = fs.readdirSync("./");
  const imagesExtensions = mapper[0].extensions;
  const documentsExtensions = mapper[1].extensions;
  let imagesCounter = 0;
  let documentsCounter = 0;

  files.forEach((file, index) => {
    const last = file.lastIndexOf(".");
    const extension = file.slice(last);
    const fileMap = mapper.find((item) => item.extensions.includes(extension));

    if (!fileMap) return;

    if (imagesExtensions.includes(extension)) {
      imagesCounter = imagesCounter + 1;
    }

    if (documentsExtensions.includes(extension)) {
      documentsCounter = documentsCounter + 1;
    }

    fs.readdir(`./${fileMap.folder}`, (err, _) => {
      if (err) {
        fs.mkdirSync(`./${fileMap.folder}`, { recursive: true });
      }

      fs.renameSync(`./${file}`, `./${fileMap.folder}/${file}`);

      const isLastFile = files.length - 1 === index;

      if (isLastFile) {
        const total = imagesCounter + documentsCounter;
        const filesWordSingularOrPlural = total > 1 ? "arquivos" : "arquivo";
        const orderingWordSingularOrPlural = total > 1 ? "organizados" : "organizado";

        console.log(`✅ ${total} ${filesWordSingularOrPlural} ${orderingWordSingularOrPlural}:`);
        console.log(`-> Imagens: ${imagesCounter}`);
        console.log(`-> Documentos: ${documentsCounter}`);

        process.exit();
      }
    });
  });
});
