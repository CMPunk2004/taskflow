import { createContext, useContext, useReducer, useEffect } from "react";

const TaskContext = createContext();

const demoTasks = [
  { id: "1", title: "Diseñar isotipo versión 2", description: "Revisar propuestas del equipo y presentar al cliente", status: "en progreso", priority: "alta", dueDate: "2026-06-20", projectId: "p1", createdAt: new Date().toISOString() },
  { id: "2", title: "Definir paleta de colores", description: "Basarse en el moodboard aprobado", status: "pendiente", priority: "media", dueDate: "2026-06-25", projectId: "p1", createdAt: new Date().toISOString() },
  { id: "3", title: "Crear 5 posts para Instagram", description: "Formato 1080x1080 y stories", status: "pendiente", priority: "alta", dueDate: "2026-06-18", projectId: "p2", createdAt: new Date().toISOString() },
  { id: "4", title: "Reunión kick-off con cliente", description: "Preparar presentación de inicio de proyecto", status: "completada", priority: "alta", dueDate: "2026-06-10", projectId: "p3", createdAt: new Date().toISOString() },
  { id: "5", title: "Maqueta homepage en Figma", description: "Incluir versión mobile y desktop", status: "en progreso", priority: "alta", dueDate: "2026-06-22", projectId: "p3", createdAt: new Date().toISOString() },
];

const initialState = {
  tasks: [],
  projects: [
    { id: "p1", name: "Rediseño Logo Nexus" },
    { id: "p2", name: "Campaña Redes Sociales" },
    { id: "p3", name: "Web Cliente ACME" },
  ],
};

function taskReducer(state, action) {
  switch (action.type) {
    case "LOAD_TASKS":
      return { ...state, tasks: action.payload };

    case "ADD_TASK": {
      const newTask = {
        id: Date.now().toString(),
        title: action.payload.title,
        description: action.payload.description || "",
        status: "pendiente",
        priority: action.payload.priority || "media",
        dueDate: action.payload.dueDate || "",
        projectId: action.payload.projectId || "",
        createdAt: new Date().toISOString(),
      };
      return { ...state, tasks: [newTask, ...state.tasks] };
    }

    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };

    case "TOGGLE_STATUS": {
      const cycle = { pendiente: "en progreso", "en progreso": "completada", completada: "pendiente" };
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload ? { ...t, status: cycle[t.status] } : t
        ),
      };
    }

    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };

    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem("taskflow_tasks");
    if (saved) {
      dispatch({ type: "LOAD_TASKS", payload: JSON.parse(saved) });
    } else {
      dispatch({ type: "LOAD_TASKS", payload: demoTasks });
    }
  }, []);

  useEffect(() => {
    if (state.tasks.length > 0) {
      localStorage.setItem("taskflow_tasks", JSON.stringify(state.tasks));
    }
  }, [state.tasks]);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTaskContext debe usarse dentro de TaskProvider");
  return context;
}
