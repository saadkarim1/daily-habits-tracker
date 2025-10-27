import { useCallback, useEffect, useState } from "react";
import "./App.css";
import AddRoutineForm from "./components/AddRoutineForm";
import UserList from "./components/UserList";
import Test from "./components/Test";

function App() {
	const users1 = [
		{
			id: 1,
			name: "karim",
			tasks: [
				{ id: 1, title: "coding", status: true },
				{ id: 2, title: "sport", status: false },
			],
		},
		{
			id: 2,
			name: "ayoub",
			tasks: [
				{ id: 1, title: "coding", status: true },
				{ id: 2, title: "sport", status: false },
			],
		},
		{
			id: 3,
			name: "malak",
			tasks: [
				{ id: 1, title: "coding", status: true },
				{ id: 2, title: "sport", status: false },
			],
		},
		{
			id: 4,
			name: "aya",
			tasks: [
				{ id: 1, title: "coding", status: true },
				{ id: 2, title: "sport", status: false },
			],
		},
	];
	const [users, setUsers] = useState([]);
	useEffect(() => {
		setUsers(JSON.parse(localStorage.getItem("users")));
		if (!users) {
			console.log("dfsdfd");
			localStorage.setItem("users", JSON.stringify(users1));
			setUsers(JSON.parse(localStorage.getItem("users")));
		}
	}, []);

	const handleClickEvent = useCallback((userName, task) => {
		let lastId;
		setUsers(
			users.map((user) => {
				if (user.name == userName) {
					lastId = user.tasks[user.tasks.length - 1]?.id || 0;
					user.tasks = [
						...user.tasks,
						{
							id: lastId + 1,
							title: task,
							status: false,
						},
					];
					// console.log(user.tasks);
					localStorage.setItem("users", JSON.stringify(users));
				}
				return user;
			})
		);
	});

	const removeTask = useCallback((task, userId) => {
		setUsers(
			users.map((user) => {
				if (userId == user.id) {
					user.tasks = user.tasks.filter((item) => item.id != task.id);
					localStorage.setItem("users", JSON.stringify(users));
					console.log(user.tasks);
				}
				return user;
			})
		);
	});

	const updateTask = useCallback((task, userId) => {
		// console.log(task, userId);
		setUsers(
			users.map((user) => {
				if (user.id == userId) {
					user.tasks = user.tasks.map((item) => {
						if (item.id == task.id) {
							item.status = !task.status;
							localStorage.setItem("users", JSON.stringify(users));
						}
						return item;
					});
				}
				return user;
			})
		);
	});
	return (
		<div className='container mx-auto my-14'>
			<h1 className='text-center font-bold text-5xl tracking-wide'>
				Daily Habits Tracker{" "}
			</h1>
			<AddRoutineForm users={users} onAdd={handleClickEvent} />

			<UserList users={users} onRemove={removeTask} onUpdate={updateTask} />
			{/* <Test /> */}
		</div>
	);
}

export default App;
