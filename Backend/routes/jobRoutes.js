const express = require("express");

const Job = require("../models/Job");

const protect =
require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", async (req, res) => {

  try {

    const jobs =
      await Job.find().sort({
        createdAt: -1
      });

    res.json(jobs);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

router.post("/", protect, async (req, res) => {

  try {

    const {
      title,
      company,
      location,
      description,
      salary,
      skillsRequired
    } = req.body;

    const job = await Job.create({
      title,
      company,
      location,
      description,
      salary,
      skillsRequired
    });

    res.status(201).json(job);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

router.get("/:id", async (req, res) => {

  try {

    const job =
      await Job.findById(
        req.params.id
      );

    res.json(job);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

router.put("/:id", protect, async (req, res) => {

  try {

    const updatedJob =
      await Job.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(updatedJob);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

router.delete("/:id", protect, async (req, res) => {

  try {

    await Job.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Job Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;