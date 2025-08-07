"use client";

import { Button } from "../ui/button";
import { Input } from "../ui/input";

interface TodoFormProps {
  text: string;
  setText: (val: string) => void;
  onSubmit: () => void;
}

export default function TodoForm({ text, setText, onSubmit }: TodoFormProps) {
  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a todo..."
      />
      <Button type="submit">Add Todo</Button>
    </form>
  );
}
