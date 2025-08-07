"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "../ui/checkbox";
import { useState } from "react";
import { Trash2, Pencil } from "lucide-react";
import { Input } from "../ui/input";

interface TodoItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
}

export default function TodoItem({
  id,
  text,
  completed,
  onToggle,
  onDelete,
  onEdit,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(text);

  const handleEdit = () => {
    if (editedTitle.trim() !== "") {
      onEdit(id, editedTitle.trim());
      setIsEditing(false);
    }
  };
  return (
    <li className="flex justify-between items-center p-3 rounded-lg border shadow gap-2">
      {isEditing ? (
        <Input
          className="flex"
          value={editedTitle}
          onChange={(e) => setEditedTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleEdit();
          }}
          autoFocus
        />
      ) : (
        <div
          className={`cursor-pointer flex items-center gap-3  ${
            completed ? "line-through text-gray-500" : ""
          }`}
        >
          <Checkbox
          checked={completed}
          onClick={() => onToggle(id)}
          className="cursor-pointer"
        />

          {text}
        </div>
      )}

      <div className="flex items-center space-x-2">
        {/* Edit button on the left */}
        <Button
          size="icon"
          variant="ghost"
          onClick={() => setIsEditing(!isEditing)}
        >
          <Pencil className="h-4 w-4" />
        </Button>

        {/* Delete button */}
        <Button size="icon" variant="ghost" onClick={() => onDelete(id)}>
          <Trash2 className="h-4 w-4 text-red-500" />
        </Button>
      </div>
    </li>
  );
}
