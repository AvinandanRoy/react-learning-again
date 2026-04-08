import { useState } from "react";
import { AddButton } from "./AddButton";

export function Input() {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };
  return (
    <div className="mt-5 flex flex-col gap-5">
      <input
        type="text"
        value={text}
        placeholder="Enter Your Task"
        className="border p-3 outline-none rounded-md "
        onChange={handleChange}
      />
      <AddButton text={text} setText={setText} />
    </div>
  );
}
