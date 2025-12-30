"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

export default function Home() {
	const [visibleItems, setVisibleItems] = useState([
		{
			visible: true,
			img: "/pic01.png",
		},
		{
			visible: true,
			img: "/pic02.png",
		},
		{
			visible: true,
			img: "/pic03.png",
		},
		{
			visible: true,
			img: "/pic04.png",
		},
		{
			visible: true,
			img: "/pic05.jpg",
		},
		{
			visible: true,
			img: "/pic06.png",
		},
		{
			visible: true,
			img: "/pic07.jpg",
		},
		{
			visible: true,
			img: "/pic08.jpg",
		},
		{
			visible: true,
			img: "/pic09.jpg",
		},
	]);
	const [visibleCount, setIsVisibleCount] = useState(9);
	const [isPressed, setIsPressed] = useState(false);
	const [isDelete, setIsDelete] = useState(false);
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const interRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const handleWithPressed = (boo: boolean) => {
		if (boo === false) {
			setIsPressed(boo);

			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current);
				clearInterval(interRef.current);
			}

			setIsVisibleCount(9);
			return;
		}

		setIsPressed(boo);

		timeoutRef.current = setTimeout(() => setIsDelete(boo), 1500);
		interRef.current = setInterval(() => {
			setIsVisibleCount((prevcount) => {
				if (prevcount > 0) {
					return prevcount - 1;
				}
				return prevcount;
			});
		}, 167);
	};

	return (
		<div className="flex flex-col items-center justify-center h-screen w-full bg-stone-50">
			<div className="grid grid-cols-3 gap-2">
				<AnimatePresence>
					{!isDelete &&
						visibleItems.slice(0, visibleCount).map((items, idx) => (
							<motion.div
								initial={{ opacity: 0, scale: 0 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0 }}
								key={idx}
								className={`rounded-xl border-2 border-white w-20 h-20 shadow-md bg-cover bg-center`}
								style={{ backgroundImage: `url('${items.img}')` }}
							>
								{/* <Image src={items.img} alt="unplash" width={100} height={100} /> */}
							</motion.div>
						))}
				</AnimatePresence>
			</div>

			<button
				className={`mt-6 rounded-full px-6 py-2 text-slate-600 cursor-pointer flex items-center justify-center relative overflow-clip ${
					!isDelete ? "bg-gray-300" : "bg-red-400"
				}`}
				onPointerDown={() => handleWithPressed(true)}
				onPointerUp={() => handleWithPressed(false)}
			>
				{!isDelete ? (
					<>
						<motion.div
							className="bg-red-400 h-9 w-0.5 absolute -left-0.5"
							animate={{
								scale: isPressed ? 150 : 1,
							}}
							transition={{
								ease: "easeIn",
								duration: 1.5,
							}}
						></motion.div>
						Hold to delete
					</>
				) : (
					<div className="flex items-center gap-2 text-sm">
						<div onClick={() => setIsDelete(false)}>Cancel</div>
						<div className="py-2 px-4 rounded-full text-white bg-red-600">
							Delete
						</div>
					</div>
				)}
			</button>
		</div>
	);
}
