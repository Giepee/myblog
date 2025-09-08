import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  const heading = "Welcome to the world's most friendly blog! \n Kindly create your blog post below.";
  res.render("index.ejs", {
    head: heading,
  });
});

app.get("/create", (req, res) => {
  res.render("create.ejs");
});

const posts = [];
app.post("/submit", (req, res) => {
  const id = new Date();
  const dat = id.toDateString();
  const iden = Date.now();
  const tit = req.body.title;
  const art = req.body.article;
  posts.push({id: iden, date: dat, title: tit, article: art});
  res.redirect("/posts");
});

app.get("/posts", (req, res) => {
  res.render("post.ejs", {posts});
}); 

app.get("/edit/:id", (req, res) => {
  const postId = Number(req.params.id); 
  const post = posts.find(p => p.id === postId);

  if (post) {
    res.render("edit.ejs", { post });
  } else {
    res.status(404).send("Post not found");
  }
});

app.post("/edit/:id", (req, res) => {
  const postId = Number(req.params.id);
  const postIndex = posts.findIndex(p => p.id === postId);

  if (postIndex != -1) {
    posts[postIndex].title = req.body.title;
    posts[postIndex].article = req.body.article;
    res.redirect("/posts");
  } else {
    res.status(404).send("Post not found");
  }
});

app.post("/delete/:id", (req, res) => {
  const postId = Number(req.params.id);
  const postIndex = posts.findIndex(p => p.id === postId);

  if (postIndex !== -1) {
    posts.splice(postIndex, 1);
    res.redirect("/posts");
  } else {
    res.status(404).send("Post not found");
  } 
});

app.put("/submit", (req, res) => {

});

app.patch("/submit", (req, res) => {

});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});