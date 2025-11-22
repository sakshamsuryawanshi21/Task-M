import React, { useState } from "react";
import { updateTask } from "../../api/Tusk";

const EditTask = ({ task, onClose, onUpdated }) => {
  const [title, setTitle] = useState(task.title || "");
  const [description, setDescription] = useState(task.description || "");
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    try {
      setLoading(true);

      // Handle both id and _id cases
      const taskId = task.id || task._id;

      await updateTask(taskId, { title, description });

      onUpdated(); // Refresh tasks
      onClose(); // Close modal
    } catch (err) {
      console.error("UPDATE FAILED:", err);
      alert("Update failed — check backend console");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-[#0F1629] w-96 p-6 rounded-xl shadow-xl border border-white/10">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-white">Edit Task</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white px-2 text-xl"
          >
            ✕
          </button>
        </div>

        {/* Title Input */}
        <label className="text-gray-300 text-sm">Title</label>
        <input
          className="w-full mt-1 p-2 mb-4 rounded bg-[#1A2238] border border-white/10 text-white focus:outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter title"
        />

        {/* Description Input */}
        <label className="text-gray-300 text-sm">Description</label>
        <textarea
          className="w-full mt-1 p-2 mb-4 rounded bg-[#1A2238] border border-white/10 text-white focus:outline-none"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter description"
          rows={3}
        />

        {/* Footer Buttons */}
        <div className="flex justify-end gap-3">

          <button
            className="px-4 py-2 bg-gray-600/40 text-gray-300 rounded-lg hover:bg-gray-600"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            className="px-4 py-2 bg-blue-600 rounded-lg text-white hover:bg-blue-700 disabled:opacity-50"
            onClick={handleUpdate}
            disabled={loading}
          >
            {loading ? "Updating..." : "Update"}
          </button>

        </div>
      </div>
    </div>
  );
};

export default EditTask;
