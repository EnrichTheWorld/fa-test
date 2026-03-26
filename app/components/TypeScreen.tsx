"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as commonStyles from "../styles/page.css";
import { typeQuestions } from "../data/constants";

interface TypeScreenProps {
  onSubmit: (score: number) => void;
  onPrev: () => void;
}

export default function TypeScreen({ onSubmit, onPrev }: TypeScreenProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [typeScore, setTypeScore] = useState(0);
  const [typeHistory, setTypeHistory] = useState<number[]>([]);

  const handleAnswer = (score: number) => {
    const newHistory = [...typeHistory, score];
    const newScore = typeScore + score;
    
    if (currentQ + 1 >= typeQuestions.length) {
      onSubmit(newScore);
    } else {
      setTypeHistory(newHistory);
      setTypeScore(newScore);
      setCurrentQ(currentQ + 1);
    }
  };

  const handleBack = () => {
    if (currentQ > 0) {
      const lastScore = typeHistory[typeHistory.length - 1];
      setTypeHistory(typeHistory.slice(0, -1));
      setTypeScore(typeScore - lastScore);
      setCurrentQ(currentQ - 1);
    } else {
      onPrev();
    }
  };

  const q = typeQuestions[currentQ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className={commonStyles.headerFlex}>
        <div className={commonStyles.progressText}>유형 테스트 {currentQ + 1} / 6</div>
        <button type="button" className={commonStyles.backBtn} onClick={handleBack}>
          뒤로 가기
        </button>
      </div>
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
        >
          <div className={commonStyles.questionText}>{`Q${currentQ + 1}. ${q.q}`}</div>
          
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: '10px' }}>
            {q.a.map((ans, idx) => (
              <button
                key={idx}
                className={commonStyles.answerBtn}
                onClick={() => handleAnswer(ans.score)}
              >
                {ans.text}
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
