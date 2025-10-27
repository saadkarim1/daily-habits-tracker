import React, { useCallback, useEffect } from "react";
import RoutineCard from "./RoutineCard";

const RoutineList = ({ tasks, onRemove, userId, onUpdate }) => {


	return (
		<div className=''>
			{tasks.map((task) => (
				<RoutineCard
					key={task.id}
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
