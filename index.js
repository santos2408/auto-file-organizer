import fs from "node:fs";
import readline from "node:readline";

const mapper = [
  {
    folder: "images",
    extensions: [
      ".jpg",
      ".jpeg",
      ".png",
      ".gif",
      ".bmp",
      ".webp",
      ".tiff",
      ".tif",
      ".svg",
      ".heic",
      ".heif",
      ".raw",
      ".psd",
      ".ico",
      ".avif",
    ],
  },
  {
    folder: "documents",
    extensions: [
      ".pdf",
      ".doc",
      ".docx",
      ".xls",
      ".xlsx",
      ".ppt",
      ".pptx",
      ".txt",
      ".rtf",
      ".odt",
      ".ods",
      ".odp",
      ".csv",
      ".md",
      ".epub",
      ".xls",
      ".xlsx",
      ".csv",
      ".ods",
      ".db",
      ".sqlite",
      ".sql",
    ],
  },
  {
    folder: "audios",
    extensions: [
      ".mp3",
      ".wav",
      ".aac",
      ".ogg",
      ".flac",
      ".m4a",
      ".wma",
      ".aiff",
      ".alac",
      ".mid",
      ".midi",
    ],
  },
  {
    folder: "videos",
    extensions: [
      ".mp4",
      ".mov",
      ".wmv",
      ".avi",
      ".mkv",
      ".flv",
      ".webm",
      ".mpeg",
      ".mpg",
      ".3gp",
      ".m4v",
    ],
  },
  {
    folder: "code",
    extensions: [
      ".js",
      ".ts",
      ".jsx",
      ".tsx",
      ".java",
      ".c",
      ".cpp",
      ".h",
      ".cs",
      ".py",
      ".rb",
      ".php",
      ".go",
      ".rs",
      ".swift",
      ".kt",
      ".html",
      ".css",
      ".scss",
      ".sass",
      ".sql",
      ".json",
      ".xml",
      ".yml",
      ".yaml",
    ],
  },
  {
    folder: "fonts",
    extensions: [".ttf", ".otf", ".woff", ".woff2", ".eot"],
  },
  {
    folder: "compressed",
    extensions: [".zip", ".rar", ".7z", ".tar", ".gz", ".tgz", ".bz2", ".xz"],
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
