const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
   
    if (req.url === "/") {
        fs.readFile("./net.html", "utf-8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                console.log(err);
                res.end("Internal Server Error");
            } else {
                res.writeHead(200, { "Content-Type": "text/html" });
                res.write(data);
                res.end();
            }
        });
    } 
   
    else if (req.url === "/net.css") {
        fs.readFile("./net.css", "utf-8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                console.log(err);
                res.end("Internal Server Error");
            } else {
                res.writeHead(200, { "Content-Type": "text/css" });
                res.write(data);
                res.end();
            }
        });
    } 
    
    else if (req.url === "/net.js") {
        fs.readFile("./net.js", "utf-8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                console.log(err);
                res.end("Internal Server Error");
            } else {
                res.writeHead(200, { "Content-Type": "text/javascript" });
                res.write(data);
                res.end();
            }
        });
    } 
   
    else if (req.url === "/sigin.html") {
        fs.readFile("./sigin.html", "utf-8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                console.log(err);
                res.end("Internal Server Error");
            } else {
                res.writeHead(200, { "Content-Type": "text/html" });
                res.write(data);
                res.end();
            }
        });
    } 
   
    else if (req.url === "/sigin.css") {
        fs.readFile("./sigin.css", "utf-8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                console.log(err);
                res.end("Internal Server Error");
            } else {
                res.writeHead(200, { "Content-Type": "text/css" });
                res.write(data);
                res.end();
            }
        });
    } 
   
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found");
    }
});

server.listen(7000, () => {
    console.log("Server is listening on port 7000");
});
