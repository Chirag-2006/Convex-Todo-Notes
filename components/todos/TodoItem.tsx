"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "../ui/checkbox";

interface TodoItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({
  id,
  text,
  completed,
  onToggle,
  onDelete,
}: TodoItemProps) {
  return (
    <li className="flex justify-between items-center p-3 rounded-lg border">
      <div
        className={`cursor-pointer flex gap-3 items-center ${
          completed ? "line-through text-gray-500" : ""
        }`}
      >
        <Checkbox checked={completed} onClick={() => onToggle(id)} className="cursor-pointer" />

        {text}
      </div>
      <Button variant="destructive" size="sm" onClick={() => onDelete(id)}>
        Delete
      </Button>
    </li>
  );
}
