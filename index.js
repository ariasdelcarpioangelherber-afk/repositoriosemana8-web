require('dotenv').config()
const http= require('http')

function requestController(req, res){
    console.log('Bienvenidos al curso')
    
    // Código para mostrar la vista en el navegador
    res.writeHead(200, {'Content-Type': 'text/html'})
    res.write('<h1>Bienvenidos al curso - Vista Renderizada</h1>')
    res.end()
}

const server=http.createServer(requestController)

const PORT=process.env.PORT

server.listen(PORT, function(){
    console.log("Aplicacion corriendo en: " + PORT)
})