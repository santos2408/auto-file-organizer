import fs from "node:fs";
import readline from "node:readline";
import { getFileMapper } from "./utils/file-mapper.js";

const displayReport = (items) => {
  const total =
    items.imagesCounter +
    items.documentsCounter +
    items.audiosCounter +
    items.videosCounter +
    items.othersCounter;
  const filesWordSingularOrPlural = total > 1 ? "arquivos" : "arquivo";
  const orderingWordSingularOrPlural = total > 1 ? "organizados" : "organizado";

  console.log(`✅ ${total} ${filesWordSingularOrPlural} ${orderingWordSingularOrPlural}:`);
  console.log(`   -> Imagens: ${items.imagesCounter}`);
  console.log(`   -> Documentos: ${items.documentsCounter}`);
  console.log(`   -> Audios: ${items.audiosCounter}`);
  console.log(`   -> Videos: ${items.videosCounter}`);
  console.log(`   -> Outros: ${items.othersCounter}`);
};

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question("Digite o diretório que deseja organizar: ", (target) => {
  process.chdir(target);

  const files = fs.readdirSync("./");

  let imagesCounter = 0;
  let documentsCounter = 0;
  let audiosCounter = 0;
  let videosCounter = 0;
  let othersCounter = 0;

  for (const file of files) {
    const index = files.indexOf(file);
    const last = file.lastIndexOf(".");
    const extension = file.slice(last);
    const isLastFile = files.length - 1 === index;
    const mapper = getFileMapper(extension);

    if (!mapper) {
      const folderExists = fs.existsSync("./others");

      if (!folderExists) {
        fs.mkdirSync("./others");
      }

      fs.renameSync(`./${file}`, `./others/${file}`);
      othersCounter = othersCounter + 1;
    }

    if (mapper) {
      switch (mapper.type) {
        case "image":
          imagesCounter = imagesCounter + 1;
          break;
        case "audio":
          audiosCounter = audiosCounter + 1;
          break;
        case "video":
          videosCounter = videosCounter + 1;
          break;
        case "document":
          documentsCounter = documentsCounter + 1;
          break;
      }
    }

    if (!mapper) continue;
    const folderExists = fs.existsSync(`./${mapper.folder}`);

    if (!folderExists) {
      fs.mkdirSync(`./${mapper.folder}`);
    }

    fs.renameSync(`./${file}`, `./${mapper.folder}/${file}`);

    if (isLastFile) {
      displayReport({
        imagesCounter,
        documentsCounter,
        audiosCounter,
        videosCounter,
        othersCounter,
      });
      process.exit(0);
    }
  }
});
