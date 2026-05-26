const express = require('express');
const app = express();
const port = 3000;

const recipes = []

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index')
});

app.get('/add', (req, res) => {
  res.render('add');
});

app.post('/add', (req, res) => {
  recipes.push(req.body);
  res.redirect('/recipes');
});

app.get('/recipes', (req, res) => {
  res.render('recipes', { recipes: recipes });
});

app.get('/recipes/view/:id', (req, res) => {
  const id = req.params.id;
  const recipe = recipes[id];
  if (recipe) {
    res.render('details', { recipe: recipe, id: id });
  } else {
    res.status(404).send('Recipe not found');
  }
});

app.get('/recipes/delete/:id', (req, res) => {
  const id = req.params.id;
  if (recipes[id]) {
    recipes.splice(id, 1);
  }
  res.redirect('/recipes');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
