import { useState } from "react";
import { Button } from "./Button";
export function InputField() {
  const [number, setNumber] = useState("");
  const handleChange = (e) => {
    setNumber(e.target.value);
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 items-center justify-center gap-4">
      <input
        type="number"
        value={number}
        placeholder="Enter a number"
        className="col-span-2 border border-black-300 rounded-md p-4 w-full"
        onChange={handleChange}
      />
      <Button className="col-span-1" number={number} />
    </div>
  );
}
