import { Hello } from "./Hello";

export function KgButton() {
  const paragraph = () => {
    alert("This is a button");
  };

  const isTrue = true;
  return (
    <>
      <button onClick={paragraph}>Click Here</button>
      {isTrue && <Hello />}
      <p>{isTrue}</p>
    </>
  );
}
