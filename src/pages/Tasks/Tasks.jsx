import { useState, useMemo } from "react";
import { useTaskContext } from "../../context/TaskContext";
import TaskCard from "../../components/TaskCard/TaskCard";
import TaskForm from "../../components/TaskForm/TaskForm";
import FilterBar from "../../components/FilterBar/FilterBar";
import styles from "./Tasks.module.css";

export default function Tasks() {
  const { state, dispatch } = useTaskContext();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ search: "", status: "", priority: "" });

  const filteredTasks = useMemo(() => {
    return state.tasks.filter((task) => {
      const matchSearch = task.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        task.description.toLowerCase().includes(filters.search.toLowerCase());
      const matchStatus = !filters.status || task.status === filters.status;
      const matchPriority = !filters.priority || task.priority === filters.priority;
      return matchSearch && matchStatus && matchPriority;
    });
  }, [state.tasks, filters]);

  function handleSubmit(formData) {
    if (editingTask) {
      dispatch({ type: "UPDATE_TASK", payload: { ...editingTask, ...formData } });
    } else {
      dispatch({ type: "ADD_TASK", payload: formData });
    }
    setShowForm(false);
    setEditingTask(null);
  }

  function handleEdit(task) {
    setEditingTask(task);
    setShowForm(true);
  }

  function handleDelete(id) {
    if (window.confirm("¿Eliminar esta tarea?")) {
      dispatch({ type: "DELETE_TASK", payload: id });
    }
  }

  function handleCancel() {
    setShowForm(false);
    setEditingTask(null);
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Tareas</h1>
          <p className={styles.pageSubtitle}>
            {filteredTasks.length} de {state.tasks.length} tareas
          </p>
        </div>
        <button className={styles.newBtn} onClick={() => setShowForm(true)}>
          + Nueva tarea
        </button>
      </div>

      <FilterBar filters={filters} onChange={setFilters} />

      {filteredTasks.length === 0 ? (
        <div className={styles.empty}>
          <p>No se encontraron tareas con los filtros aplicados.</p>
          <button className={styles.clearLink} onClick={() => setFilters({ search: "", status: "", priority: "" })}>
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredTasks.map((task) => {
            const project = state.projects.find((p) => p.id === task.projectId);
            return (
              <TaskCard
                key={task.id}
                task={task}
                projectName={project?.name}
                onToggleStatus={(id) => dispatch({ type: "TOGGLE_STATUS", payload: id })}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            );
          })}
        </div>
      )}

      {showForm && (
        <TaskForm
          initialData={editingTask}
          projects={state.projects}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}
