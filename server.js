//npm init
// instalar a bibliote express
//npm i express
//"type": "module",
import express, { request, response } from 'express'
const app = express()

app.get('/users', (request, response)=>{
    response.send('Olá Mundo');
})
app.listen(3000)