// Please do not change the prewritten code

import http from "http";
import fs from "fs";

const server = http.createServer((req, res) => {
  //  Write your code here
   if(req.method === 'POST'){
     let body = '';
        //in nodeJs on is used to listen for events, whereas in JS browser addEventListener is used to listen for events.
        req.on('data', (chunk) => {
            body += chunk.toString(); //convert buffer to string and append to body
        });
        //now how do we know that all the data has been received? by listening to 'end' event
        req.on('end', ()=>{
            //console.log('Received data:', body);
            //res.end('Data received successfully');

            //3. Parse the request body (assuming JSON):
            const data = JSON.parse(body);

            //4. Append the data to "data.txt" synchronously:
            fs.appendFileSync("data.txt", JSON.stringify(data) + "\n");

            //5. Read and print the file content on server terminal:
            const fileContent = fs.readFileSync("data.txt", "utf-8");
            console.log(fileContent);

            //6. Send a response to the client:
            res.end("Data received successfully");
      });
   }else {
      res.end("Only POST requests are allowed");
   }
});

export default server;
