"use client";
import React, { useState } from "react";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

const TasksPage = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Complete project report", completed: false },
    { id: 2, title: "Prepare slides for meeting", completed: true },
  ]);

  const toggleTask = (id: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  return (
    <section className="p-8 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6 text-yellow-400">My Tasks</h1>

      <ul className="space-y-4">
        {tasks.map((task: Task, index: number) => (
          <li
            key={task.id}
            className="flex justify-between items-center bg-gray-800 p-4 rounded shadow"
          >
            <span
              className={`flex-1 ${
                task.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {index + 1}. {task.title}
            </span>
            <div className="flex gap-3">
              <button
                onClick={() => toggleTask(task.id)}
                className="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500 transition"
              >
                {task.completed ? "Undo" : "Done"}
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-400 hover:text-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default TasksPage;
