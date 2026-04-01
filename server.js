require("dotenv").config();

const express = require("express");
const { google } = require("googleapis");

const app = express();
app.use(express.json());

/* ✅ ROOT ROUTE (wake ke liye) */
app.get("/", (req, res) => {
  res.send("Server is running 💀");
});

/* 🔐 ENV variables */
const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const REDIRECT_URI = "http://localhost";
const REFRESH_TOKEN = process.env.REFRESH_TOKEN;
const BLOG_ID = process.env.BLOG_ID;

const auth = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI
);

auth.setCredentials({
  refresh_token: REFRESH_TOKEN
});

const blogger = google.blogger({
  version: "v3",
  auth
});

/* ✅ MAIN ROUTE (sirf 1 baar) */
app.post("/run", async (req, res) => {
  try {
    const content = req.body.content || "Test content";
    const url = req.body.url || "https://example.com";

    const response = await blogger.posts.insert({
      blogId: BLOG_ID,
      requestBody: {
        title: "🔥 Auto Post",
        content: `<p>${content}</p><p><a href="${url}">Read more</a></p>`
      }
    });

    res.json({ success: true, id: response.data.id });

  } catch (err) {
    console.error(err);
    res.json({ error: err.message });
  }
});

/* ✅ SERVER START */
app.listen(3000, () => {
  console.log("🔥 Server running on port 3000");
});