let http = require("http");
let fs = require("fs");
let path = require("path");
let nameuser;
const server = http.createServer((req, res) => {
    if (req.url == "/") {
        fs.readFile("./signInOut.html", "utf-8", (err, data) => {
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
    } else if (req.url == "/signInOut.css") {
        fs.readFile("./signInOut.css", "utf-8", (err, data) => {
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
    } else if (req.url == "/signInOut.js") {
        fs.readFile("./signInOut.js", "utf-8", (err, data) => {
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
    } else if (req.url == "/signin") {
        let body = "";
        req.on("data", chunk => {
            body += chunk.toString();
        });
        req.on("end", () => {
            let user = JSON.parse(body);
            fs.readFile("./palak.txt", "utf-8", (err, data) => {
                if (err) {
                    res.writeHead(500, { "Content-Type": "text/plain" });
                    console.log(err);
                    res.end("Internal Server Error");
                } else {
                    let users = data ? JSON.parse(data) : [];
                    users.push(user);
                    fs.writeFile("./palak.txt", JSON.stringify(users), err => {
                        if (err) {
                            res.writeHead(500, { "Content-Type": "text/plain" });
                            console.log(err);
                            res.end("Internal Server Error");
                        } else {
                            res.writeHead(200, { "Content-Type": "text/plain" });
                            res.end("Sign-up successful");
                        }
                    });
                }
            });
        });
    } else if (req.url == "/login") {
        let body = "";
        req.on("data", chunk => {
            body += chunk.toString();
        });
        req.on("end", () => {
            let loginUser = JSON.parse(body);
            fs.readFile("./palak.txt", "utf-8", (err, data) => {
                if (err) {
                    res.writeHead(500, { "Content-Type": "text/plain" });
                    console.log(err);
                    res.end("Internal Server Error");
                } else {
                    let users = data ? JSON.parse(data) : [];
                    let user = users.find(u => u.email === loginUser.email && u.password === loginUser.password);
                    if (user) {
                        res.writeHead(200, { "Content-Type": "application/json" });
                        res.end(JSON.stringify({ success: true, nameuser: user.name }));
                    } else {
                        res.writeHead(401, { "Content-Type": "application/json" });
                        res.end(JSON.stringify({ success: false }));
                    }
                }
            });
        });
    } else if (req.url == "/toDo.html") {
        fs.readFile("./toDo.html", "utf-8", (err, data) => {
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
    } else if (req.url == "/toDo.css") {
        fs.readFile("./toDo.css", "utf-8", (err, data) => {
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
    } else if (req.url == "/Toodo.js") {
        fs.readFile("./Toodo.js", "utf-8", (err, data) => {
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
    else if(req.url=="/route")
    {
        fs.readFile("./route.html", "utf-8", (err, data) => {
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
    else if(req.url=="/route.js")
    {
        fs.readFile("./route.js", "utf-8", (err, data) => {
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
    else if(req.url=="/extra.html")
    {
        fs.readFile("./toDo.html", "utf-8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                console.log(err);
                res.end("Internal Server Error");
            } else {
                res.writeHead(200, { "Content-Type": "text/javascript" });
                res.write(data);
                res.end(data);
            }
        });
    }
     else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not Found");
    }
});

server.listen(7000, () => {
    console.log("Server is listening on port 7000");
});


