import { useState } from "react";

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  function startEditing() {
    setDraft(todo.text);
    setEditing(true);
  }

  function saveEdit(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    onEdit(todo.id, draft.trim());
    setEditing(false);
  }

  return (
    <li className={todo.completed ? "todo-item completed" : "todo-item"}>
      <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)}
        aria-label={`Отметить задачу: ${todo.text}`} />
      {editing ? (
        <form className="edit-form" onSubmit={saveEdit}>
          <div className="row">
            <input autoFocus value={draft} onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => { if (event.key === "Escape") setEditing(false); }}
              aria-label="Редактирование задачи" />
            <button type="submit">Сохранить</button>
            <button type="button" onClick={() => setEditing(false)}>Отмена</button>
          </div>
        </form>
      ) : (
        <>
          <span className="todo-text" onDoubleClick={startEditing}>{todo.text}</span>
          <button type="button" onClick={startEditing}>Изменить</button>
          <button type="button" onClick={() => onDelete(todo.id)}>Удалить</button>
        </>
      )}
    </li>
  );
}
