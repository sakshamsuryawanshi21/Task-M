import React from 'react';
import { LuRocket } from "react-icons/lu";
import TasksPage from '../tasks/TasksPage';
// import Main from '../tasks/Main';

const Headvar = () => {
  return (
    <>
      <div className="w-full bg-[rgb(10,22,40)] border border-[rgb(39,62,100)] h-16 flex items-center px-6 justify-between shadow">
        <div className="flex items-center gap-2">
          <LuRocket size={18} color="#b1aeae" />
          <h1 className="text-white text-base font-semibold">Tasks</h1>
        </div>

        <span className="border border-[rgb(39,62,100)] rounded-xl px-2 py-0.5 text-xs text-gray-300">
          v1.0
        </span>
      </div>

      <div className='p-3 flex gap-4 bg-[rgb(10,22,40)]'>
        <button className='border border-[rgb(39,62,100)] rounded-xl px-2 py-0.5 text-sm 
        text-gray-300 hover:bg-[rgb(39,62,100)] hover:text-white transition'>
          Tasks
        </button>

        <button className='border border-[rgb(39,62,100)] rounded-xl px-2 py-0.5 text-sm 
        text-gray-300 hover:bg-[rgb(39,62,100)] hover:text-white transition'>
          Audit Logs
        </button>
      </div>
      {/* <Main/> */}
      <TasksPage/>
     
    </>
  );
};

export default Headvar;
