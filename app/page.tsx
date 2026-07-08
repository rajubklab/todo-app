"use client";

import { useState, useEffect } from "react";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    try {
      const res = await fetch("/api/todos", {
        cache: "no-store",
      });
      const data = await res.json();
      setTodos(data);
    } catch (error) {
      console.error("Failed to fetch todos:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddTodo(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;

    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: input }),
      });
      const newTodo = await res.json();
      setTodos([newTodo, ...todos]);
      setInput("");
    } catch (error) {
      console.error("Failed to create todo:", error);
    }
  }

  async function handleDeleteTodo(id: number) {
    try {
      await fetch(`/api/todos?id=${id}`, {
        method: "DELETE",
      });
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  }

  return (
    <main style={{ padding: 40, maxWidth: 600, margin: "0 auto" }}>
      <h1>Todo List</h1>

      <form onSubmit={handleAddTodo} style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new todo..."
            style={{
              flex: 1,
              padding: "8px 12px",
              fontSize: 16,
              border: "1px solid #ccc",
              borderRadius: 4,
            }}
          />
          <button
            type="submit"
            style={{
              padding: "8px 16px",
              fontSize: 16,
              backgroundColor: "#0070f3",
              color: "white",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            Add
          </button>
        </div>
      </form>

      {loading ? (
        <p>Loading todos...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {todos.map((todo) => (
            <li
              key={todo.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px",
                border: "1px solid #eee",
                borderRadius: 4,
                marginBottom: 8,
              }}
            >
              <span>{todo.title}</span>
              <button
                onClick={() => handleDeleteTodo(todo.id)}
                style={{
                  padding: "4px 12px",
                  fontSize: 14,
                  backgroundColor: "#ff6b6b",
                  color: "white",
                  border: "none",
                  borderRadius: 4,
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      {!loading && todos.length === 0 && (
        <p style={{ color: "#999" }}>No todos yet. Add one to get started!</p>
      )}
    </main>
  );
}
