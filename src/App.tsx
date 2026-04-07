import React from "react";
import Button from "./components/Button";
import { useCounter } from "./hooks/useCounter";

const App: React.FC = () => {
  const { count, increment, decrement, reset } = useCounter();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">React TS Counter</h1>

      <div className="mb-4">
        <h2 className="text-xl mb-2">Counter: {count}</h2>
        <div className="flex gap-2">
          <Button label="+" onClick={increment} />
          <Button label="-" onClick={decrement} />
          <Button label="Reset" onClick={reset} />
        </div>
      </div>
    </div>
  );
};

export default App;