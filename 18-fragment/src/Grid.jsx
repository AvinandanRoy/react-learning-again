export function Grid({ foodList }) {
  return (
    <div>
      <div class="grid grid-cols-2 md:grid-cols-8 lg:gird-cols-10 gap-4 justify-center">
        {foodList.map((food, index) => (
          <div
            class="bg-blue-500 p-4 text-center flex items-center justify-center rounded-lg text-white font-semibold"
            key={index}
          >
            {food}
          </div>
        ))}
      </div>
    </div>
  );
}
