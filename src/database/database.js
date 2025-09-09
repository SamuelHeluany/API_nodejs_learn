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
    // o insert recebe a tabela e os dados que vão ser inseridos
    insert(table, data) {
        // usa o metodo isArray(se é array) e verifica se existe a tabela
        // dentro do database, ele devolve verdadeiro
        if (Array.isArray(this.#database[table])) {
            // ele insere os dados(data) dentro da tabela que está dentro
            // do database
            this.#database[table].push(data)
        } else {
            // Se não existe nada dentro do db, passa o data pra tabela 
            // porque será o primeiro e único dado passado a tabela do db
            this.#database[table] = [data]
        }
        // passa o perist para persistir e salvar os dados que cadastrou
        this.#persist()
    }

    select(table, filters) {
        let data = this.#database[table] ?? []

        if (filters) {
            data = data.filter((row) => {
                return Object.entries(filters).some(([key, value]) => {
                    return row[key].toLowerCase().includes(value.toLowerCase())
                })
            })
        }
        return data
    }

    // update recebe tabela, id e conteudo
    update(table, id, data) {
        // aqui compara se o id do database é o mesmo passado na URL
        const rowIndex = this.#database[table].findIndex((row) =>
            row.id === id
        )
        // Caso não existir o id passado, retorna -1.. por isso a codição
        // > -1
        if(rowIndex > -1) {
            // se for > -1 pega a tabela e o id
            this.#database[table][rowIndex] = {
                // passa a tabela e o id atual
                ...this.#database[table][rowIndex],
                // e o data sobrescreve o data atual
                ...data
            }
            
        // passa o perist para persistir e salvar os dados que atualizou
            this.#persist()
        }
    }

    delete(table, id) {
        const rowIndex = this.#database[table].findIndex((row) => row.id === id)

        if(rowIndex > -1) {
            this.#database[table].splice(rowIndex, 1)
            this.#persist()
        }
    }
}
