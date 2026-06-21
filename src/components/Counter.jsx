import { useState } from "react";
function Counter({ title, step }) {
  const [count, setCount] = useState("0"); 

  const increment = () => setCount(count + step); 
  const decrement = () => setCount(count - step);
  const reset = () => setCount("0"); 

  return (
    <div className="component-card">
      <h2>{title}</h2> {}
      <div className="counter-display">
        <p className="count-value">{count}</p>
        <p className="double-value">Double : {count * 2}</p>
      </div>
      <div className="button-group">
        <button onClick={decrement} className="btn btn-danger">
          - {step}
        </button>
        <button onClick={reset} className="btn btn-secondary">
          Réinitialiser
        </button>
        <button onClick={increment} className="btn btn-primary">
          + {step}
        </button>
      </div>
    </div>
  );
}

export default Counter;
