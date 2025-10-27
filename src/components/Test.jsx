import React from "react";
import { FiMail } from "react-icons/fi";

const Test = () => {
	return (
		<button className='group mx-auto cursor-pointer hover:bg-sky-500 hover:w-20 hover:text-white bg-[#e8e8e8] rounded-full h-10 w-10 flex items-center justify-center transition-all duration-500 ease-in-out'>
			<span className='group-hover:opacity-0 group-hover:-translate-y-2.5 transition-all duration-500 ease-in-out absolute opacity-100'>
				<FiMail />
			</span>
			<span className='opacity-0 translate-y-2 group-hover:opacity-100 group-hover:-translate-y-0 transition-all duration-500 ease-in-out'>
				message
			</span>
		</button>
	);
};

export default Test;
