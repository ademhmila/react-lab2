import { useState } from 'react';

export default function ClickTracker() {
  const [clicks, setClicks] = useState(0);

  return (
    <div>
      <p>You've clicked {clicks} times</p>
      <button onClick={() => setClicks(clicks + 1)}>Click Me!</button>
      <button onClick={() => setClicks(0)}>Reset</button>
    </div>
  );
}
