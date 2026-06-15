import styles from "./FilterBar.module.css";

export default function FilterBar({ filters, onChange }) {
  function handleChange(e) {
    const { name, value } = e.target;
    onChange({ ...filters, [name]: value });
  }

  function clearFilters() {
    onChange({ search: "", status: "", priority: "" });
  }

  const hasActiveFilters = filters.search || filters.status || filters.priority;

  return (
    <div className={styles.filterBar}>
      <input
        type="text"
        name="search"
        value={filters.search}
        onChange={handleChange}
        placeholder="Buscar tareas..."
        className={styles.searchInput}
      />

      <select name="status" value={filters.status} onChange={handleChange} className={styles.select}>
        <option value="">Todos los estados</option>
        <option value="pendiente">Pendiente</option>
        <option value="en progreso">En Progreso</option>
        <option value="completada">Completada</option>
      </select>

      <select name="priority" value={filters.priority} onChange={handleChange} className={styles.select}>
        <option value="">Todas las prioridades</option>
        <option value="alta">Alta</option>
        <option value="media">Media</option>
        <option value="baja">Baja</option>
      </select>

      {hasActiveFilters && (
        <button className={styles.clearBtn} onClick={clearFilters}>
          ✕ Limpiar
        </button>
      )}
    </div>
  );
}
