require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");

const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const Character = require("./models/character");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log(err);
    });

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: "harry-potter",
        allowed_formats: ["jpg", "png", "jpeg"]
    }
});

const upload = multer({ storage });

const userSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String
});

const User = mongoose.model("User", userSchema);


const verifyToken = (req, res, next) => {
    const token = req.header("token");

    if (!token) {
        return res.status(401).json({
            message: "Access Denied"
        });
    }

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;
        next();
    }
    catch(err) {
        res.status(401).json({
            message: "Invalid Token"
        });
    }
};

app.post("/register", async (req, res) => {

    try {

        const { username, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if(existingUser){
            return res.status(400).json({
                message:"User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            username,
            email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: "User Registered"
        });

    } catch(err){
        res.status(500).json(err);
    }

});


app.post("/login", async (req,res)=>{

    try{

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if(!user){
            return res.status(404).json({
                message:"User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch){
            return res.status(400).json({
                message:"Wrong Password"
            });
        }

        const token = jwt.sign(
            {
                id:user._id
            },
            process.env.JWT_SECRET
        );

        res.json({
            token
        });

    }catch(err){
        res.status(500).json(err);
    }

});

app.post(
    "/characters",
    verifyToken,
    upload.single("image"),
    async (req,res)=>{
        try{

            const character = new Character({
                image: req.file.path,
                characterName: req.body.characterName,
                description: req.body.description,
                house: req.body.house,
                wand: req.body.wand,
                patronus: req.body.patronus
            });

            await character.save();

            res.status(201).json(character);

        }catch(err){
            res.status(500).json(err);
        }
    }
);


app.get("/characters", async(req,res)=>{

    try{

        const characters = await Character.find();

        res.json(characters);

    }catch(err){
        res.status(500).json(err);
    }

});

app.get("/characters/:id", async(req,res)=>{

    try{

        const character = await Character.findById(
            req.params.id
        );

        res.json(character);

    }catch(err){
        res.status(500).json(err);
    }

});

app.put(
    "/characters/:id",
    verifyToken,
    upload.single("image"),
    async(req,res)=>{

        try{

            const updateData = {
                characterName: req.body.characterName,
                description: req.body.description,
                house: req.body.house,
                wand: req.body.wand,
                patronus: req.body.patronus
            };

            if(req.file){
                updateData.image = req.file.path;
            }

            const updatedCharacter =
                await Character.findByIdAndUpdate(
                    req.params.id,
                    updateData,
                    { new:true }
                );

            res.json(updatedCharacter);

        }catch(err){
            res.status(500).json(err);
        }
    }
);


app.delete(
    "/characters/:id",
    verifyToken,
    async(req,res)=>{

        try{

            await Character.findByIdAndDelete(
                req.params.id
            );

            res.json({
                message:"Character Deleted"
            });

        }catch(err){
            res.status(500).json(err);
        }
    }
);
app.get("/users", async(req,res)=>{
    const users = await User.find();
    res.json(users);
});
app.listen(process.env.PORT, ()=>{
    console.log(
        "Server running on port 3000"
    );
});