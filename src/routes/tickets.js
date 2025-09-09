import { create } from "../controllers/tickets/create.js"
import { deleteTicket } from "../controllers/tickets/delete.js"
import { index } from "../controllers/tickets/index.js"
import { update } from "../controllers/tickets/update.js"
import { updateStatus } from "../controllers/tickets/updateStatus.js"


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
    },
    {
        method: "PUT",
        path: "/tickets/:id",
        // aqui passado a função update que foi criada no controller
        controller: update,      
    },
    {
        method: "PATCH",
        path: "/tickets/:id/close",
        // aqui passado a função updateStatus que foi criada no controller
        controller: updateStatus,      
    },
    {
        method: "DELETE",
        path: "/tickets/:id",
        // aqui passado a função updateStatus que foi criada no controller
        controller: deleteTicket,      
    }
]