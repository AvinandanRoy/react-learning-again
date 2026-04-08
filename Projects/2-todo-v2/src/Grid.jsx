export function Grid() {
  return (
    <div className="grid grid-cols-8">
      <div className="col-span-6">
        <input type="text" />
      </div>
      <div className="col-span-2">
        <button>Add</button>
      </div>
    </div>
  );
}
