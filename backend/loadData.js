const fs = require('fs');

const wordMap = {};
const wordList = [];

const charTree = {};

// {
//   a: {
//     a:
//     b:
//     meaning: '...'
//   }
// }

for (let i = 'a'.charCodeAt(); i <= 'z'.charCodeAt(); i++) {
  charTree[String.fromCharCode(i)] = {
    meaning: '',
  };
}

function loadData() {
  fs.readFile('./dictionary.csv', 'utf-8', (err, data) => {
    if (err) {
      console.log(err);
      // res.send(new Error('Something went wrong in reading the file'));
      return;
    }

    data.split('\n').forEach((row) => {
      const firstCommaIndex = row.indexOf(',');
      const word = row.slice(0, firstCommaIndex).toLowerCase();
      const meaning = row.slice(firstCommaIndex + 2);
      wordMap[word] = meaning;
      wordList.push(word);

      const wordChars = word.split('');
      let pointer = charTree;
      for (let i = 0; i < wordChars.length; i++) {
        let currChar = wordChars[i];
        if (!pointer[currChar]) {
          pointer[currChar] = {
            meaning: '',
          };
        }

        pointer = pointer[currChar];
      }

      pointer['meaning'] = meaning;
    });
  });
}

function findMeaning(word) {
  console.log('Searching for ', word);
  const wordChars = word.toLowerCase().split('');
  let pointer = charTree;

  for (let i = 0; i < wordChars.length; i++) {
    let currChar = wordChars[i];
    if (!pointer[currChar]) {
      return new Erro('Word is not a part of dictionary');
    }

    pointer = pointer[currChar];
  }

  

  console.log('pointer', pointer);

  return pointer.meaning;
}

module.exports = { loadData, findMeaning };
