import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TaskProvider } from "./context/TaskContext";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";
import Tasks from "./pages/Tasks/Tasks";
import Projects from "./pages/Projects/Projects";

export default function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="projects" element={<Projects />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TaskProvider>
  );
}
