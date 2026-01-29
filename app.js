const express = require("express");
const { engine } = require("express-handlebars");
const app = express();
const port = process.env.PORT || 3000;

const router = require("./routes/index");

app.engine("handlebars", engine({ defaultLayout: "main" }));
app.set("view engine", "handlebars");

app.use(express.static(__dirname + "/public"));

router.route(app);

app.use((req, res) => {
  res.status(404).render("404EXAMPLE404");
});

app.listen(port, () => {
  console.log(
    `Express started on http://localhost:${port}; press Ctrl-C to terminate.`
  );
});