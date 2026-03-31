import React, { useRef, useState } from 'react';

function App() {

  const [count, setCount] = useState(0);
  const inputRef = useRef(null);

  const increment = () => {
    let newCount = count + 1;
    setCount(newCount);
    let increase = Number(inputRef.current.value);
    console.log(increase);
    if (increase) {
      let increased = count + increase;
      setCount(increased);
    }
  }
   const decrement = () => {
    let newCount = count + 1;
    setCount(newCount);
    let increase = Number(inputRef.current.value);
    console.log(increase);
    if (increase) {
      let increased = count - increase;
      setCount(increased);
    }
  }

  return (
    <>
 <div className="app-container">
      <input type="text" ref={inputRef} />
      <h2>Count : {count}</h2>
      <button type="button" onClick={increment}>Increment</button>
      <button type="button" onClick={decrement}>Decrement</button>
</div>
    </>
  );
}

export default App;
