import { AddButton } from "./AddButton";
import { DeleteButton } from "./DeleteButton";

export function DisplayTodoList() {
  return (
    <div className="border w-[60%] flex justify-between p-4 ">
      <h2 className="p-2 text-xl">Todo List Item</h2>

      <DeleteButton />
    </div>
  );
}
