import React, { useState } from "react";
import { deleteTask } from "../../api/Tusk";
import EditTask from "./EditTask";

const List = ({ tasks = [], onDeleted, onUpdated }) => {
  const [editTask, setEditTask] = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await deleteTask(id);
      onDeleted(); // reload tasks
    } catch (err) {
      console.error(err);
      alert("Failed to delete task");
    }
  };

  return (
    <div className="bg-[rgb(10,22,40)] p-4 rounded border border-[rgb(39,62,100)]">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-[rgb(39,62,100)] text-gray-300">
            <th className="p-2">ID</th>
            <th className="p-2">Title</th>
            <th className="p-2">Description</th>
            <th className="p-2">Created At</th>
            <th className="p-2 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center text-gray-400 p-4">
                No tasks found
              </td>
            </tr>
          ) : (
            tasks.map((task) => (
              <tr key={task._id || task.id} className="border-b border-[rgb(39,62,100)] text-white">
                <td className="p-2 font-mono text-xs text-gray-400">
                  {(task._id || task.id).slice(0, 8)}...
                </td>
                <td className="p-2">{task.title}</td>
                <td className="p-2">{task.description}</td>
                <td className="p-2 text-sm">{task.createdAt ? new Date(task.createdAt).toLocaleString() : "N/A"}</td>
                <td className="p-2 text-right">
                  <div className="flex gap-2 justify-end">
                    {/* Edit Button */}
                    <button
                      className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded transition"
                      onClick={() => setEditTask(task)}
                    >
                      Edit
                    </button>

                    {/* Delete Button */}
                    <button
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded transition"
                      onClick={() => handleDelete(task._id || task.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Edit Task Modal */}
      {editTask && (
        <EditTask
          task={editTask}
          onClose={() => setEditTask(null)}
          onUpdated={onUpdated} // reload after edit
        />
      )}
    </div>
  );
};

export default List;

// import React from "react";
// import { deleteTask } from "../../api/Tusk";

// const List = ({ tasks = [], onEdit = () => {}, onDeleted = () => {} }) => {
//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this task?")) return;

//     try {
//       await deleteTask(id);
//       onDeleted(); // reload
//     } catch (err) {
//       console.error(err);
//       alert("Failed to delete task");
//     }
//   };

//   return (
//     <div className="bg-[rgb(10,22,40)] p-4 rounded border border-[rgb(39,62,100)]">
//       <table className="w-full text-left">
//         <thead>
//           <tr className="border-b border-[rgb(39,62,100)] text-gray-300">
//             <th className="p-2">Title</th>
//             <th className="p-2">Description</th>
//             <th className="p-2">Created At</th>
//             <th className="p-2 text-right">Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {tasks.length === 0 ? (
//             <tr>
//               <td colSpan="4" className="text-center text-gray-400 p-4">
//                 No tasks found
//               </td>
//             </tr>
//           ) : (
//             tasks.map((task) => (
//               <tr key={task.id} className="border-b border-[rgb(39,62,100)] text-white">
//                 <td className="p-2">{task.title}</td>
//                 <td className="p-2">{task.description}</td>
//                 <td className="p-2">{new Date(task.createdAt).toLocaleString()}</td>

//                 <td className="p-2 text-right flex gap-2 justify-end">
//                   <button
//                     className="px-3 py-1 bg-yellow-600 rounded"
//                     onClick={() => onEdit(task)}
//                   >
//                     Edit
//                   </button>

//                   <button
//                     className="px-3 py-1 bg-red-600 rounded"
//                     onClick={() => handleDelete(task.id)}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>

//       </table>
//     </div>
//   );
// };

// export default List;
