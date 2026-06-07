const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://localhost:27017/Quotesdb",);
const quoteSchema = new mongoose.Schema({
  text: String,
  author: String,
});
const Quote = mongoose.model("Quote", quoteSchema);
app.get("/quotes/random", async (req, res) => {
  const count = await Quote.countDocuments();
  const random = Math.floor(Math.random() * count);
  const quote = await Quote.findOne().skip(random);
  res.json(quote);
});
app.post("/quotes", async (req, res) => {
  const { text, author } = req.body;
  const newQuote = new Quote({ text, author });
  await newQuote.save();
  res.json({ message: "Quote added successfully!" });
});
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
