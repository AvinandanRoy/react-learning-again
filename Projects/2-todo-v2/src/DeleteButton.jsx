export function DeleteButton({ todoList, setTodoList, index }) {
  const deleteHandle = (index) => {
    setTodoList(todoList.filter((_, i) => i !== index));
  };
  return (
    <button
      className=" bg-red-600 cursor-pointer p-3 rounded-lg text-white"
      onClick={() => deleteHandle(index)}
    >
      Delete
    </button>
  );
}
