const statusStyles = {
  todo:          'bg-slate-100  text-slate-600',
  'in-progress': 'bg-blue-100   text-blue-700',
  done:          'bg-green-100  text-green-700',
};

const priorityStyles = {
  low:    'bg-green-50  text-green-600  border border-green-200',
  medium: 'bg-yellow-50 text-yellow-600 border border-yellow-200',
  high:   'bg-red-50    text-red-600    border border-red-200',
};

const statusLabels = {
  todo:          'To Do',
  'in-progress': 'In Progress',
  done:          'Done',
};

function TaskCard({ task, onEdit, onDelete }) {
  // A task is overdue if its dueDate has passed and it isn't done yet
  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== 'done';

  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
      {/* Title + Status badge */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-slate-800 text-base leading-snug line-clamp-2">
          {task.title}
        </h3>
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0 ${statusStyles[task.status]}`}
        >
          {statusLabels[task.status]}
        </span>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Footer: priority badge + due date + action buttons */}
      <div className="flex items-center justify-between flex-wrap gap-2 mt-auto pt-3 border-t border-slate-100">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`text-xs font-medium px-2 py-1 rounded-md capitalize ${priorityStyles[task.priority]}`}
          >
            {task.priority}
          </span>

          {formattedDate && (
            <span
              className={`text-xs ${
                isOverdue ? 'text-red-500 font-semibold' : 'text-slate-400'
              }`}
            >
              {isOverdue ? '⚠ Overdue · ' : 'Due '}
              {formattedDate}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(task)}
            className="text-xs text-indigo-600 hover:text-indigo-800 font-medium px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task)}
            className="text-xs text-red-500 hover:text-red-700 font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
