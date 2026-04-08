import { useState } from "react";
import { Title } from "./Title";
import { Footer } from "./Footer";

function App() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [todoList, setTodoList] = useState([]);

  const handleChangeTask = (e) => {
    setTask(e.target.value);
  };
  const handleChangeDate = (e) => {
    setDate(e.target.value);
  };

  const addTask = () => {
    if (task.trim() === "" || date.trim() === "") {
      alert("Please enter a task and date");
      return;
    }
    setTodoList([...todoList, { task, date }]);
    setTask("");
    setDate("");
  };
  const deleteTodo = (index) => {
    setTodoList(todoList.filter((_, i) => i !== index));
  };

  return (
    <>
      <div className="min-h-screen min-h-screen flex flex-col">
        <main className="flex-grow">
          <Title />
          <div className=" md:w-[750px] m-5 md:mx-auto grid grid-cols-8 md:grid-cols-10 gap-2 md:gap-8 items-center justify-items-center  md:w-[750px]">
            <div className="col-span-3 md:col-span-5 w-full">
              <input
                type="text"
                value={task}
                onChange={handleChangeTask}
                className="text-sm md:text-xl border-2 border-gray-300 rounded-lg p-2 w-full outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter ur task"
              />
            </div>
            <div className="col-span-3 md:col-span-3 w-full">
              <input
                type="date"
                value={date}
                onChange={handleChangeDate}
                className="text-sm md:text-xl border-2 border-gray-300 rounded-lg p-2 w-full outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="col-span-2 md:col-span-2 w-full">
              <button
                onClick={addTask}
                className="bg-blue-500 text-white text-sm md:text-xl rounded-lg p-2 w-full"
              >
                Add
              </button>
            </div>
          </div>

          {/* display */}
          <div className="md:w-[750px] m-5 md:mx-auto grid grid-cols-4 md:grid-cols-8 gap-3 items-center justify-center mx-5 md:mx-auto">
            {todoList.map((todo, index) => (
              <>
                <div className="col-span-2 md:col-span-4 w-full text-sm md:text-xl">
                  <h1> {todo.task} </h1>
                </div>
                <div className="col-span-1 text-sm md:text-xl md:col-span-2 w-full text-green-500 font-bold">
                  <h1>{todo.date}</h1>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <button
                    onClick={() => deleteTodo(index)}
                    className="bg-red-500 text-white text-sm md:text-xl rounded-lg p-2 w-full"
                  >
                    Delete
                  </button>
                </div>
              </>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
}

export default App;
