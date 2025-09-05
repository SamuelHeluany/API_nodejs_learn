// Importa o fs (filesystem), adiciona o node: para informar que é do node
import fs from "node:fs/promises"
// Cria o arquivo JSON passando o nome do arquivo e onde vai ser criado
const DATABASE_PATH = new URL("db.json", import.meta.url)

export class Database {
    // Passa o database com a # para ficar privado
    #database = {}
    // Cria o construtor que vai ser executado toda vez que for instanciada
    constructor() {
        // fs para ler o arquivo passando o endereço e o encondig
        fs.readFile(DATABASE_PATH, "utf8")
        // depois que der tudo certo, recupera os dados pelo data,
        // pega os dados e converte de texto para json passando o conteudo
        // para o banco de dados
        .then((data) => {
                this.#database = JSON.parse(data)
                // Se não conseguir ler, provavelmente ele n existe e passa
                // o persist()
            }).catch(() => {
                this.#persist()
             })
    }
    // esse metodo escreve o arquivo e passa o endereço e converte o JSON
    // pra texto e passa para o banco
    #persist() {
        fs.writeFile(DATABASE_PATH, JSON.stringify(this.#database))
    }
}