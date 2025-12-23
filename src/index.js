/* eslint-disable array-callback-return */
/* eslint-disable arrow-body-style */
const { books } = require('../data/library');

// Requisito 1
const fantasyOrScienceFiction = () => {
  return books.filter((book) => {
    return book.genre === 'Fantasia' || book.genre === 'Ficção Científica';
  });
};

// Requisito 2
const oldBooksOrdered = (year) => {
  return books.filter((book) => {
    const age = year - book.releaseYear;
    return age > 60;
  }).sort((a, b) => {
    return a.releaseYear - b.releaseYear;
  });
};

// Requisito 3
const booksByAuthorBirthYear = (birthYear) => books.filter((book) => {
  return book.author.birthYear === birthYear;
}).map((book) => book.name);

// Requisito 4
const fantasyOrScienceFictionAuthors = () => {
  return books.filter((book) => {
    return book.genre === 'Fantasia' || book.genre === 'Ficção Científica';
  }).map((book) => book.author.name).sort((a, b) => {
    return a.localeCompare(b);
  });
};

// Requisito 5
const oldBooks = (year) => {
  return books.filter((book) => {
    const age = year - book.releaseYear;
    return age > 60;
  }).map((book) => book.name);
};

// Requisito 6
const authorWith3DotsOnName = () => {
  return books.find((book) => {
    const nameArray = [...book.author.name];
    const dots = nameArray.filter((char) => char === '.');
    return dots.length === 3;
  }).name;
};

console.log(authorWith3DotsOnName());

module.exports = {
  fantasyOrScienceFiction,
  oldBooksOrdered,
  booksByAuthorBirthYear,
  fantasyOrScienceFictionAuthors,
  oldBooks,
  authorWith3DotsOnName,
};
