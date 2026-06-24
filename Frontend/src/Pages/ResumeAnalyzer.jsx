import { useState } from "react";
import API from "../services/api";

function ResumeAnalyzer() {

  const [resumeText, setResumeText] =
    useState("");

  const [result, setResult] =
    useState("");

  const analyzeResume = async () => {

    const res =
      await API.post("/ai/analyze", {
        resumeText
      });

    setResult(
      JSON.stringify(
        res.data,
        null,
        2
      )
    );

  };

  return (
    <div className="p-10">

      <h1 className="text-3xl mb-4">
        AI Resume Analyzer
      </h1>

      <textarea
        rows="10"
        className="border w-full p-3"
        placeholder="Paste Resume"
        onChange={(e)=>
          setResumeText(
            e.target.value
          )
        }
      />

      <button
        onClick={analyzeResume}
        className="bg-purple-500 text-white p-3 mt-4"
      >
        Analyze
      </button>

      <pre className="mt-5">
        {result}
      </pre>

    </div>
  );
}

export default ResumeAnalyzer;