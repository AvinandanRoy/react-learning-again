import { DisplayTodoList } from "./DisplayTodoList";
import { InputFeild } from "./InputFeild";

function App() {
  return (
    <div className="flex flex-col items-center justify-center w-screen h-screen gap-5 w-80 bg-gradient-to-r from-cyan-500 to-blue-500 max-w-7xl mx-auto w-full text-white">
      <h1 className="text-4xl font-bold text-center">Todo List</h1>
      <InputFeild />
      <DisplayTodoList />
      <DisplayTodoList />
      <DisplayTodoList />
    </div>
  );
}

export default App;
