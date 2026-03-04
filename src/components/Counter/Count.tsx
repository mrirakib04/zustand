import useCounterStore from "../../store/useCounterStore";

const Count = () => {
  const count = useCounterStore((state) => state.count);
  return (
    <div className="md:p-10 p-5 lg:py-20 rounded-3xl flex flex-col gap-5 items-center border-2 border-black w-full">
      <h2 className="text-2xl font-bold">Counter Visualizer</h2>
      <h3 className="text-purple-800 text-3xl font-medium">Count = {count}</h3>
    </div>
  );
};

export default Count;
