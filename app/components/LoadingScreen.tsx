"use client";

import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', textAlign: 'center' }}
    >
      <h2 style={{ color: '#2c7a2c', marginBottom: '10px' }}>레벨을 분석 중입니다...🌍</h2>
      <p style={{ color: '#666', fontSize: '14px' }}>잠시만 기다려주세요.</p>
    </motion.div>
  );
}
