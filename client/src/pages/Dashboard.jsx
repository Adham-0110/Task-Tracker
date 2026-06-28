import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import * as taskApi from '../services/taskApi';
import DashboardCard from '../components/DashboardCard';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import DeleteModal from '../components/DeleteModal';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

function Dashboard() {
  // --- State ---
  const [tasks, setTasks]           = useState([]);
  const [stats, setStats]           = useState({ total: 0, todo: 0, inProgress: 0, done: 0, overdue: 0 });
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState('');
  const [filters, setFilters]       = useState({ status: '', priority: '', sort: '' });
  const [showForm, setShowForm]     = useState(false);
  const [editingTask, setEditingTask] = useState(null);   
  const [taskToDelete, setTaskToDelete] = useState(null); 

  // --- Data Fetching ---

  const fetchTasks = async () => {
    try {
      setLoading(true);

      // Build the query params object; empty strings are ignored by the API
      const params = { search, ...filters };

      // Fetch tasks and stats in parallel for efficiency
      const [tasksRes, statsRes] = await Promise.all([
        taskApi.getTasks(params),
        taskApi.getStats(),
      ]);

      setTasks(tasksRes.data.tasks);
      setStats(statsRes.data.stats);
    } catch (error) {
      toast.error('Failed to load tasks. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch whenever the user changes the search query or any filter
  useEffect(() => {
    fetchTasks();
  }, [search, filters]);

  // --- CRUD Handlers ---
  const handleCreate = async (data) => {
    try {
      await taskApi.createTask(data);
      toast.success('Task created successfully!');
      setShowForm(false);
      fetchTasks(); // Refresh the list and stats
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create task');
    }
  };

  const handleUpdate = async (data) => {
    try {
      await taskApi.updateTask(editingTask._id, data);
      toast.success('Task updated successfully!');
      setEditingTask(null);
      setShowForm(false);
      fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task');
    }
  };

  const handleDelete = async () => {
    try {
      await taskApi.deleteTask(taskToDelete._id);
      toast.success('Task deleted.');
      setTaskToDelete(null);
      fetchTasks();
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };

  // --- Modal Helpers ---
  const openCreateForm = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  // --- Render ---
  return (
    <div className="flex flex-col gap-6">

      {/* Page heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">Track and manage all your tasks in one place.</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <DashboardCard label="Total Tasks"  count={stats.total}      color="indigo" />
        <DashboardCard label="To Do"        count={stats.todo}       color="blue"   />
        <DashboardCard label="In Progress"  count={stats.inProgress} color="yellow" />
        <DashboardCard label="Done"         count={stats.done}       color="green"  />
        <DashboardCard label="Overdue"      count={stats.overdue}    color="red"    />
      </div>

      {/* Search + Filters + New Task button */}
      <div className="flex flex-col lg:flex-row gap-3 items-start lg:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 flex-1 w-full">
          <div className="sm:w-64">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <FilterBar filters={filters} onChange={setFilters} />
        </div>

        <button
          onClick={openCreateForm}
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition whitespace-nowrap flex-shrink-0"
        >
          + New Task
        </button>
      </div>

      {/* Task Grid */}
      {loading ? (
        <Loader />
      ) : tasks.length === 0 ? (
        <EmptyState onAdd={openCreateForm} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={openEditForm}
              onDelete={setTaskToDelete}
            />
          ))}
        </div>
      )}

      {/* Task Form Modal (create or edit) */}
      {showForm && (
        <TaskForm
          onSubmit={editingTask ? handleUpdate : handleCreate}
          onClose={closeForm}
          editingTask={editingTask}
        />
      )}

      {/* Delete Confirmation Modal */}
      {taskToDelete && (
        <DeleteModal
          task={taskToDelete}
          onConfirm={handleDelete}
          onCancel={() => setTaskToDelete(null)}
        />
      )}
    </div>
  );
}

export default Dashboard;
