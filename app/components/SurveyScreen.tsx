/* eslint-disable @typescript-eslint/no-explicit-any, react-hooks/exhaustive-deps */
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as commonStyles from "../styles/page.css";
import * as styles from "./SurveyScreen.css";
import { surveys } from "../data/constants";

interface SurveyScreenProps {
  onSubmit: (answers: Record<string, any>) => void;
  onPrev: () => void;
}

export default function SurveyScreen({ onSubmit, onPrev }: SurveyScreenProps) {
  const [currentIdx, setCurrentIdx] = useState(() => {
    let idx = 0;
    while (idx < surveys.length && surveys[idx].cond && !surveys[idx].cond!({})) idx++;
    return idx;
  });
  const [surveyAnswers, setSurveyAnswers] = useState<Record<string, any>>({});
  const [surveyHistory, setSurveyHistory] = useState<number[]>([]);

  // temporary state for multi and scale types
  const [tempMultiAns, setTempMultiAns] = useState<string[]>([]);
  const [tempScaleAns, setTempScaleAns] = useState<Record<string, string>>({});

  // When returning to a question, load existing answers into temp state
  useEffect(() => {
    const qData = surveys[currentIdx];
    if (qData?.type === 'multi') {
      // eslint-disable-next-line
      setTempMultiAns(surveyAnswers[qData.id] || []);
    } else if (qData?.type === 'scale') {
      // eslint-disable-next-line
      setTempScaleAns(surveyAnswers[qData.id] || {});
    }
  }, [currentIdx, surveyAnswers]);

  // Initially find the first valid question handled in useState

  const handleNext = (skipActualAnswer = false) => {
    const qData = surveys[currentIdx];
    
    if (!skipActualAnswer) {
      if (qData.type === 'single') {
        if (!surveyAnswers[qData.id]) {
          alert("항목을 선택해주세요.");
          return;
        }
      } else if (qData.type === 'multi') {
        if (tempMultiAns.length === 0) {
          alert("항목을 선택해주세요.");
          return;
        }
        setSurveyAnswers(prev => ({ ...prev, [qData.id]: tempMultiAns }));
      } else if (qData.type === 'scale') {
        if (Object.keys(tempScaleAns).length < qData.options.length) {
          alert("모든 항목에 대해 응답해주세요.");
          return;
        }
        setSurveyAnswers(prev => ({ ...prev, [qData.id]: tempScaleAns }));
      }
    }

    const newHistory = [...surveyHistory, currentIdx];
    let nextIdx = currentIdx + 1;
    
    // Check conditions for next questions
    while(nextIdx < surveys.length && surveys[nextIdx].cond && !surveys[nextIdx].cond!(surveyAnswers)) {
      // Clear answer if it was previously set but condition is now false
      if (surveyAnswers[surveys[nextIdx].id]) {
        const newAns = {...surveyAnswers};
        delete newAns[surveys[nextIdx].id];
        setSurveyAnswers(newAns);
      }
      nextIdx++;
    }

    setSurveyHistory(newHistory);
    setCurrentIdx(nextIdx);

    if (nextIdx >= surveys.length) {
      onSubmit(surveyAnswers);
    }
  };

  const handleBack = () => {
    if (surveyHistory.length > 0) {
      const prevIdx = surveyHistory[surveyHistory.length - 1];
      setSurveyHistory(surveyHistory.slice(0, -1));
      setCurrentIdx(prevIdx);
    } else {
      onPrev();
    }
  };

  if (currentIdx >= surveys.length) return null;

  const qData = surveys[currentIdx];
  const qNum = parseInt(qData.id.replace('q', '')); // For display, e.g. Q1 -> 1

  const handleSingleSelect = (opt: string) => {
    setSurveyAnswers(prev => ({ ...prev, [qData.id]: opt }));
  };

  const handleMultiSelect = (opt: string) => {
    if (tempMultiAns.includes(opt)) {
      setTempMultiAns(tempMultiAns.filter(v => v !== opt));
    } else {
      if (qData.max && tempMultiAns.length >= qData.max) {
        alert(`최대 ${qData.max}개까지만 선택 가능합니다.`);
        return;
      }
      setTempMultiAns([...tempMultiAns, opt]);
    }
  };

  const handleScaleSelect = (opt: string, level: string) => {
    setTempScaleAns(prev => ({ ...prev, [opt]: level }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className={commonStyles.headerFlex}>
        <div className={commonStyles.progressText}>심화 설문조사 {qNum} / 11</div>
        <button type="button" className={commonStyles.backBtn} onClick={handleBack} style={{ display: surveyHistory.length > 0 ? 'block' : 'none' }}>
          뒤로 가기
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
        >
          <div className={commonStyles.questionText}>{qData.text}</div>
          {qData.desc && <div className={styles.descBox}>{qData.desc}</div>}
          
          <div className={styles.contentArea}>
            {qData.type === 'single' && (
              qData.options.map((opt, idx) => (
                <button
                  key={idx}
                  className={`${commonStyles.answerBtn} ${surveyAnswers[qData.id] === opt ? commonStyles.answerBtnSelected : ''}`}
                  onClick={() => handleSingleSelect(opt)}
                >
                  {opt}
                </button>
              ))
            )}

            {qData.type === 'multi' && (
              qData.options.map((opt, idx) => (
                <button
                  key={idx}
                  className={`${commonStyles.answerBtn} ${tempMultiAns.includes(opt) ? commonStyles.answerBtnSelected : ''}`}
                  onClick={() => handleMultiSelect(opt)}
                >
                  {opt}
                </button>
              ))
            )}

            {qData.type === 'scale' && (
              qData.options.map((opt, idx) => (
                <div key={idx} className={styles.scaleGroup}>
                  <div className={styles.scaleTitle}>{opt}</div>
                  <div className={styles.scaleButtons}>
                    {['없음', '있음'].map((level) => (
                      <button
                        key={level}
                        className={`${styles.scaleBtn} ${tempScaleAns[opt] === level ? styles.scaleBtnSelected : ''}`}
                        onClick={() => handleScaleSelect(opt, level)}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className={styles.nextBtnWrapper}>
            <button className={commonStyles.btn} onClick={() => handleNext(false)}>
              다음으로
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
