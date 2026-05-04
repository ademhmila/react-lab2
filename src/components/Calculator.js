import { useState } from 'react';

export default function Calculator() {
  const [number, setNumber] = useState(0);

  return (
    <div>
      <h2>Number: {number}</h2>
      <button onClick={() => setNumber(number + 1)}>+1</button>
      <button onClick={() => setNumber(number - 1)}>-1</button>
      <button onClick={() => setNumber(number * 2)}>x2</button>
      <button onClick={() => setNumber(number / 2)}>/2</button>
      <button onClick={() => setNumber(0)}>Reset</button>
    </div>
  );
}