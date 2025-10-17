import { useEffect, useState } from "react";
import "./App.css";

/** Effect deps and cleanup */
function EffectCleanup() {
  const [loop, setLoop] = useState<number>();
  const [timer, setTimer] = useState<number>(0);

  function handleClick() {
    setTimer(0);
    setLoop(0);
  }

  /** Does this effect do something funky? */
  useEffect(() => {
    if (!loop) {
      const id = setInterval(() => {
        setTimer(timer + 1); /** What's going on ?? */
        console.info(`Online for ${timer}`);
      }, 1000);
      setLoop(id);
    }
  }); /** Dirty! */

  return (
    <div>
      <button type="button" onClick={handleClick}>
        Reset
      </button>
    </div>
  );
}

/** Derived state, functional state update */
function DerivedState() {
  const [clicks, setClicks] = useState(0);
  const [total, setTotal] = useState(0);
  const [message, setMessage] = useState("Keep going...");

  function handleClick() {
    setClicks(p => p + 1);
    setTotal(() => Math.floor(clicks / 10)); /** Notice desync state ? */
  }

  useEffect(() => {
    if (total % 10 === 0) {
      setMessage("AWESOME");
    } else {
      setMessage("Keep going...");
    }
  }, [total]);

  return (
    <div>
      <div>
        <div>{message}</div>
        <div>
          {total} - {clicks}
        </div>
      </div>
      <div>
        <button type="button" onClick={handleClick}>
          Click
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="flex justify-center items-center w-screen h-screen text-center">
      {/* <DerivedState /> */}
      {/* <EffectCleanup /> */}
    </div>
  );
}

export default App;
