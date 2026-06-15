import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <span className={styles.logo}>✦</span>
        <span className={styles.brandName}>TaskFlow</span>
      </div>
      <ul className={styles.navLinks}>
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? styles.active : ""}>
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink to="/tasks" className={({ isActive }) => isActive ? styles.active : ""}>
            Tareas
          </NavLink>
        </li>
        <li>
          <NavLink to="/projects" className={({ isActive }) => isActive ? styles.active : ""}>
            Proyectos
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
