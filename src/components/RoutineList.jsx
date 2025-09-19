import React, { useCallback, useEffect } from "react";
import RoutineCard from "./RoutineCard";

const RoutineList = ({ tasks, onRemove, userId, onUpdate }) => {
	// const removeTask = useCallback((task) => {
	// 	tasks = tasks.filter((item) => item.title != task.title);
	// 	console.log(tasks);

	return (
		<div className=''>
			{tasks.map((task, index) => (
				<RoutineCard
					key={index}
					task={task}
					onRemove={onRemove}
					userId={userId}
					onUpdate={onUpdate}
				/>
			))}
		</div>
	);
};

export default RoutineList;
