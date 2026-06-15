import { useTaskContext } from "../../context/TaskContext";
import { useNavigate } from "react-router-dom";
import styles from "./Home.module.css";

export default function Home() {
  const { state } = useTaskContext();
  const navigate = useNavigate();

  const pendientes = state.tasks.filter((t) => t.status === "pendiente").length;
  const enProgreso = state.tasks.filter((t) => t.status === "en progreso").length;
  const completadas = state.tasks.filter((t) => t.status === "completada").length;
  const total = state.tasks.length;

  const urgentes = state.tasks.filter(
    (t) => t.priority === "alta" && t.status !== "completada"
  );

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Bienvenido a <span>TaskFlow</span></h1>
        <p className={styles.subtitle}>
          Panel de control de <strong>Nexus Studio</strong> — gestión de tareas y proyectos creativos.
        </p>
        <button className={styles.ctaBtn} onClick={() => navigate("/tasks")}>
          Ver todas las tareas →
        </button>
      </div>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.statPendiente}`}>
          <span className={styles.statNumber}>{pendientes}</span>
          <span className={styles.statLabel}>Pendientes</span>
        </div>
        <div className={`${styles.statCard} ${styles.statProgreso}`}>
          <span className={styles.statNumber}>{enProgreso}</span>
          <span className={styles.statLabel}>En progreso</span>
        </div>
        <div className={`${styles.statCard} ${styles.statCompleta}`}>
          <span className={styles.statNumber}>{completadas}</span>
          <span className={styles.statLabel}>Completadas</span>
        </div>
        <div className={`${styles.statCard} ${styles.statTotal}`}>
          <span className={styles.statNumber}>{total}</span>
          <span className={styles.statLabel}>Total</span>
        </div>
      </div>

      {urgentes.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>⚡ Tareas urgentes</h2>
          <ul className={styles.urgentList}>
            {urgentes.slice(0, 5).map((task) => {
              const project = state.projects.find((p) => p.id === task.projectId);
              return (
                <li key={task.id} className={styles.urgentItem}>
                  <span className={styles.urgentDot} />
                  <span className={styles.urgentTitle}>{task.title}</span>
                  {project && <span className={styles.urgentProject}>{project.name}</span>}
                  {task.dueDate && (
                    <span className={styles.urgentDate}>
                      {new Date(task.dueDate + "T12:00:00").toLocaleDateString("es-CL")}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>📁 Proyectos activos</h2>
        <div className={styles.projectsGrid}>
          {state.projects.map((project) => {
            const projectTasks = state.tasks.filter((t) => t.projectId === project.id);
            const done = projectTasks.filter((t) => t.status === "completada").length;
            const pct = projectTasks.length > 0 ? Math.round((done / projectTasks.length) * 100) : 0;
            return (
              <div key={project.id} className={styles.projectCard}>
                <h3 className={styles.projectName}>{project.name}</h3>
                <p className={styles.projectMeta}>{projectTasks.length} tareas · {done} completadas</p>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: `${pct}%` }} />
                </div>
                <span className={styles.projectPct}>{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
