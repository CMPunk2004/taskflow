import { useState, useEffect } from "react";
import styles from "./TaskForm.module.css";

const empty = { title: "", description: "", priority: "media", dueDate: "", projectId: "" };

export default function TaskForm({ initialData, projects, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(initialData ? { ...empty, ...initialData } : empty);
    setErrors({});
  }, [initialData]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function validate() {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "El título es obligatorio";
    if (formData.title.trim().length > 80) newErrors.title = "Máximo 80 caracteres";
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(formData);
  }

  const isEditing = Boolean(initialData?.id);

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>{isEditing ? "Editar Tarea" : "Nueva Tarea"}</h2>
          <button className={styles.closeBtn} onClick={onCancel} aria-label="Cerrar">✕</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="title">Título *</label>
            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="¿Qué hay que hacer?"
              className={errors.title ? styles.inputError : ""}
              autoFocus
            />
            {errors.title && <span className={styles.error}>{errors.title}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="description">Descripción</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Detalles adicionales (opcional)"
              rows={3}
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="priority">Prioridad</label>
              <select id="priority" name="priority" value={formData.priority} onChange={handleChange}>
                <option value="alta">Alta</option>
                <option value="media">Media</option>
                <option value="baja">Baja</option>
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="dueDate">Fecha límite</label>
              <input
                id="dueDate"
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="projectId">Proyecto</label>
            <select id="projectId" name="projectId" value={formData.projectId} onChange={handleChange}>
              <option value="">Sin proyecto</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className={styles.formActions}>
            <button type="button" className={styles.btnCancel} onClick={onCancel}>Cancelar</button>
            <button type="submit" className={styles.btnSubmit}>
              {isEditing ? "Guardar cambios" : "Crear tarea"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
