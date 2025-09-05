import { create } from "../controllers/tickets/create.js"
import { index } from "../controllers/tickets/index.js"


export const tickets = [
    {
        method: "POST",
        path: "/tickets",
        // aqui passado a função create que foi criada no controller
        controller: create,      
    },
    {
        method: "GET",
        path: "/tickets",
        // aqui passado a função index que foi criada no controller
        controller: index,      
    }
]