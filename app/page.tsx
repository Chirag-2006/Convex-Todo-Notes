"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { useState } from "react";
import TodoList from "@/components/todos/TodoList";
import TodoForm from "@/components/todos/TodoForm";

import NoteList from "@/components/notes/NoteList";
import NoteForm from "@/components/notes/NoteForm";

export default function Home() {
  const todos = useQuery(api.todos.getTodos) || [];
  const createTodo = useMutation(api.todos.createTodo);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);
  const updateTodo = useMutation(api.todos.updateTodo);

  const notes = useQuery(api.notes.getNotes) || [];
  const createNote = useMutation(api.notes.createNote);
  const updateNote = useMutation(api.notes.updateNote);
  const deleteNote = useMutation(api.notes.deleteNote);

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

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleNoteAdd = async () => {
    if (!title.trim() || !content.trim()) return;
    await createNote({ title, content });
    setTitle("");
    setContent("");
  };
  return (
    <main className="max-w-5xl mx-auto py-10 px-4  ">
      <div className="flex justify-between  gap-4">
        <div className="w-full space-y-6">
          <h1 className="text-3xl font-bold">Todo List ✅</h1>

          <TodoForm text={text} setText={setText} onSubmit={handleAdd} />

          <TodoList
            todos={todos}
            onToggle={(id) => toggleTodo({ id })}
            onDelete={(id) => deleteTodo({ id })}
            onEdit={handleUpdate} // ⬅️ updated to pass new text also
          />
        </div>
        <div className=" w-full  space-y-6">
          <h1 className="text-3xl font-bold">Notes List ✅</h1>

          <NoteForm
            title={title}
            content={content}
            setTitle={setTitle}
            setContent={setContent}
            onSubmit={handleNoteAdd}
          />
          <NoteList
            notes={notes}
            onDelete={(id) => deleteNote({ id })}
            onUpdate={(id, title, content) =>
              updateNote({ id, title, content })
            }
          />
        </div>
      </div>
    </main>
  );
}
