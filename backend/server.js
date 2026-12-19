
const uri = "";
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = 5000;
const SECRET_KEY = process.env.JWT_SECRET;
if (!SECRET_KEY || SECRET_KEY.length < 32) {
  throw new Error("JWT_SECRET must be set to at least 32 characters");
}

// Middleware
const allowedOrigins = (process.env.CORS_ORIGINS || "").split(",").map((o) => o.trim()).filter(Boolean);
app.use(cors({ origin: allowedOrigins }));
app.use(bodyParser.json());

// MongoDB Bağlantısı (Güncelleme)
mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Kullanıcı Şeması
const User = mongoose.model(
  "User",
  new mongoose.Schema({
    username: { type: String, unique: true },
    password: String,
  })
);

// Register Route
app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  if (typeof username !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Geçersiz giriş verileri!" });
  }

  const newUser = new User({ username, password });

  try {
    await newUser.save();
    res.json({ message: "Kayıt başarılı!" });
  } catch (error) {
    res.status(400).json({ message: "Kullanıcı zaten var!" });
  }
});

// Login Route
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

 /*  if (typeof username !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Geçersiz giriş verileri!" });
  } */

  const user = await User.findOne({ username, password });

  if (!user) {
    return res.status(401).json({ message: "Giriş başarısız!" });
  }

  const token = jwt.sign({ id: user._id }, SECRET_KEY, { expiresIn: "1h" });
  res.json({ message: "Giriş başarılı!", token });
});

// Korunan Route
app.get("/protected", (req, res) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({ message: "Token gerekli!" });
  }

  jwt.verify(token, SECRET_KEY, async (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Yetkisiz erişim!" });
    }

    const user = await User.findById(decoded.id).select("username");
    if (!user) {
      return res.status(404).json({ message: "Kullanıcı bulunamadı!" });
    }

    res.json({
      message: "Korunan Sayfaya Hoşgeldiniz!",
      username: user.username,
    });
  });
});

app.use("/notes", require("./routes/notes"));
app.use("/files", require("./routes/files"));
app.use("/reset", require("./routes/reset"));
app.use("/comments", require("./routes/comments"));
app.use("/bookmarks", require("./routes/bookmarks"));
app.use("/avatars", require("./routes/avatars"));
app.use("/verify", require("./routes/verify"));
app.use("/tags", require("./routes/tags"));

// Sunucu Başlat
app.listen(PORT, () => console.log(`Sunucu ${PORT} portunda çalışıyor`));
