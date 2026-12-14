
const express = require("express");
const { MongoClient } = require("mongodb");
const bcrypt = require("bcryptjs");
const path = require("path");

const app = express();

const PORT = 3030;

// Middleware
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

// MongoDB connection
const MONGO_URL = "mongodb://admin:admin_password@localhost:27017";

const client = new MongoClient(MONGO_URL);

// GET all users
app.get("/getUsers", async (req, res) => {

    try {

        await client.connect();

        console.log("Connected successfully to server");

        const db = client.db("my-sample-db");

        const data = await db.collection("users")
            .find({})
            .toArray();

        client.close();

        res.send(data);

    } catch (error) {

        console.log(error);

        res.status(500).send("Error fetching users");

    }

});

// POST new user
app.post("/signup", async (req, res) => {

    try {

        const { email, username, password } = req.body;

        // Check empty fields
        if (!email || !username || !password) {

            return res.status(400).send({
                message: "All fields are required!"
            });

        }

        // Check password length
        if (password.length < 6) {

            return res.status(400).send({
                message: "Password must contain at least 6 characters!"
            });

        }

        await client.connect();

        console.log("Connected successfully to server");

        const db = client.db("my-sample-db");

        // Check existing email
        const existingUser = await db.collection("users")
            .findOne({
                email: email.trim().toLowerCase()
            });

        if (existingUser) {

            return res.status(409).send({
                message: "Email already registered!"
            });

        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = {

            email: email.trim().toLowerCase(),
            username: username.trim(),
            password: hashedPassword

        };

        // Insert user into MongoDB
        const data = await db.collection("users").insertOne(newUser);

        res.status(201).send({

            message: "Registration Successful!",
            userId: data.insertedId

        });

    } catch (error) {

        console.log(error);

        res.status(500).send({
            message: "Server Error!"
        });

    }

});

// Start server
app.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

});
