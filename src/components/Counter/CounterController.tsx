import { LuArrowBigDown } from "react-icons/lu";
import CounterFunc from "./CounterFunc";

const CounterController = () => {
  return (
    <div className="md:p-10 p-5 rounded-3xl flex flex-col gap-5 items-center border-2 border-black md:w-1/2 w-full">
      <LuArrowBigDown className="text-4xl"></LuArrowBigDown>
      <CounterFunc></CounterFunc>
    </div>
  );
};

export default CounterController;
