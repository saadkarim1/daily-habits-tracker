import React, { useEffect, useState } from "react";

const colors = [
	{ primary: "#D4CEFF", seconday: "#432FAD" },
	{ primary: "#F9E8CC", seconday: "#C27020" },
	{ primary: "#FBC6C6", seconday: "#D42117" },
	{ primary: "#C9E3FF", seconday: "#00498C" },
];

const RoutineCard = ({ task, onRemove, userId, onUpdate }) => {
	const [check, setCheck] = useState(task.status);
	return (
		<div className='bg-white rounded-md flex items-center justify-between my-3'>
			<label
				htmlFor=''
				className='group w-[75%] flex items-center space-x-2 p-2'
				onClick={() => {
					setCheck(!check);
					onUpdate(task, userId);
					console.log("check", check);
					console.log("task.status", check);
				}}
			>
				<div
					style={{
						backgroundColor: `${
							check
								? `${colors[userId - 1].seconday}`
								: `${colors[userId - 1].primary}`
						}`,
						borderColor: `${colors[userId - 1].seconday}`,
					}}
					className={`w-4.5 h-4.5 cursor-pointer rounded-full border  flex items-center justify-center transition-colors duration-300 ease`}
				>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						viewBox='0 -960 960 960'
						className={`w-[30px] h-[30px] transition-colors duration-300 ease `}
						style={{
							fill: `${check ? `#fff` : `${colors[userId - 1].primary}`}`,
						}}
					>
						<path d='M400-304 240-464l56-56 104 104 264-264 56 56-320 320Z' />
					</svg>
				</div>
				<span className={`${check ? "line-through" : ""} capitalize`}>
					{task.title}
				</span>
			</label>
			<div className='w-[15%]'>
				<svg
					xmlns='http://www.w3.org/2000/svg'
					viewBox='0 -960 960 960'
					className={`w-[34px] h-[34px] cursor-pointer fill-[#e3e3e3] hover:fill-[#0053AA] transition-all duration-300 ease-in-out`}
					onClick={() => onRemove(task, userId)}
				>
					<path d='m336-280-56-56 144-144-144-143 56-56 144 144 143-144 56 56-144 143 144 144-56 56-143-144-144 144Z' />
				</svg>
			</div>
		</div>
	);
};

export default RoutineCard;
