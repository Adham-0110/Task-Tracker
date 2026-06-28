function EmptyState({ onAdd }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {/* Illustration icon */}
      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-5">
        <svg
          className="w-10 h-10 text-slate-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
      </div>

      <h3 className="text-slate-700 font-semibold text-xl mb-2">No tasks found</h3>
      <p className="text-slate-400 text-sm mb-6 max-w-xs">
        You're all clear! Create a new task to get started.
      </p>

      <button
        onClick={onAdd}
        className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
      >
        + Add Task
      </button>
    </div>
  );
}

export default EmptyState;
