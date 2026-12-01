import http from "node:http";
const server = http.createServer((req, res) => {
    console.log(req);
//       url: '/',
//   method: 'GET',
    // GET BOOK 
    if(req.method === "GET" && req.url === "/books"){
        console.log("I am in book house");
        
    }

//   res.writeHead(200, {
//     "content-type": "application/json",
//   });
//   res.end(
//     JSON.stringify({
//       data: "Hello World!",
//     }),
//   );
});

server.listen(8000, () => {
  console.log("Server Running on Port 8000");
});
