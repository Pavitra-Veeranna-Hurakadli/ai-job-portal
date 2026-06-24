const express = require("express");

const Application =
require("../models/Application");

const protect =
require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/apply",
  protect,
  async (req, res) => {

    try {

      const { jobId } = req.body;

      const application =
        await Application.create({
          userId: req.user.id,
          jobId
        });

      res.status(201).json(
        application
      );

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

  }
);

router.get(
  "/my-applications",
  protect,
  async (req, res) => {

    try {

      const applications =
        await Application.find({
          userId: req.user.id
        })
          .populate("jobId");

      res.json(applications);

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

  }
);

module.exports = router;