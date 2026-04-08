export function AnotherGrid() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ">
        <div className="col-span-3 bg-yellow-500 text-center p-4 font-bold text-xl">
          Avinandan Roy
        </div>
        <div className="col-span-2 bg-yellow-500 text-center p-4 font-bold text-xl">
          About US
        </div>
        <div className="col-span-1 bg-yellow-500 text-center p-4 font-bold text-xl">
          Contact
        </div>

        <div className="row-span-3 col-span-2 bg-yellow-500 text-center p-4 font-bold text-xl">
          Hero Section
        </div>
        <div className="col-span-1 bg-yellow-500 text-center p-4 font-bold text-xl">
          Main Content
        </div>
        <div className="col-span-1 bg-yellow-500 text-center p-4 font-bold text-xl">
          Main Content
        </div>
        <div className="col-span-1 bg-yellow-500 text-center p-4 font-bold text-xl">
          Main Content
        </div>
      </div>
    </>
  );
}
