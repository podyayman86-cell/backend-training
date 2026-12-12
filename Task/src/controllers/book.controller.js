const service = require("../services/book.service");

exports.createBook = async (req, res, next) => {
  //TODO: Write your logic here.
  try {
    if (!req.body.title || !req.body.author || !req.body.year) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: title, author, and year.",
      });
    }
    const newBook = await service.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Book created successfully.",
      data: newBook,
    });
  } catch (error) {
    next(error);
  }
};

exports.getAll = async (req, res, next) => {
  //TODO: Write your logic here.
  try {
    const books = await service.findAll();
    return res.status(200).json({
      success: true,
      message: "Books retrieved successfully.",
      data: books,
    });
  } catch (error) {
    next(error);
  }
};

exports.getOne =async (req, res, next) => {
  try {
    const book = await service.findById(Number(req.params.id));
    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found.",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Book retrieved successfully.",
      data: book,
    });
  } catch (err) {
    next(err);
  }
};

exports.updateAllBook = async (req, res, next) => {
  //TODO: Write your logic here.
  try {
    if(!req.body.title || !req.body.author || !req.body.year) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: title, author, and year.",
      });
    }
    const updatedBook = await service.updateAll(req.params.id, req.body);
    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found.",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Book updated successfully.",
      data: updatedBook,
    });
  } catch (error) {
    next(error);
  }
};

exports.updatepartialBook = async (req, res, next) => {
  try {
    if (req.body.year !== undefined && isNaN(Number(req.body.year))) {
      return res.status(400).json({
        success: false,
        message: "Invalid year value. Year must be a number.",
      });
    }
    const updatedBook = await service.updatePartial(req.params.id, req.body);
    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found.",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Book updated successfully.",
      data: updatedBook,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteBook = async (req, res, next) => {
  //TODO: Write your logic here.
  try {
    const deletedBook = await service.delete(Number(req.params.id));
    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found.",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Book deleted successfully.",
      data: deletedBook,
    });
  } catch (error) {
    next(error);
  }
};
