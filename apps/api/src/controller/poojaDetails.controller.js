
import PoojaDetails from "../models/pooja.model.js";
import PoojaCategory from "../models/poojaCategory.model.js";
import fs from "fs/promises";


export const createPoojaDetails = async (req, res) => {
  try {
    const {
      title,
      poojaDescription,
      price,
      poojaCategory,
    } = req.body;

    if (
      !title ||
      !poojaDescription ||
      !price ||
      !poojaCategory
    ) {
      return res.status(400).json({
        message:
          "Title, description, price and pooja category are required",
      });
    }

    const category = await PoojaCategory.findById(
      poojaCategory
    );

    if (!category) {
      return res.status(404).json({
        message: "Pooja Category Not Found",
      });
    }

    if (!req.files?.poojaThumbnail) {
      return res.status(400).json({
        message: "Pooja thumbnail is required",
      });
    }

    if (
      !req.files?.poojaPhotos ||
      req.files.poojaPhotos.length === 0
    ) {
      return res.status(400).json({
        message: "At least one pooja photo is required",
      });
    }

    const existingPooja = await PoojaDetails.findOne({
      title: title.trim(),
    });

    if (existingPooja) {
      return res.status(400).json({
        message: "Pooja with this title already exists",
      });
    }

    const thumbnailFile =
      req.files.poojaThumbnail[0];

    const photoFiles = req.files.poojaPhotos;

    const photoPaths = photoFiles.map(
      (file) => file.path
    );

    const pooja = await PoojaDetails.create({
      title: title.trim(),
      poojaDescription: poojaDescription.trim(),
      price: price.trim(),
      poojaThumbnail: thumbnailFile.path,
      poojaPhotos: photoPaths,
      poojaCategory,
    });

    return res.status(201).json({
      message: "Pooja Created Successfully",
      pooja,
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message:
        "Something went wrong while creating pooja",
    });
  }
};



export const fetchAllPoojaDetails = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search?.trim() || "";
    const category = req.query.category?.trim() || "";
    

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
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          poojaDescription: {
            $regex: search,
            $options: "i",
          },
        },
        {
          price: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    if (category) {
  query.poojaCategory = category;
}

    const totalPoojas =
      await PoojaDetails.countDocuments(query);

    const totalPages = Math.ceil(
      totalPoojas / limit
    );

    const poojas = await PoojaDetails.find(query)
      .populate(
        "poojaCategory",
        "categoryName description"
      )
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    if (poojas.length === 0) {
      return res.status(404).json({
        message: search
          ? "No Poojas Found For This Search"
          : "No Poojas Found",
        poojas: [],
        pagination: {
          currentPage: page,
          limit,
          totalPoojas,
          totalPages,
        },
        search,
      });
    }

    return res.status(200).json({
      message: "All Poojas Fetched Successfully",
      poojas,
      pagination: {
        currentPage: page,
        limit,
        totalPoojas,
        totalPages,
      },
      search,
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message:
        "Something went wrong while fetching poojas",
    });
  }
};



export const fetchSinglePoojaDetails = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const pooja = await PoojaDetails.findById(id)
      .populate(
        "poojaCategory",
        "categoryName description"
      );

    if (!pooja) {
      return res.status(404).json({
        message: "Pooja Not Found",
      });
    }

    return res.status(200).json({
      message: "Pooja Fetched Successfully",
      pooja,
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message:
        "Something went wrong while fetching pooja",
    });
  }
};



export const updatePoojaDetails = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const {
      title,
      poojaDescription,
      price,
      poojaCategory,
    } = req.body;

    const pooja =
      await PoojaDetails.findById(id);

    if (!pooja) {
      return res.status(404).json({
        message: "Pooja Not Found",
      });
    }

    if (title !== undefined) {
      const existingPooja =
        await PoojaDetails.findOne({
          title: title.trim(),
          _id: { $ne: id },
        });

      if (existingPooja) {
        return res.status(400).json({
          message:
            "Another pooja with this title already exists",
        });
      }

      pooja.title = title.trim();
    }

    if (poojaDescription !== undefined) {
      pooja.poojaDescription =
        poojaDescription.trim();
    }

    if (price !== undefined) {
      if (!price.trim()) {
        return res.status(400).json({
          message: "Price cannot be empty",
        });
      }

      pooja.price = price.trim();
    }

    if (poojaCategory !== undefined) {
      const category =
        await PoojaCategory.findById(
          poojaCategory
        );

      if (!category) {
        return res.status(404).json({
          message: "Pooja Category Not Found",
        });
      }

      pooja.poojaCategory =
        poojaCategory;
    }

    if (req.files?.poojaThumbnail) {
      const newThumbnail =
        req.files.poojaThumbnail[0];

      try {
        await fs.unlink(
          pooja.poojaThumbnail
        );
      } catch (err) {
        console.log(
          "Old thumbnail not found"
        );
      }

      pooja.poojaThumbnail =
        newThumbnail.path;
    }

    if (
      req.files?.poojaPhotos &&
      req.files.poojaPhotos.length > 0
    ) {
      const newPhotos =
        req.files.poojaPhotos;

      for (const photo of pooja.poojaPhotos) {
        try {
          await fs.unlink(photo);
        } catch (err) {
          console.log(
            "Old pooja photo not found:",
            photo
          );
        }
      }

      pooja.poojaPhotos =
        newPhotos.map(
          (file) => file.path
        );
    }

    await pooja.save();

    return res.status(200).json({
      message: "Pooja Updated Successfully",
      pooja,
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message:
        "Something went wrong while updating pooja",
    });
  }
};



export const deletePoojaDetails = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const pooja =
      await PoojaDetails.findById(id);

    if (!pooja) {
      return res.status(404).json({
        message: "Pooja Not Found",
      });
    }

    try {
      await fs.unlink(
        pooja.poojaThumbnail
      );
    } catch (err) {
      console.log(
        "Thumbnail not found"
      );
    }

    for (const photo of pooja.poojaPhotos) {
      try {
        await fs.unlink(photo);
      } catch (err) {
        console.log(
          "Pooja photo not found:",
          photo
        );
      }
    }

    await PoojaDetails.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Pooja Deleted Successfully",
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message:
        "Something went wrong while deleting pooja",
    });
  }
};

