const http = require("http")

const serve = http.createServer((req , res) => {
    res.writeHead(200 , {
        "Content-Type" : "Application/json",
    });
})

res.end(
    Json.stringify({
        id : 1,
        name : "Laptop"
    }),
)