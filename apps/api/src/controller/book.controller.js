import Book from "../models/book.model.js";
import fs from "fs/promises";
import citySeach from "./citySearch.controller.js";





export const createBook = async (req, res) => {
  try {
    const {
      bookTitle,
      bookDescription,
    } = req.body;

   
    if (!bookTitle || !bookDescription) {
      return res.status(400).json({
        message: "Book title and description are required",
      });
    }


    


    
 
    const existingBook = await Book.findOne({
      bookTitle: bookTitle.trim(),
    });

    if (existingBook) {
      return res.status(400).json({
        message: "Book already exists",
      });
    }


    const coverImage = req.files.bookCoverImage[0];
    const pdfFile = req.files.bookPdf[0];

  
    const book = await Book.create({
      bookTitle: bookTitle.trim(),
      bookDescription: bookDescription.trim(),

     
      bookPdfUrl: pdfFile.path,
    });

    return res.status(201).json({
      message: "Book Created Successfully",
      book,
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Something went wrong while creating book",
    });
  }
};





export const fetchAllBooks = async (req, res) => {
  try {
    
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search?.trim() || "";

    if (page < 1) {
      return res.status(400).json({
        message: "Page must be greater than 0",
      });
    }

    if (limit < 1) {
      return res.status(400).json({
        message: "Limit must be greater than 0",
      });
    }

    const skip = (page - 1) * limit;

    const query = {};

    if (search) {
      query.$or = [
        {
          bookTitle: {
            $regex: search,
            $options: "i",
          },
        },
        {
          bookDescription: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    const totalBooks =
      await Book.countDocuments(query);

    const totalPages = Math.ceil(
      totalBooks / limit
    );

    const books = await Book.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .select("-bookCoverImage");

    if (books.length === 0) {
      return res.status(404).json({
        message: search
          ? "No Books Found For This Search"
          : "No Books Found",
        books: [],
        pagination: {
          currentPage: page,
          limit: limit,
          totalBooks: totalBooks,
          totalPages: totalPages,
        },
        search,
      });
    }

    return res.status(200).json({
      message: "All Books Fetched Successfully",
      books,
      pagination: {
        currentPage: page,
        limit: limit,
        totalBooks: totalBooks,
        totalPages: totalPages,
      },
      search,
    });


    

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message:
        "Something went wrong while fetching books",
    });
  }
};




export const fetchSingleBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        message: "Book Not Found",
      });
    }

    return res.status(200).json({
      message: "Book Fetched Successfully",
      book,
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Something went wrong while fetching book",
    });
  }
};


export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      bookTitle,
      bookDescription,
    } = req.body;

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        message: "Book Not Found",
      });
    }


    if (bookTitle) {
      const existingBook = await Book.findOne({
        bookTitle: bookTitle.trim(),
        _id: { $ne: id },
      });

      if (existingBook) {
        return res.status(400).json({
          message: "Another book with this title already exists",
        });
      }

      book.bookTitle = bookTitle.trim();
    }

    if (bookDescription !== undefined) {
      book.bookDescription = bookDescription.trim();
    }


    if (req.files?.bookCoverImage) {
      const newCoverImage = req.files.bookCoverImage[0];

   
      try {
        await fs.unlink(book.bookCoverImage);
      } catch (err) {
        console.log("Old cover image not found");
      }

      book.bookCoverImage = newCoverImage.path;
    }


    if (req.files?.bookPdf) {
      const newPdf = req.files.bookPdf[0];


      try {
        await fs.unlink(book.bookPdfUrl);
      } catch (err) {
        console.log("Old PDF not found");
      }

      book.bookPdfUrl = newPdf.path;
    }

    await book.save();

    return res.status(200).json({
      message: "Book Updated Successfully",
      book,
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Something went wrong while updating book",
    });
  }
};



export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        message: "Book Not Found",
      });
    }


    try {
      await fs.unlink(book.bookCoverImage);
    } catch (err) {
      console.log("Cover image not found");
    }


    try {
      await fs.unlink(book.bookPdfUrl);
    } catch (err) {
      console.log("PDF not found");
    }

  
    await Book.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Book Deleted Successfully",
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Something went wrong while deleting book",
    });
  }
};