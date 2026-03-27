'use client';

import { motion } from 'framer-motion';
import * as commonStyles from '../styles/page.css';

interface ResultScreenProps {
	icon: string;
	name: string;
	desc: string;
}

export default function ResultScreen({ icon, name, desc }: ResultScreenProps) {
	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				height: '100%',
				textAlign: 'center',
				justifyContent: 'center',
			}}
		>
			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				exit={{ opacity: 0 }}
				transition={{ duration: 0.5, delay: 0.1 }}
			>
				<h2 style={{ marginBottom: 0, fontSize: '20px' }}>나의 식탁 캐릭터는?</h2>
				<div style={{ fontSize: '60px', margin: '5px 0' }}>{icon}</div>
				<div
					style={{
						fontSize: '22px',
						fontWeight: 'bold',
						color: '#2c7a2c',
						margin: '10px 0',
						whiteSpace: 'pre-wrap',
						wordBreak: 'keep-all',
					}}
				>
					{name}
				</div>
				<div
					style={{
						fontSize: '15px',
						textAlign: 'left',
						background: '#fafafa',
						padding: '15px',
						borderRadius: '10px',
						marginBottom: '20px',
						lineHeight: 1.5,
						wordBreak: 'keep-all',
					}}
				>
					{desc}
				</div>
				<button className={commonStyles.btn} onClick={() => window.open('http://pf.kakao.com/_lxdxdxeG', '_blank')}>
					기후 소식, 더 알고 싶다면?
				</button>
			</motion.div>
		</div>
	);
}
