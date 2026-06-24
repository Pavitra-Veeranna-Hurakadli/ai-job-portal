const express = require("express");
const OpenAI = require("openai");

const router = express.Router();

router.post(
  "/analyze",
  async (req, res) => {

    try {

      if (!process.env.OPENAI_API_KEY) {
        return res.status(500).json({
          message:
            "OPENAI_API_KEY is not set. Set it in your .env to use AI routes."
        });
      }

      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

      const { resumeText } = req.body;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: `
Analyze this resume.

Give:
1. Resume Score out of 100
2. Missing Skills
3. Suggestions
4. Best Job Roles

Resume:
${resumeText}
`
          }
        ]
      });

      res.json({ analysis: response.choices[0].message.content });

    } catch (error) {

      res.status(500).json({ message: error.message });

    }

  }
);

module.exports = router;