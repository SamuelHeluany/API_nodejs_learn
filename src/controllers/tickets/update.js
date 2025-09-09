export function update({ req, res, database }) {
    // pega o id dos parametros
    const { id } = req.params
    // pega equipamento e a desc do corpo da req
    const { equipament, description } = req.body

    // pega a tabela e o id selecionado, e atualiza equipamento e desc e
    // adiciona a nova data de update
    database.update("tickets", id, {
        equipament,
        description,
        updated_at: new Date(),
    })

   return res.end()
}
