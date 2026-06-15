import styles from "./TaskCard.module.css";

const PRIORITY_LABELS = { alta: "Alta", media: "Media", baja: "Baja" };
const STATUS_LABELS = { pendiente: "Pendiente", "en progreso": "En Progreso", completada: "Completada" };

export default function TaskCard({ task, projectName, onToggleStatus, onEdit, onDelete }) {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "completada";

  return (
    <div className={`${styles.card} ${styles[task.status.replace(" ", "_")]} ${isOverdue ? styles.overdue : ""}`}>
      <div className={styles.header}>
        <span className={`${styles.priority} ${styles[`priority_${task.priority}`]}`}>
          {PRIORITY_LABELS[task.priority]}
        </span>
        <span className={`${styles.status}`}>
          {STATUS_LABELS[task.status]}
        </span>
      </div>

      <h3 className={styles.title}>{task.title}</h3>

      {task.description && (
        <p className={styles.description}>{task.description}</p>
      )}

      <div className={styles.meta}>
        {projectName && <span className={styles.project}>📁 {projectName}</span>}
        {task.dueDate && (
          <span className={`${styles.dueDate} ${isOverdue ? styles.dueDateOverdue : ""}`}>
            📅 {new Date(task.dueDate + "T12:00:00").toLocaleDateString("es-CL")}
          </span>
        )}
      </div>

      <div className={styles.actions}>
        <button className={styles.btnToggle} onClick={() => onToggleStatus(task.id)} title="Cambiar estado">
          {task.status === "completada" ? "↩ Reabrir" : "✓ Avanzar"}
        </button>
        <button className={styles.btnEdit} onClick={() => onEdit(task)} title="Editar tarea">
          ✏ Editar
        </button>
        <button className={styles.btnDelete} onClick={() => onDelete(task.id)} title="Eliminar tarea">
          🗑
        </button>
      </div>
    </div>
  );
}
