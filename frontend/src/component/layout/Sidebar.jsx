// Sidebar.jsx
import React from "react";
import { MdTaskAlt, MdHistory } from "react-icons/md";

const Sidebar = ({ setCurrentPage }) => {
  return (
    <div className="w-64 h-screen bg-[rgb(2,23,60)] p-6 text-white">
      <div className="flex items-center gap-2 mb-10 mt-4">
        <MdTaskAlt size={28} color="rgb(177,174,174)" />
        <h1 className="text-xl font-semibold text-[rgb(177,174,174)]">
          Task Manager
        </h1>
      </div>

      <div className="space-y-3 text-gray-300">
        <div
          className="flex gap-3 items-center hover:bg-white/10 p-2 rounded cursor-pointer"
          onClick={() => setCurrentPage("tasks")}
        >
          <MdTaskAlt size={22} />
          <span>Tasks</span>
        </div>
        <div
          className="flex gap-3 items-center hover:bg-white/10 p-2 rounded cursor-pointer"
          onClick={() => setCurrentPage("logs")}
        >
          <MdHistory size={22} />
          <span>Audit Logs</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
























































// import React from 'react'
// import { MdTaskAlt } from "react-icons/md";
// import { FaTasks } from "react-icons/fa";
// import { MdOutlineHistory } from "react-icons/md";

// const Navbar = () => {
//   return (
//     <>    
//   <div className="fixed w-1/5 bg-[rgb(2,23,60)] h-screen flex flex-col p-0">
//     <div className='flex gap-2 p-4 mb-10 items-center cursor-pointer mt-7'>
//       <MdTaskAlt size={30} color="rgb(177,174,174)" />
//       <h1 className="text-[rgb(177,174,174)] font-semibold text-xl">
//         Task Manager
//       </h1>
//     </div>
//      {/* Section */}
//       <div className="pl-6">
//         <span className="text-[rgb(177,174,174)] text-sm-bold">Main</span>
//       </div>
      
// {/* Menu Items */}
//       <div className="mt-1 flex flex-col">
//         <div className="flex items-center gap-2 px-6 py-2 mt-2 text-gray-400 hover:text-white hover:bg-[rgb(11,41,76)] rounded-lg cursor-pointer ">
//           <FaTasks size={17} />
//           <span>Tasks</span>
//         </div>
//         <div className="flex items-center gap-2 px-6 py-2 mt-2 text-gray-400 hover:text-white hover:bg-[rgb(11,41,76)] rounded-lg cursor-pointer">
//           <MdOutlineHistory size={19} />
//           <span>Audit Logs</span>
//         </div>
//       </div>

//   </div>
//     </>
//   );
// };

// export default Navbar;
