import React, { useState } from "react";

const AddRoutineForm = ({ users, onAdd }) => {
	// const [usersState, setUsersState] = useState(...users);
	const [inputValue, setInputValue] = useState("");
	const [selectedUser, setSelectedUser] = useState("");
	// const handleClickEvent = () => {
	// 	users = users.map((user) => {
	// 		console.log(user);
	// 		if (user.name == selectedUser) {
	// 			user.tasks = [...user.tasks, { title: inputValue, status: false }];
	// 			localStorage.setItem("users", JSON.stringify(users));
	// 		}
	// 	});
	// };
	return (
		<div className='my-10 bg-white flex items-center justify-between  rounded-lg p-3 focus-within:shadow-xl focus-within:scale-[1.03] transition-all duration-500 ease-in-out'>
			<input
				placeholder='New task'
				type='text'
				value={inputValue}
				className='w-[70%] focus:outline-none p-2 border border-[#0053AA] rounded-md'
				onChange={(e) => setInputValue(e.target.value)}
			/>
			<select
				name=''
				id=''
				className='p-2 border border-[#0053AA] rounded-md'
				onChange={(e) => setSelectedUser(e.target.value)}
			>
				<option value=''>Select a member</option>

				{users?.map((user, index) => (
					<option value={`${user.name}`} key={index}>
						{user.name}
					</option>
				))}
			</select>
			<button
				onClick={() => {
					onAdd(selectedUser, inputValue);
					setInputValue("");
				}}
				className='bg-[#0053AA] py-2 px-6 cursor-pointer font-medium text-white rounded-md'
			>
				Add
			</button>
		</div>
	);
};

export default AddRoutineForm;
