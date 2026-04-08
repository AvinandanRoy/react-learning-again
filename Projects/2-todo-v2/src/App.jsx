import { Title } from "./assets/Title";
import { Grid } from "./Grid";
import { Input } from "./Input";
import { TodoList } from "./TodoList";

function App() {
  return (
    <div className="flex flex-col items-center justify-center  bg-blue-200">
      <Title />
      <Input />

      <Grid />
    </div>
  );
}

export default App;
