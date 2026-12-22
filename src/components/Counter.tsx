// Create a React counter component that starts at 0 and allows the user to increment and decrement the value using plus and minus buttons, with the minimum value limited to 0 and the maximum value limited to 10. The minus button should be disabled when the value reaches 0, and the plus button should be disabled when the value reaches 10. Display the current value on the screen and optionally include a reset button to set the counter back to 0.

import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState<number>(0);

  const increment = () => {
    if (count < 10) {
      setCount((prev) => prev + 1);
    }
  };
  const decrement = () => {
    if (count > 0) {
      setCount((prev) => prev - 1);
    }
  };
  const reset = () => {
    setCount(0);
  };

  return (
    <>
      <h2>counter count - {count}</h2>

      <button onClick={increment} disabled={count > 9 ? true : false}>
        increment
      </button>
      <button onClick={decrement} disabled={count < 1 ? true : false}>
        decrement
      </button>
      <button onClick={reset}>reset</button>
    </>
  );
};
export default Counter;
