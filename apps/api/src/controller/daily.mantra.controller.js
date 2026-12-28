
import DailyMantra from "../models/daily.mantra.model.js";

export const createDailyMantra = async (req, res) => {
  try {
    const { mantra } = req.body;

    if (Array.isArray(mantra)) {
      if (mantra.length === 0) {
        return res.status(400).json({
          message: "Mantra array cannot be empty",
        });
      }

      const mantras = mantra
        .map((item) => ({
          mantra: item.trim(),
        }))
        .filter((item) => item.mantra);

      if (mantras.length === 0) {
        return res.status(400).json({
          message: "No valid mantras found",
        });
      }

      const createdMantras = await DailyMantra.insertMany(mantras);

      return res.status(201).json({
        message: "Mantras Created Successfully",
        totalCreated: createdMantras.length,
        mantras: createdMantras,
      });
    }

    if (!mantra || !mantra.trim()) {
      return res.status(400).json({
        message: "Mantra is required",
      });
    }

    const dailyMantra = await DailyMantra.create({
      mantra: mantra.trim(),
    });

    return res.status(201).json({
      message: "Daily Mantra Created Successfully",
      dailyMantra,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Something went wrong while creating mantra",
    });
  }
};

export const fetchAllDailyMantras = async (req, res) => {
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
      query.mantra = {
        $regex: search,
        $options: "i",
      };
    }

    const totalMantras =
      await DailyMantra.countDocuments(query);

    const totalPages = Math.ceil(
      totalMantras / limit
    );

    const mantras = await DailyMantra.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    if (mantras.length === 0) {
      return res.status(404).json({
        message: search
          ? "No Mantras Found For This Search"
          : "No Mantras Found",
        mantras: [],
        pagination: {
          currentPage: page,
          limit,
          totalMantras,
          totalPages,
        },
        search,
      });
    }

    return res.status(200).json({
      message: "All Daily Mantras Fetched Successfully",
      mantras,
      pagination: {
        currentPage: page,
        limit,
        totalMantras,
        totalPages,
      },
      search,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Something went wrong while fetching mantras",
    });
  }
};


export const fetchSingleDailyMantra = async (req, res) => {
  try {
    const { id } = req.params;

    const mantra = await DailyMantra.findById(id);

    if (!mantra) {
      return res.status(404).json({
        message: "Mantra Not Found",
      });
    }

    return res.status(200).json({
      message: "Mantra Fetched Successfully",
      mantra,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Something went wrong while fetching mantra",
    });
  }
};


export const updateDailyMantra = async (req, res) => {
  try {
    const { id } = req.params;
    const { mantra } = req.body;

    if (!mantra || !mantra.trim()) {
      return res.status(400).json({
        message: "Mantra is required",
      });
    }

    const dailyMantra =
      await DailyMantra.findById(id);

    if (!dailyMantra) {
      return res.status(404).json({
        message: "Mantra Not Found",
      });
    }

    const existingMantra =
      await DailyMantra.findOne({
        mantra: mantra.trim(),
        _id: { $ne: id },
      });

    if (existingMantra) {
      return res.status(400).json({
        message: "Mantra already exists",
      });
    }

    dailyMantra.mantra = mantra.trim();

    await dailyMantra.save();

    return res.status(200).json({
      message: "Mantra Updated Successfully",
      dailyMantra,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Something went wrong while updating mantra",
    });
  }
};


export const deleteDailyMantra = async (req, res) => {
  try {
    const { id } = req.params;

    const dailyMantra =
      await DailyMantra.findById(id);

    if (!dailyMantra) {
      return res.status(404).json({
        message: "Mantra Not Found",
      });
    }

    await DailyMantra.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Mantra Deleted Successfully",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Something went wrong while deleting mantra",
    });
  }
};


export const fetchRandomDailyMantra = async (req, res) => {
  try {
    const result = await DailyMantra.aggregate([
      {
        $sample: {
          size: 1,
        },
      },
    ]);

    if (!result || result.length === 0) {
      return res.status(404).json({
        message: "No Mantra Found",
        mantra: null,
      });
    }

    return res.status(200).json({
      message: "Random Mantra Fetched Successfully",
      mantra: result[0],
    });
  } catch (err) {
    console.log("Random Mantra Error:", err);

    return res.status(500).json({
      message: "Something went wrong while fetching random mantra",
    });
  }
};