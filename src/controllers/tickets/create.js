// usar UUID, node tem uma propriedade dele mesmo de gerar
import { randomUUID } from "node:crypto"

// Entre chaves pode passar os parametros em qualquer ordem
// ** DEPOIS DE CRIAR O dabase.js **, passa o database para a função
export function create({ req, res, database}) {
    // desestrutura a requsição do body
    const { equipament, description, user_name } = req.body

    // Cria o objeto ticket que vai receber as informações passadas
    // tanto pela api quanto pelo usuario
    const ticket = {
        id: randomUUID(),
        equipament,
        description,
        user_name,
        status: "open",
        created_at: new Date(),
        updated_at: new Date(),
    }
    // Aqui insere no database, passando o nome da tabela e o ticket
    database.insert("tickets", ticket)
    // resposta com cod 201
    return res.writeHead(201).end(JSON.stringify(ticket))
}   