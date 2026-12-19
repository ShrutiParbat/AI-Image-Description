const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenAI} = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey : process.env.GEMINI_API_KEY,
});

const multer = require("multer");
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5*1024*1024
    },
    fileFilter: (req,file,cb)=> {
        if(file.mimetype.startsWith("image/")){
            cb(null, true);
        }else{
            cb(new Error("Only image files are allowed!"));
        }
    }
});

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Ai Image Description Api is running!");
});

app.post("/api/describe",upload.single("image"),async(req,res) => {
    try{
        if(!req.file){
        return res.status(400).json({
            message:"Please upload an image"
        });
    }
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
         contents:[
             {
                 inlineData:{
                     data: req.file.buffer.toString("base64"),
                      mimeType:req.file.mimetype,
                 },
             },
             {
                 text:"Describe this image in simple english with useful details",
             },
         ],
    });
    res.status(200).json({
            message:"Description genrated sucessfully!",
            description:response.text,});
    }catch(error){
            console.error("Gemini API Error:",error.message);
            res.status(500).json({
                message:"Failed to genrate image description.",
        });
    }
});
const PORT = 5000;

app.listen(PORT,() => {
    console.log(`Server running on port ${PORT}`);
});