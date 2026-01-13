const http = require("http")
const fs = require("fs")
const path = require("path")

http.createServer((req, res) => {

    if (req.url === "/") {
        const filepath = path.join(__dirname, "index.html")
        fs.readFile(filepath, (error, data) => {
            res.writeHead(200, {'content-type': 'text/html'})
            res.write(data)
            res.end()
        })
    }

    else if (req.url === "/about") {
        const filepath = path.join(__dirname, "index.html")
        fs.readFile(filepath, (error, data) => {
            res.writeHead(200, {'content-type': 'text/html'})
            res.write(data)
            res.end()
        })
    }

    else if (req.url === "/skills") {
        const filepath = path.join(__dirname, "index.html")
        fs.readFile(filepath, (error, data) => {
            res.writeHead(200, {'content-type': 'text/html'})
            res.write(data)
            res.end()
        })
    }

    else if (req.url === "/projects") {
        const filepath = path.join(__dirname, "index.html")
        fs.readFile(filepath, (error, data) => {
            res.writeHead(200, {'content-type': 'text/html'})
            res.write(data)
            res.end()
        })
    }

    else if (req.url === "/contact") {
        const filepath = path.join(__dirname, "index.html")
        fs.readFile(filepath, (error, data) => {
            res.writeHead(200, {'content-type': 'text/html'})
            res.write(data)
            res.end()
        })
    }

    else if (req.url === "/style.css") {
        const filepath = path.join(__dirname, "style.css")
        fs.readFile(filepath, (error, data) => {
            res.writeHead(200, {'content-type': 'text/css'})
            res.write(data)
            res.end()
        })
    }

    else if (req.url === "/script.js") {
        const filepath = path.join(__dirname, "script.js")
        fs.readFile(filepath, (error, data) => {
            res.writeHead(200, {'content-type': 'application/javascript'})
            res.write(data)
            res.end()
        })
    }

    else if (req.url === "/ganeshfinalphoto.png") {
        const filepath = path.join(__dirname, "ganeshfinalphoto.png")
        fs.readFile(filepath, (error, data) => {
            res.writeHead(200, {'content-type': 'image/png'})
            res.write(data)
            res.end()
        })
    }

    else if (req.url === "/homepageimg.png") {
        const filepath = path.join(__dirname, "homepageimg.png")
        fs.readFile(filepath, (error, data) => {
            res.writeHead(200, {'content-type': 'image/png'})
            res.write(data)
            res.end()
        })
    }

    else {
        res.writeHead(404, {'content-type': 'text/html'})
        res.write("<h1>404 - Page Not Found</h1>")
        res.end()
    }

}).listen(3000)

console.log("Server running on http://localhost:3000")
