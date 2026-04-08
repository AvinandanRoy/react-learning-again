export function Random() {
  var randomNumber = Math.random() * 100;
  return (
    <>
      <h1>The Random number is: {Math.round(randomNumber)}</h1>
    </>
  );
}
