import { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim());
    setText("");
  }

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input value={text} onChange={(event) => setText(event.target.value)}
        aria-label="Текст новой задачи" placeholder="Новая задача" />
      <button className="primary" type="submit">Добавить</button>
    </form>
  );
}
