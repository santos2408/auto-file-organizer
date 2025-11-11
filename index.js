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
  
  files.forEach((file) => {
    const last = file.lastIndexOf(".")
    const extension = file.slice(last)
    const folderName = mapper.find((item) => item.extensions.includes(extension)).folder

    fs.mkdirSync(`./${folderName}`)
    fs.renameSync(`./${file}`, `./${folderName}/${file}`)
  })

  const filesWordSingularOrPlural = files.length > 1 ? "arquivos" : "arquivo"
  const orderingWordSingularOrPlural = files.length > 1 ? "organizados" : "organizado"

  console.log(`✅ ${files.length} ${filesWordSingularOrPlural} ${orderingWordSingularOrPlural}:`)
  process.exit()
})
