import fs from "node:fs"
import readline from "node:readline"

const mapper = [
  {
    folder: "images",
    extensions: [".png"]
  },
  {
    folder: "documents",
    extensions: [".pdf"]
  },
]

const rl = readline.createInterface({input: process.stdin, output: process.stdout})

rl.question("Digite o diretório que deseja organizar: ", (target) => {
  process.chdir(target)
  
  const files = fs.readdirSync("./")
  const imagesExtensions = mapper[0].extensions
  const documentsExtensions = mapper[1].extensions
  let imagesCounter = 0
  let documentsCounter = 0

  files.forEach((file) => {
    const last = file.lastIndexOf(".")
    const extension = file.slice(last)
    const fileMap = mapper.find((item) => item.extensions.includes(extension))    
    
    if (!fileMap) {
      return
    }

    if (imagesExtensions.includes(extension)) {
      imagesCounter = imagesCounter + 1
    }

    if (documentsExtensions.includes(extension)) {
      documentsCounter = documentsCounter + 1
    }

    const files = fs.readdirSync(`./${fileMap.folder}`);

    if (!files) {
      fs.mkdirSync(`./${fileMap.folder}`)
    }

    fs.renameSync(`./${file}`, `./${fileMap.folder}/${file}`)
  })

  const total = imagesCounter + documentsCounter
  const filesWordSingularOrPlural = total > 1 ? "arquivos" : "arquivo"
  const orderingWordSingularOrPlural = total > 1 ? "organizados" : "organizado"

  console.log(`✅ ${total} ${filesWordSingularOrPlural} ${orderingWordSingularOrPlural}:`)
  console.log(`-> Imagens: ${imagesCounter}`)
  console.log(`-> Documentos: ${documentsCounter}`)

  process.exit()
})
