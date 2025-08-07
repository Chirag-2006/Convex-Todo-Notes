"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

export default function NoteList({ notes, onDelete, onUpdate }) {
  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <NoteItem
          key={note._id}
          note={note}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

function NoteItem({ note, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleSave = () => {
    onUpdate(note._id, title, content);
    setIsEditing(false);
  };

  return (
    <Card className="p-4 gap-3">
      {isEditing ? (
        <>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <div className="flex gap-2">
            <Button onClick={handleSave}>Save</Button>
            <Button variant="ghost" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
          </div>
        </>
      ) : (
        <>
          <h3 className="text-lg font-bold">{note.title}</h3>
          <p>{note.content}</p>
          <div className="flex justify-end gap-2">
            <Pencil
              className="cursor-pointer"
              onClick={() => setIsEditing(true)}
            />
            <Trash2
              className="cursor-pointer text-red-500"
              onClick={() => onDelete(note._id)}
            />
          </div>
        </>
      )}
    </Card>
  );
}
