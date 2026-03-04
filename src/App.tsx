import "./App.css";
import CounterContainer from "./components/Counter/CounterContainer";

function App() {
  return (
    <div className="flex flex-col items-center max-w-7xl mx-auto p-5">
      <h1 className="mt-10 bg-linear-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent text-3xl font-extrabold">
        Zustand
      </h1>
      <CounterContainer></CounterContainer>
    </div>
  );
}

export default App;
