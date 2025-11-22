import React, { useState } from "react";
import { createTask } from "../../api/Tusk";  // correct import

const CreateTask = ({ onClose, onTaskAdded }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!title.trim() || !description.trim()) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      await createTask({ title, description });  
      if (onTaskAdded) onTaskAdded();            // reload list
      onClose();                                 // close modal
    } catch (error) {
      console.log(error);
      alert("Error saving task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-[rgb(10,22,40)] border border-[rgb(39,62,100)] w-96 p-6 rounded-xl shadow-lg">
        
        <h1 className="text-white text-xl font-semibold mb-4">Create Task</h1>

        <label className="text-gray-300 font-medium">Title</label>
        <input
          type="text"
          placeholder="e.g., Plan sprint backlog.."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-[rgb(39,62,100)] mt-2 p-2 rounded mb-3 bg-[rgb(10,22,40)] text-white placeholder-gray-500 focus:outline-none"
        />

        <label className="text-gray-300 font-medium">Description</label>
        <textarea
          placeholder="Add scope, owner and due dates.."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border border-[rgb(39,62,100)] mt-2 p-2 rounded mb-4 bg-[rgb(10,22,40)] text-white placeholder-gray-500 focus:outline-none"
          rows={4}
        ></textarea>

        <div className="flex gap-3 justify-end">
          <button
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Task"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateTask;
