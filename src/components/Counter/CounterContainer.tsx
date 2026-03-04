import Counter from "./Counter";
import CounterController from "./CounterController";

const CounterContainer = () => {
  return (
    <div className="flex flex-col items-center gap-10 w-full border-2 rounded-4xl p-5 mt-10">
      <h1 className="lg:text-5xl md:text-4xl text-3xl font-bold italic">
        Counter{" "}
        <span className="bg-linear-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent">
          Zustand
        </span>
      </h1>
      <div className="flex md:flex-row flex-col gap-10 w-full">
        <Counter></Counter>
        <CounterController></CounterController>
      </div>
    </div>
  );
};

export default CounterContainer;
