import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        +1
      </button>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>My Counter</h1>
      <Counter />
    </div>
  );
}

export default App;