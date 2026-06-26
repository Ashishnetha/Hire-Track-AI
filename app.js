const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const cookieParser = require('cookie-parser');
const multer = require("multer");
const pdfParse = require("pdf-parse-fork");
const fs = require("fs");
const mongoose = require("mongoose");
const {protect} = require("./middleware/auth");

const{GoogleGenAI} = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey:"AIzaSyCAUvoYZtG613bpijilVlztqhWXhCWijsw"
})

const storage = multer.diskStorage({
    destination:(req,file,cb) => {
        cb(null,"/uploads")
    },
    filename: (req,file,cb) => {
        cb(null,Date.now() + "-" + file.originalname)
    }

});

const upload = multer({storage});


const applicationRoute = require("./routes/routes");
const authRoute = require("./routes/authRoute");

const app = express();

app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(express.static('public'));
app.use('/', authRoute);
app.use('/', applicationRoute);

app.get("/stream",protect, async(req,res) => {
    try {
        // Set headers for Server-Sent Events (SSE)
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');
        
        const stream = await ai.models.generateContentStream({
            model:"gemini-3.5-flash",
            contents:"Explain Node.js in detail"
        });
        
        for await(const chunk of stream) {
            // Send data in SSE format
            res.write(`data: ${chunk.text}\n\n`);
            console.log(chunk.text);
        } 
        res.end();
    } catch (error) {
        console.log(error);
        res.write(`data: Error: ${error.message}\n\n`);
        res.end();
    }
})

// Frontend endpoint to display streaming UI
app.get("/stream-ui",protect, (req,res) => {
    res.render('stream');
})

mongoose.connect("mongodb://Ashish:Ashishnetha@ac-qbynybp-shard-00-00.oii8ccr.mongodb.net:27017,ac-qbynybp-shard-00-01.oii8ccr.mongodb.net:27017,ac-qbynybp-shard-00-02.oii8ccr.mongodb.net:27017/application?ssl=true&replicaSet=atlas-qo3h9n-shard-0&authSource=admin&appName=Cluster0")
.then(result => {
  app.listen(3000);
})
.catch(err => {
  console.log(err);
})