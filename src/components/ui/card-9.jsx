// 1. IMPORT LIBRARIES
import * as React from 'react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// 2. UTILITY FUNCTION (cn - for merging classes)
function cn(...classes) {
	return classes.filter(Boolean).join(' ');
}

// 3. DEFINE HOVER ANIMATION VARIANTS - Subtle and Premium
const cardVariants = {
	initial: {
		scale: 1,
		boxShadow: '0px 4px 12px -2px rgba(0, 0, 0, 0.08)',
	},
	hover: {
		scale: 1.015,
		boxShadow: '0px 12px 24px -4px rgba(0, 0, 0, 0.15)',
		transition: { type: 'spring', stiffness: 400, damping: 25 },
	},
};

const arrowVariants = {
	initial: { x: 0 },
	hover: { x: 4, transition: { type: 'spring', stiffness: 400, damping: 15 } },
};

// TEXT ROTATE COMPONENT
const TextRotate = ({
	texts,
	rotationInterval = 2000,
	initial = { y: "100%", opacity: 0 },
	animate = { y: 0, opacity: 1 },
	exit = { y: "-120%", opacity: 0 },
	staggerDuration = 0,
	staggerFrom = "first",
	transition = { type: "spring", damping: 25, stiffness: 300 },
	mainClassName = "",
	splitLevelClassName = "",
	elementLevelClassName = "",
}) => {
	const [currentTextIndex, setCurrentTextIndex] = useState(0);

	const splitChars = (text) => {
		if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
			const seg = new Intl.Segmenter("en", { granularity: "grapheme" });
			return Array.from(seg.segment(text), ({ segment }) => segment);
		}
		return Array.from(text);
	};

	const getElements = () => {
		const current = texts[currentTextIndex];
		return current.split(" ").map((word, i, arr) => ({
			characters: splitChars(word),
			needsSpace: i !== arr.length - 1,
		}));
	};

	const staggerDelay = (index, total) => {
		if (staggerFrom === "first") return index * staggerDuration;
		if (staggerFrom === "last") return (total - 1 - index) * staggerDuration;
		if (staggerFrom === "center") {
			const center = Math.floor(total / 2);
			return Math.abs(center - index) * staggerDuration;
		}
		return Math.abs(staggerFrom - index) * staggerDuration;
	};

	useEffect(() => {
		const id = setInterval(() => {
			setCurrentTextIndex((prev) => (prev + 1) % texts.length);
		}, rotationInterval);

		return () => clearInterval(id);
	}, [texts.length, rotationInterval]);

	const elements = getElements();

	return (
		<motion.span
			className={`flex flex-wrap whitespace-pre-wrap ${mainClassName}`}
			layout
			transition={transition}
		>
			<span className="sr-only">{texts[currentTextIndex]}</span>

			<motion.div key={currentTextIndex} className="flex flex-wrap" layout>
				{elements.map((wordObj, wordIndex, arr) => {
					const prevCount = arr
						.slice(0, wordIndex)
						.reduce((sum, w) => sum + w.characters.length, 0);

					const totalChars = arr.reduce(
						(sum, w) => sum + w.characters.length,
						0
					);

					return (
						<span key={wordIndex} className={`inline-flex ${splitLevelClassName}`}>
							{wordObj.characters.map((char, charIndex) => (
								<motion.span
									key={charIndex}
									initial={initial}
									animate={animate}
									exit={exit}
									transition={{
										...transition,
										delay: staggerDelay(prevCount + charIndex, totalChars),
									}}
									className={`inline-block ${elementLevelClassName}`}
								>
									{char}
								</motion.span>
							))}
							{wordObj.needsSpace && <span> </span>}
						</span>
					);
				})}
			</motion.div>
		</motion.span>
	);
};

// 4. MINIMAL BLACK & WHITE THEME - Premium Look
function getAccentColorClass(backgroundColor) {
	// All cards get the same minimal black/white styling
	return { 
		accent: 'bg-gray-300', 
		text: 'text-gray-900', 
		cardBg: 'bg-white' 
	};
}

// 5. CREATE THE COMPONENT
const ChallengeCard = React.forwardRef(
	(
		{
			title,
			description,
			buttonText,
			icon: Icon,
			className,
			backgroundColor = 'bg-gray-200',
			featured = false,
			rotatingWords = null, // Array of words to rotate in title
		},
		ref
	) => {
		const { accent: accentBg, text: accentText, cardBg } = getAccentColorClass(backgroundColor);

		// Split title into parts if rotatingWords is provided
		const titleParts = rotatingWords 
			? title.split(rotatingWords[0]).map(part => part.trim()) 
			: [title];

		return (
			<motion.div
				ref={ref}
				className={cn(
					'group relative flex w-full h-full flex-col overflow-hidden rounded-xl p-6 pb-8 text-gray-900 shadow-md hover:shadow-xl transition-all duration-300 border-2 border-gray-200 hover:border-gray-300',
					cardBg,
					className
				)}
				variants={cardVariants}
				initial="initial"
				whileHover="hover"
				aria-label={`${title}: ${description}`}
			>
				
				{/* Top Accent Dots */}
				<div className="flex w-full items-center justify-between pb-4">
					<div className="flex space-x-1">
						<span className="h-2 w-2 rounded-full bg-gray-300" />
						<span className="h-2 w-2 rounded-full bg-gray-300" />
					</div>
				</div>

				{/* Card Content */}
				<div className="flex flex-col flex-grow">
					<p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
						{featured ? '✨ FEATURED SERVICE' : 'OUR SERVICE'}
					</p>

					<h2 className="text-xl md:text-2xl font-extrabold tracking-tight leading-snug text-gray-900 mt-0 mb-2">
						{rotatingWords ? (
							<span className="flex flex-wrap items-center gap-2">
								{titleParts[0] && <span>{titleParts[0]}</span>}
								<TextRotate
									texts={rotatingWords}
									mainClassName="text-white px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg text-xl md:text-2xl font-extrabold"
									staggerFrom="last"
									staggerDuration={0.015}
									splitLevelClassName="overflow-hidden pb-1"
									transition={{ type: "spring", damping: 30, stiffness: 400 }}
								/>
								{titleParts[1] && <span>{titleParts[1]}</span>}
							</span>
						) : (
							title
						)}
					</h2>

					<div className={`h-1 w-8 rounded-full mb-3 ${accentBg}`} />

					<p className="text-sm font-medium text-gray-600 leading-relaxed flex-grow mb-4">
						{description}
					</p>
				</div>
			</motion.div>
		);
	}
);

ChallengeCard.displayName = 'ChallengeCard';

export { ChallengeCard };