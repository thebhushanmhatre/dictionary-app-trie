const express = require('express');
const app = express();
const port = 3000;
const { loadData, findMeaning } = require('./loadData');

app.get('/search/:word', (req, res) => {
  const searchTerm = req.params.word;
  const meaning = findMeaning(searchTerm);

  res.send({ data: meaning }).header('Access-Control-Allow-Origin', '*');
});

app.listen(port, () => {
  loadData();
  console.log(`Example app listening on port ${port}`);
});
