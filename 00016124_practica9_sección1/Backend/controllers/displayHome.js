export const displayHome = (request, response) => { 
    response.status(200).send({status:true, message:'Bienvenido a la API de gestión de usuarios'})
}