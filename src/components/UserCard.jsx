import React, { useCallback, useEffect, useState } from "react";
import RoutineList from "./RoutineList";

const colors = [
	{ primary: "#D4CEFF", seconday: "#432FAD" },
	{ primary: "#F9E8CC", seconday: "#C27020" },
	{ primary: "#FBC6C6", seconday: "#D42117" },
	{ primary: "#C9E3FF", seconday: "#00498C" },
];



const UserCard = ({ user, onRemove, onUpdate }) => {

	
	const TasksLength = user.tasks.length;
	const completedTasksLength = user.tasks.filter(
		(item) => item.status == true
	).length;
	const progress =
		TasksLength > 0 ? (completedTasksLength / TasksLength) * 100 : 0;

	return (
		<div
			className={`w-[20%] rounded-2xl   py-6 px-3`}
			style={{ backgroundColor: `${colors[user.id - 1].primary}` }}
		>
			<div className='my-6 flex flex-col items-center justify-center '>
				<img
					src='src/assets/karim.png'
					alt=''
					className={`bg-white w-[70px] h-[70px] rounded-full border-2 border-dashed   border-[#00498C]`}
					style={{ borderColor: `${colors[user.id - 1].seconday}` }}
				/>
				<div
					style={{ color: `${colors[user.id - 1].seconday}` }}
					className={`font-bold text-xl text-[#00498C] capitalize`}
				>
					{user.name}
				</div>
			</div>
			<div>
				<div className='w-full h-[10px] bg-white rounded-full'>
					{/* <div className='w-full h-[10px] bg-[#fff] rounded-full'></div> */}
					<div
						className={` h-full  rounded-full`}
						style={{
							width: `${progress}%`,
							backgroundColor: `${colors[user.id - 1].seconday}`,
						}}
					></div>
				</div>
			</div>
			<RoutineList
				tasks={user.tasks}
				onRemove={onRemove}
				userId={user.id}
				onUpdate={onUpdate}
			/>
		</div>
	);
};

export default UserCard;
