import React, { useCallback } from "react";
import UserCard from "./UserCard";

const UserList = ({ users, onRemove, userId, onUpdate }) => {
	return (
		<div className=' flex items-start justify-between'>
			{users.map((user, index) => (
				<UserCard
					user={user}
					key={index}
					onRemove={onRemove}
					userId={userId}
					onUpdate={onUpdate}
				/>
			))}
		</div>
	);
};

export default UserList;
