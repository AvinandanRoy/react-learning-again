import { useState } from "react";

export function Button({ number }) {
  const [result, setResult] = useState("");
  const evenOrODD = () => {
    number % 2 === 0
      ? setResult("This is even number")
      : setResult("This is odd number");
  };

  return (
    <>
      <button
        onClick={evenOrODD}
        className="border border-solid p-3 bg-green-500 text-white cursor-pointer rounded-md w-[50%]"
      >
        Check
      </button>
      <p className="text-center mt-4 text-xl font-bold">{result}</p>
    </>
  );
}
