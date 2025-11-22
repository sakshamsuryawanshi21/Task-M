import React, { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import CreateTask from "./CreateTask";
import List from "./List";
import { getTasks } from "../../api/Tusk";

function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  
  // Pagination & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalTasks, setTotalTasks] = useState(0);
  const [loading, setLoading] = useState(false);
  const tasksPerPage = 5;

  const loadTasks = async () => {
    try {
      setLoading(true);
      const res = await getTasks(searchQuery, currentPage, tasksPerPage);
      setTasks(res.tasks || []);
      setTotalTasks(res.total || 0);
    } catch (err) {
      console.error('Failed to load tasks:', err);
      alert('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [searchQuery, currentPage]);

  // Handle search input
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  // Calculate total pages
  const totalPages = Math.ceil(totalTasks / tasksPerPage);

  return (
    <>
      <div className="p-5 flex justify-between mb-6 bg-[rgb(10,22,40)] border border-black">
        
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-2 text-gray-400">
            <CiSearch size={20} />
          </span>
          <input
            type="text"
            placeholder="Search by title or description"
            value={searchQuery}
            onChange={handleSearchChange}
            className="border px-9 py-2 rounded w-64 bg-[rgb(10,22,40)] text-white placeholder-gray-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setCurrentPage(1);
              }}
              className="absolute inset-y-0 right-2 flex items-center text-gray-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={() => setShowModal(true)}
        >
          + Create Task
        </button>
      </div>

      {showModal && (
        <CreateTask 
          onClose={() => setShowModal(false)} 
          onTaskAdded={() => {
            setCurrentPage(1); // Go to first page to see new task
            loadTasks();
          }} 
        />
      )}

      {/* Loading State */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-400 mt-4">Loading tasks...</p>
        </div>
      ) : totalTasks === 0 ? (
        /* No Results Message - Only show when no tasks at all */
        <div className="text-center py-12 bg-[rgb(10,22,40)] rounded border border-[rgb(39,62,100)]">
          <p className="text-gray-400 text-lg">
            {searchQuery ? 'No tasks found matching your search.' : 'No tasks yet. Create your first task!'}
          </p>
        </div>
      ) : (
        <>
          {/* Task List */}
          <List tasks={tasks} onDeleted={loadTasks} onUpdated={loadTasks} />

          {/* Pagination Controls - Only show when more than 1 page */}
          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-between bg-[rgb(10,22,40)] p-4 rounded border border-[rgb(39,62,100)]">
              {/* Page Info */}
              <div className="text-gray-300 text-sm">
                Showing {((currentPage - 1) * tasksPerPage) + 1} to {Math.min(currentPage * tasksPerPage, totalTasks)} of {totalTasks} tasks
              </div>

              {/* Pagination Buttons */}
              <div className="flex items-center gap-2">
                {/* First Page Button */}
                <button
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                  className="px-3 py-2 border border-[rgb(39,62,100)] rounded text-white hover:bg-[rgb(39,62,100)] disabled:opacity-50 disabled:cursor-not-allowed transition"
                  title="First page"
                >
                  «
                </button>

                {/* Previous Page Button */}
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-[rgb(39,62,100)] rounded text-white hover:bg-[rgb(39,62,100)] disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Previous
                </button>

                {/* Page Numbers */}
                <div className="flex gap-1">
                  {[...Array(totalPages)].map((_, index) => {
                    const pageNum = index + 1;
                    // Show first, last, current, and adjacent pages
                    if (
                      pageNum === 1 ||
                      pageNum === totalPages ||
                      (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                    ) {
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`px-4 py-2 rounded transition ${
                            currentPage === pageNum
                              ? 'bg-blue-600 text-white'
                              : 'border border-[rgb(39,62,100)] text-white hover:bg-[rgb(39,62,100)]'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    } else if (
                      pageNum === currentPage - 2 ||
                      pageNum === currentPage + 2
                    ) {
                      return <span key={pageNum} className="px-2 text-gray-400">...</span>;
                    }
                    return null;
                  })}
                </div>

                {/* Next Page Button */}
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-[rgb(39,62,100)] rounded text-white hover:bg-[rgb(39,62,100)] disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Next
                </button>

                {/* Last Page Button */}
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 border border-[rgb(39,62,100)] rounded text-white hover:bg-[rgb(39,62,100)] disabled:opacity-50 disabled:cursor-not-allowed transition"
                  title="Last page"
                >
                  »
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}

export default TasksPage;