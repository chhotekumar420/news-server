const express = require("express");
const cors = require("cors");
const Parser = require("rss-parser");

const app = express();
const parser = new Parser();
app.use(cors());

app.get("/", (req, res) => {
  res.send("SERVER IS WORKING");
});

app.get("/news", async (req, res) => {
  try {
    const feed = await parser.parseURL(
      "https://news.google.com/rss/search?q=real+estate+india&hl=en-IN&gl=IN&ceid=IN:en"
    );

    const news = feed.items.slice(0, 6).map(item => ({
      title: item.title,
      link: item.link,
      date: item.pubDate || "",
      image:
        "https://source.unsplash.com/400x250/?real-estate,building,house"
    }));

    res.json(news);
  } catch (err) {
    res.status(500).json({ error: "News fetch failed" });
  }
});

// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log("✅ Server running on http://localhost:" + PORT);
// });
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
