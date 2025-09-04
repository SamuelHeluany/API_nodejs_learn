export async function jsonHandler(req,res) {
    // cria array de buffers
    const buffers = []
    // Pega cada pedaço e insere dentro do array buffers
    for await (const chunk of request) { 
        buffers.push = (chunk)
    }

    try {
        // Pega todos os pedaços e monta eles dentro do req.body
        req.body = JSON.parse(Buffer.concat(buffers).toString())
    } catch (error) {
        // Se der erro, retornar o body vazio
        req.body = null
    }

    // Formato do conteudo
    res.setHeader("Content-Type", "application/json")
}