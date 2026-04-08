import { useState } from "react";
import { TodoList } from "./TodoList";

export function AddButton({ text, setText }) {
  const [todoList, setTodoList] = useState([]);

  const addTodo = () => {
    if (text.trim() === "") return;
    setTodoList([...todoList, text]);
    setText("");
  };
  return (
    <div>
      <button
        className="bg-green-600 cursor-pointer p-3 rounded-lg text-white"
        onClick={addTodo}
      >
        Add
      </button>
      <TodoList todoList={todoList} setTodoList={setTodoList} />
    </div>
  );
}
