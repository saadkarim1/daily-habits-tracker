import React, { useCallback } from "react";
import UserCard from "./UserCard";

const UserList = ({ users, onRemove, onUpdate }) => {
	return (
		<div className=' flex items-start justify-between'>
			{users?.map((user) => (
				<UserCard
					user={user}
					key={user.id}
					onRemove={onRemove}
					onUpdate={onUpdate}
				/>
			))}
		</div>
	);
};

export default UserList;
