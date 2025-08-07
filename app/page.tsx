"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { useState } from "react";
import TodoList from "@/components/todos/TodoList";
import TodoForm from "@/components/todos/TodoForm";

export default function Home() {
  const todos = useQuery(api.todos.getTodos) || [];
  const createTodo = useMutation(api.todos.createTodo);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);
  const updateTodo = useMutation(api.todos.updateTodo);

  const [text, setText] = useState("");

  const handleAdd = async () => {
    if (!text.trim()) return;
    await createTodo({ text });
    setText("");
  };

  const handleUpdate = async (id: string, newText: string) => {
    if (!newText.trim()) return;
    await updateTodo({ id, text: newText });
  };

  return (
    <main className="max-w-xl mx-auto py-10 px-4 space-y-6">
      <h1 className="text-3xl font-bold">Todo List ✅</h1>

      <TodoForm text={text} setText={setText} onSubmit={handleAdd} />

      <TodoList
        todos={todos}
        onToggle={(id) => toggleTodo({ id })}
        onDelete={(id) => deleteTodo({ id })}
        onEdit={handleUpdate} // ⬅️ updated to pass new text also
      />
    </main>
  );
}
