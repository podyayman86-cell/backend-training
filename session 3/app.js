import express from "express";
import fs from "fs";
import path from "path";
const app = express();
app.use(express.json());
import books from "./books.json" with { type: "json" };
function saveBooks() {
  fs.writeFileSync(
    path.join(import.meta.dirname, "books.json"),
    JSON.stringify(books, null, 2),
  );
}



// TODO: GET /books - return all books, or filter by ?year= query parameter
app.get("/books", (req, res) => {
    if (!req.query.year) {
        res.json(books);
    } else {
        const year = Number(req.query.year);
        if (isNaN(year)) {
            res.status(400).json("متوجعش دماغي بقي وابعت الريكويست صح");
            return;
        }
        res.json(books.filter((book) => book.year > year));
    }
});

// TODO: GET /books/:id - return a single book by id (or 404 if not found)
app.get("/books/:id", (req, res) => {
    const book = books.find((b) => b.id === Number(req.params.id));
    if (!book) {
        res.status(404).json("معندناش الكتاب ده يا معلم");
    } else {
        res.json(book);
    }
});

// TODO: POST /books - validate body, add a new book, and return 201
app.post("/books", (req, res) => {
    const { title, author, year } = req.body;
    if (!title || !author || !year|| isNaN(Number(year))) {
        res.status(400).json("يسطا ي تبعت الريكويست صح ي متبعتش خالص");
    } else {
        const newBook = {
            id: books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1,
            title,
            author,
            year: Number(year),
        };
        books.push(newBook);
        saveBooks();
        res.status(201).json(newBook);
    }
});

app.put("/books/:id", (req, res) => {
    const book = books.find((b) => b.id === Number(req.params.id));
    if (!book) {
        res.status(404).json("معندناش الكتاب ده");
    } else {
        const { title, author, year } = req.body;
        if (!title || !author || !year || isNaN(Number(year))) {
            res.status(400).json("يسطا ي تبعت الريكويست صح ي متبعتش خالص");
        } else {
            book.title = title;
            book.author = author;
            book.year = Number(year);
            saveBooks();
            res.json(book);
        }
    }
});

app.patch("/books/:id", (req, res) => {
    const book = books.find((b) => b.id === Number(req.params.id));
    if (!book) {
        res.status(404).json("معندناش الكتاب ده");
    } else {
        const { title, author, year } = req.body;
        if (title) book.title = title;
        if (author) book.author = author;
        if (year && !isNaN(Number(year))) book.year = Number(year);
        saveBooks();
        res.json(book);
    }
});

// TODO: DELETE /books/:id - remove a book by id (or 404 if not found)
app.delete("/books/:id", (req, res) => {
    const bookIndex = books.findIndex((b) => b.id === Number(req.params.id));
    if (bookIndex === -1) {
        res.status(404).json("انت عايز تمسح كتاب مش موجود؟ هل انت عبيط؟");
    } else {
        const deletedBook = books.splice(bookIndex, 1);
        saveBooks();
        res.json(deletedBook[0]);
    }
});

export default app;

