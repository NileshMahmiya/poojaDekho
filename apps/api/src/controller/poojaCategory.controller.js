import PoojaCategory from "../models/poojaCategory.model.js";




 
export const createPoojaCategory = async (req, res) => {
  try {
    const { categoryName, description } = req.body;

 
    if (!categoryName) {
      return res.status(400).json({
        message: "Category name is required",
      });
    }

    const existingCategory = await PoojaCategory.findOne({
      categoryName: categoryName.trim(),
    });

    if (existingCategory) {
      return res.status(400).json({
        message: "Category already exists",
      });
    }

    const createCategory = await PoojaCategory.create({
      categoryName: categoryName.trim(),
      description,
    });

    return res.status(201).json({
      message: "Category created successfully",
      data: createCategory,
    });
  } catch (err) {
    console.error("Create Pooja Category Error:", err);

    return res.status(500).json({
      message: "Something went wrong while creating category",
      error: err.message,
    });
  }
};






export const fetchAllPoojaCategory = async (req, res) => {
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
      query.categoryName = {
        $regex: search,
        $options: "i",
      };
    }

    const totalPoojaCategory =
      await PoojaCategory.countDocuments(query);

    const totalPages = Math.ceil(
      totalPoojaCategory / limit
    );

    const categories = await PoojaCategory.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    if (categories.length === 0) {
      return res.status(404).json({
        message: search
          ? "No Category Found For This Search"
          : "No Category Found",
        categories: [],
        pagination: {
          currentPage: page,
          limit: limit,
          totalPoojaCategory: totalPoojaCategory,
          totalPages: totalPages,
        },
        search,
      });
    }

    return res.status(200).json({
      message: "All Categories Fetched Successfully",
      categories,
      pagination: {
        currentPage: page,
        limit: limit,
        totalPoojaCategory: totalPoojaCategory,
        totalPages: totalPages,
      },
      search,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message:
        "Something Went Wrong While Fetching Categories",
    });
  }
};




export const fetchSinglePoojaCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await PoojaCategory.findById(id);

    if (!category) {
      return res.status(404).json({
        message: "Pooja Category Not Found",
      });
    }

    return res.status(200).json({
      message: "Pooja Category Fetched Successfully",
      category,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Something Went Wrong While Fetching Pooja Category",
    });
  }
};


export const updatePoojaCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { categoryName, description } = req.body;

    const category = await PoojaCategory.findById(id);

    if (!category) {
      return res.status(404).json({
        message: "Pooja Category Not Found",
      });
    }


    if (categoryName) {
      const existingCategory = await PoojaCategory.findOne({
        categoryName: categoryName.trim(),
        _id: { $ne: id },
      });

      if (existingCategory) {
        return res.status(400).json({
          message: "Category Already Exists",
        });
      }

      category.categoryName = categoryName.trim();
    }

    if (description !== undefined) {
      category.description = description;
    }

    await category.save();

    return res.status(200).json({
      message: "Pooja Category Updated Successfully",
      category,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Something Went Wrong While Updating Pooja Category",
    });
  }
};




export const deletePoojaCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await PoojaCategory.findById(id);

    if (!category) {
      return res.status(404).json({
        message: "Pooja Category Not Found",
      });
    }

    await PoojaCategory.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Pooja Category Deleted Successfully",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Something Went Wrong While Deleting Pooja Category",
    });
  }
};


