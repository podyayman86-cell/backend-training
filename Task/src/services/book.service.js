const books = require("../models/book.model.json");
const fs = require("fs/promises");
const path = require("path");
const filePath = path.join(__dirname, "../models/book.model.json");
const saving = async () => {
  try {
    await fs.writeFile(filePath, JSON.stringify(books, null, 2), "utf-8");
  } catch (error) {
    throw error;
  }
}

exports.create = async (data) => {
  //TODO: Write your logic here.
  try {
    const maxId = books.length > 0 ? Math.max(...books.map((b) => b.id)) : 0;
    const newBook = {
      id: maxId + 1,
      available: true,
      ...data,
    };
    books.push(newBook);
    await saving();
    return newBook;
  } catch (error) {
    throw error;
    }
};

exports.findAll = async () => {
  //TODO: Write your logic here.
  try {
    return books;
  }catch (error) {
    throw error;
  }

};

exports.findById = async (id) => {
  try {
    const bookId = Number(id);
    return books.find((book) => book.id === bookId);
  } catch (error) {
    throw error;
  }
};

exports.updateAll = async (id, data) => {
  //TODO: Write your logic here.
  try {
    const bookId =Number(id);
    const book =books.find((book) => book.id === bookId);
    if (!book) {
      return undefined;
    }
    Object.assign(book, data);
    await saving();
    return book;
  } catch (error) {
    throw error;
  }
};

exports.updatePartial = async (id, data) => {
  try {
    const bookId = Number(id);
    const book = books.find((book) => book.id === bookId);
    if (!book) {
      return undefined;
    }
    Object.assign(book, data);
    await saving();
    return book;
  } catch (error) {
    throw error;
  }
};

exports.delete = async (id) => {
  //TODO: Write your logic here.
  try {
    const bookId = Number(id);
    const index =books.findIndex((book) => book.id === bookId);
    if (index === -1) {
      return undefined;
    }
    const deletedBook =books.splice(index, 1)[0];
    await saving();
    return deletedBook;
  } catch (error) {
    throw error;
  }
};
