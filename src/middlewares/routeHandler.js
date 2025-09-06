import { routes } from "../routes/index.js";
import { Database } from "../database/database.js";

// database instanciado para que todas as rotas usem a mesma ref e mesma instancia
const database = new Database()

export function routeHandler(req,res) {
    // Usa o routes para percorrer com o find para encontrar a rota
    const route = routes.find((route) => {
        // verifica se o metodo e o path la dentro estão de acordo
        return route.method === req.method && route.path.test(req.url)
    })

    if(route) {
        // se o metodo e o path estiverem ok, ele executa o controller
        // ** DEPOIS DE CRIAR O ARQUIVO database.js **
        // adicionar o database tambem no controller
        return route.controller({ req, res, database })
    }

    // Se não, retorna erro 404 NOT FOUND
    return res.writeHead(404).end()
}

