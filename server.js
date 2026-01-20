require("dotenv").config();
const express = require("express");
const jwt = require("jsonwebtoken");
const path = require("path");
const auth = require("./controllers/authController");

const app = express();

app.use(express.json());
app.use(express.static("public"));

function authMiddleware(req, res, next) {
  const token = req.headers.authorization;
  if (!token) return res.sendStatus(403);

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.sendStatus(403);
    req.user = decoded;
    next();
  });
}

app.post("/register", auth.register);
app.post("/login", auth.login);
app.get("/protected", authMiddleware, auth.protected);

app.listen(process.env.PORT, () =>
  console.log(`Rodando em http://localhost:${process.env.PORT}`)
);
