import React, { useEffect, useState } from "react";
import { getLogs } from "../../api/Tusk";

const LogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const logsPerPage = 5;

  const loadLogs = async () => {
    try {
      const data = await getLogs();
      setLogs(data.logs || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  // Pagination
  const indexOfLast = currentPage * logsPerPage;
  const indexOfFirst = indexOfLast - logsPerPage;
  const currentLogs = logs.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(logs.length / logsPerPage);

  return (
    <div className="text-white">

      <h1 className="text-xl font-semibold mb-6">Audit Logs</h1>

      <div className="bg-[#0F1629] p-6 rounded-xl border border-white/10 shadow-md">

        {logs.length === 0 ? (
          <p className="text-gray-400">No logs found</p>
        ) : (
          <>
            {/* TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="text-gray-300 text-sm border-b border-white/10">
                    <th className="py-3 text-left">Timestamp</th>
                    <th className="py-3 text-left">Action</th>
                    <th className="py-3 text-left">Task ID</th>
                    <th className="py-3 text-left">Notes</th>
                  </tr>
                </thead>

                <tbody>
                  {currentLogs.map((log, i) => (
                    <tr key={i} className="border-b border-white/5">
                      
                      {/* Timestamp */}
                      <td className="py-3 text-sm text-gray-300">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>

                      {/* Action badge */}
                      <td className="py-3">
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-semibold
                          ${
                            log.action === "Create Task"
                              ? "bg-green-700/40 text-green-400"
                              : log.action === "Update Task"
                              ? "bg-orange-600/40 text-orange-400"
                              : "bg-red-600/40 text-red-400"
                          }`}
                        >
                          {log.action}
                        </span>
                      </td>

                      {/* Task ID */}
                      <td className="py-3 text-sm text-gray-300">
                        {log.taskId || "—"}
                      </td>

                      {/* Notes */}
                      <td className="py-3 text-sm text-gray-500">—</td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6 text-gray-300 text-sm">

              <span>
                Showing {currentLogs.length} of {logs.length} logs
              </span>

              <div className="flex gap-2">
                {/* Prev */}
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  className="px-3 py-1 bg-[#1A2238] rounded-lg disabled:opacity-40"
                >
                  Prev
                </button>

                {/* Page */}
                <button className="px-4 py-1 bg-[#1A2238] rounded-lg">
                  Page {currentPage}
                </button>

                {/* Next */}
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="px-3 py-1 bg-[#1A2238] rounded-lg disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LogsPage;
