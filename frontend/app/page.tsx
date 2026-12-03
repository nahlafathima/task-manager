
"use client";

import { useState, useEffect } from "react";
import type { FormEvent } from "react";

// Backend API URL
const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000/api/tasks";

// Define the task structure
interface Task {
  id: number;
  title: string;
  completed: boolean;
  created_at?: string;
}

// Common GET API function
async function getTasks(): Promise<Task[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Refresh tasks after CRUD operations
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTasks();

      setTasks(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch tasks when the page loads
  useEffect(() => {
    let active = true;

    getTasks()
      .then((data) => {
        if (active) {
          setTasks(data);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setError(
            error instanceof Error
              ? error.message
              : "Failed to fetch tasks"
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // POST and PUT API
  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    try {
      setError("");

      const isEditing = editingId !== null;

      const existingTask = tasks.find(
        (task) => task.id === editingId
      );

      if (isEditing && !existingTask) {
        throw new Error("Task not found");
      }

      const url = isEditing
        ? `${API_URL}/${editingId}`
        : API_URL;

      const method = isEditing ? "PUT" : "POST";

      const body = isEditing
        ? {
            title: title.trim(),
            completed: existingTask?.completed ?? false,
          }
        : {
            title: title.trim(),
          };

      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error("Failed to save task");
      }

      setTitle("");
      setEditingId(null);

      await fetchTasks();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to save task"
      );
    }
  };

  // Select task for editing
  const handleEdit = (task: Task) => {
    setTitle(task.title);
    setEditingId(task.id);
  };

  // PUT API - Change completion status
  const toggleCompleted = async (task: Task) => {
    try {
      setError("");

      const response = await fetch(
        `${API_URL}/${task.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: task.title,
            completed: !task.completed,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      await fetchTasks();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to update task"
      );
    }
  };

  // DELETE API
  const deleteTask = async (id: number) => {
    if (!window.confirm("Delete this task?")) {
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      if (editingId === id) {
        setEditingId(null);
        setTitle("");
      }

      await fetchTasks();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to delete task"
      );
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-12 text-gray-900">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-sm">

        <h1 className="text-3xl font-bold">
          Task Manager
        </h1>

        <p className="mt-2 text-gray-500">
          Manage your daily tasks
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-wrap gap-3"
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter a task"
            maxLength={255}
            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-3 text-white"
          >
            {editingId !== null ? "Update" : "Add Task"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setTitle("");
              }}
              className="rounded-lg bg-gray-200 px-4 py-3"
            >
              Cancel
            </button>
          )}
        </form>

        {error && (
          <p className="mt-4 text-red-600">
            {error}
          </p>
        )}

        {loading ? (
          <p className="mt-6">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="mt-6 text-gray-500">
            No tasks available.
          </p>
        ) : (
          <div className="mt-6 space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-wrap items-center gap-3 rounded-lg border border-gray-200 p-4"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleCompleted(task)}
                  className="h-5 w-5"
                />

                <p
                  className={`min-w-0 flex-1 wrap-break-word ${
                    task.completed
                      ? "text-gray-400 line-through"
                      : "text-gray-800"
                  }`}
                >
                  {task.title}
                </p>

                <button
                  onClick={() => handleEdit(task)}
                  className="rounded-md bg-yellow-100 px-3 py-2 text-yellow-700"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="rounded-md bg-red-100 px-3 py-2 text-red-600"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
