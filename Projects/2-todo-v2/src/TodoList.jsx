import { DeleteButton } from "./DeleteButton";

export function TodoList({ todoList, setTodoList }) {
  return (
    <>
      <div className="mt-5 border p-5 rounded-md w-200 grid grid-cols-2 md:grid-cols-8 gap-5 justify-center items-center mb-5">
        {todoList.map((item, index) => (
          <>
            <p className="col-span-6 text-black" key={index}>
              {item}
            </p>
            <DeleteButton
              className="col-span-2 "
              todoList={todoList}
              setTodoList={setTodoList}
              index={index}
            />
          </>
        ))}
      </div>
    </>
  );
}
