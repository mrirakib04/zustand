import useCounterStore from "../../store/useCounterStore";

const CounterFunc = () => {
  const setCount = useCounterStore((state) => state.setCount);
  const count = useCounterStore((state) => state.count);

  return (
    <div className="md:p-10 p-5 lg:py-20 rounded-3xl flex flex-col gap-5 items-center border-2 w-full">
      <h2 className="text-2xl font-bold">Counter Modifier</h2>
      <button
        onClick={() => setCount(count + 1)}
        className="px-8 cursor-pointer py-2 rounded-xl bg-purple-700 text-white hover:bg-purple-800 text-lg font-medium"
      >
        Count +1
      </button>
    </div>
  );
};

export default CounterFunc;
