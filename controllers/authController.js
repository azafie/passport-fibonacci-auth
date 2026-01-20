const jwt = require("jsonwebtoken");
const db = require("../db");
const { encrypt } = require("../cipher");

const K1 = Number(process.env.FIB_K1);
const K2 = Number(process.env.FIB_K2);

exports.register = (req, res) => {
  const { user, password } = req.body;
  const cipher = encrypt(password, K1, K2);

  db.run(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [user, cipher],
    err => {
      if (err) return res.status(400).json({ error: "Usuário já existe" });
      res.json({ success: true });
    }
  );
};

exports.login = (req, res) => {
  const { user, password } = req.body;
  const attempt = encrypt(password, K1, K2);

  db.get(
    "SELECT * FROM users WHERE username = ?",
    [user],
    (err, row) => {
      if (!row || row.password !== attempt)
        return res.status(401).json({ error: "Login inválido" });

      const token = jwt.sign(
        { user: row.username },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      res.json({ token });
    }
  );
};

exports.protected = (req, res) => {
  res.json({ message: `Acesso liberado para ${req.user.user}` });
};
