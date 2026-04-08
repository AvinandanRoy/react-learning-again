import { AddButton } from "./AddButton";

export function InputFeild() {
  return (
    <div className="flex gap-5 align-center justify-center ">
      <input
        type="text"
        placeholder="Enter a Task"
        className="w-[70%] text-xl p-2 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-blue-500"
      />
      <input
        type="date"
        className="rounded-lg border-2 text-xl border-gray-300 focus:border-blue-500 p-2"
      />

      <AddButton />
    </div>
  );
}
