import { useTaskContext } from "../../context/TaskContext";
import styles from "./Projects.module.css";

export default function Projects() {
  const { state } = useTaskContext();

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Proyectos</h1>
        <p className={styles.pageSubtitle}>Vista general de proyectos activos</p>
      </div>

      <div className={styles.grid}>
        {state.projects.map((project) => {
          const tasks = state.tasks.filter((t) => t.projectId === project.id);
          const pendientes = tasks.filter((t) => t.status === "pendiente").length;
          const enProgreso = tasks.filter((t) => t.status === "en progreso").length;
          const completadas = tasks.filter((t) => t.status === "completada").length;
          const pct = tasks.length > 0 ? Math.round((completadas / tasks.length) * 100) : 0;

          return (
            <div key={project.id} className={styles.projectCard}>
              <div className={styles.projectHeader}>
                <h2 className={styles.projectName}>{project.name}</h2>
                <span className={styles.pct}>{pct}%</span>
              </div>

              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${pct}%` }} />
              </div>

              <div className={styles.stats}>
                <span className={styles.stat}>
                  <span className={styles.dot} style={{ background: "#f59e0b" }} />
                  {pendientes} pendientes
                </span>
                <span className={styles.stat}>
                  <span className={styles.dot} style={{ background: "#2563eb" }} />
                  {enProgreso} en progreso
                </span>
                <span className={styles.stat}>
                  <span className={styles.dot} style={{ background: "#16a34a" }} />
                  {completadas} completadas
                </span>
              </div>

              {tasks.length === 0 && (
                <p className={styles.empty}>Sin tareas asignadas</p>
              )}
            </div>
          );
        })}
      </div>

      <p className={styles.note}>
        💡 En la siguiente evaluación se agregará CRUD completo de proyectos.
      </p>
    </div>
  );
}
