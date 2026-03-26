"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import * as commonStyles from "./styles/page.css";

import FormScreen from "./components/FormScreen";
import TypeScreen from "./components/TypeScreen";
import SurveyScreen from "./components/SurveyScreen";
import LoadingScreen from "./components/LoadingScreen";
import ResultScreen from "./components/ResultScreen";

import { results } from "./data/constants";

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzmcSb4vz1vQ3MjU2_z__bGmGB0WUGBmh9V78oYmJLN_ZbKv_4VwCxGDjgyAek42rvf/exec";

export type ScreenType = "form" | "type" | "survey" | "loading" | "result";

export interface UserData {
  name: string;
  gender: string;
  age: string;
  phone: string;
  email: string;
  privacyConsent: boolean;
  marketingConsent: boolean;
}

export default function Home() {
  const [screen, setScreen] = useState<ScreenType>("form");
  const [userData, setUserData] = useState<UserData | null>(null);

  const [typeScore, setTypeScore] = useState(0);
  
  const [finalResult, setFinalResult] = useState<{icon: string, name: string, desc: string} | null>(null);

  const handleFormSubmit = (data: UserData) => {
    setUserData(data);
    setScreen("type");
  };

  const handleTypeSubmit = (score: number) => {
    setTypeScore(score);
    setScreen("survey");
  };

  const handleSurveySubmit = (answers: Record<string, any>) => {
    submitData(typeScore, answers);
  };

  const submitData = async (score: number, answers: Record<string, any>) => {
    setScreen("loading");

    const resultObj = results.find(r => score >= r.min && score <= r.max) || results[0];
    setFinalResult(resultObj);

    const payload = {
      ...userData,
      typeScore: score,
      resultName: resultObj.name,
      surveyAnswers: answers
    };

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(payload),
      });
    } catch (e) {
      console.error("fetch error:", e);
    } finally {
      // Regardless of success or error (like CORS opaque response), we show the result.
      setScreen("result");
    }
  };

  return (
    <div className={commonStyles.container}>
      <AnimatePresence mode="wait">
        <motion.div
            key={screen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            style={{ width: "100%", display: "flex", flexDirection: "column", flex: 1 }}
          >
          {screen === "form" && <FormScreen onSubmit={handleFormSubmit} />}
          {screen === "type" && (
            <TypeScreen 
              onSubmit={handleTypeSubmit} 
              onPrev={() => setScreen("form")} 
            />
          )}
          {screen === "survey" && (
            <SurveyScreen 
              onSubmit={handleSurveySubmit} 
              onPrev={() => setScreen("type")} 
            />
          )}
          {screen === "loading" && <LoadingScreen />}
          {screen === "result" && finalResult && (
            <ResultScreen 
              icon={finalResult.icon} 
              name={finalResult.name} 
              desc={finalResult.desc} 
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
