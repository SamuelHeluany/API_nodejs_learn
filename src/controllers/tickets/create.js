// usar UUID, node tem uma propriedade dele mesmo de gerar
import { randomUUID } from "node:crypto"

// Entre chaves pode passar os parametros em qualquer ordem
export function create({ req, res}) {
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
    return res.end(JSON.stringify(ticket))
}   