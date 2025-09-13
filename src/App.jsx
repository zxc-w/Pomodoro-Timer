import "./App.css";
import { useState, useRef, useEffect } from "react";

function App() {
  const [breakLength, setBreakLength] = useState(5);
  const [sessionLength, setSessionLength] = useState(25);
  const [timerSeconds, setTimerSeconds] = useState(sessionLength * 60);
  const [isCounting, setIsCounting] = useState(false);
  const [inSession, setInSession] = useState(true);
  const intervalRef = useRef(null);
  const soundRef = useRef(null);

  function handleBreakLength(e) {
    if (isCounting) return;
    if (e.target.textContent == "+")
      setBreakLength((prev) => (prev <= 59 ? prev + 1 : prev));
    else setBreakLength((prev) => (prev != 1 ? prev - 1 : prev));
  }

  function handleSessionLength(e) {
    if (isCounting) return;
    if (e.target.textContent == "+")
      setSessionLength((prev) => (prev <= 59 ? prev + 1 : prev));
    else setSessionLength((prev) => (prev != 1 ? prev - 1 : prev));
  }

  function handleTimer() {
    if (isCounting) {
      clearInterval(intervalRef.current);
      setIsCounting(false);
    } else {
      let timer = setInterval(() => setTimerSeconds((prev) => prev - 1), 1000);
      intervalRef.current = timer;
      setIsCounting(true);
    }
  }

  function handleReset() {
    setBreakLength(5);
    setSessionLength(25);
    setIsCounting(false);
    setInSession(true);
    setTimerSeconds(25 * 60);
    soundRef.current.pause();
    soundRef.current.currentTime = 0;
    clearInterval(intervalRef.current);
  }

  useEffect(() => {
    if (inSession) setTimerSeconds(sessionLength * 60);
    else setTimerSeconds(breakLength * 60);
  }, [breakLength, sessionLength]);

  useEffect(() => {
    if (timerSeconds == -1 && inSession) {
      setInSession(false);
      setTimerSeconds(breakLength * 60);
      soundRef.current.play();
    } else if (timerSeconds == -1 && !inSession) {
      setInSession(true);
      setTimerSeconds(sessionLength * 60);
      soundRef.current.play();
    }
  }, [timerSeconds]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <div className="flex flex-col items-center">
            <span id="break-label" className="font-semibold mb-2 text-lg">
              Break Length
            </span>
            <div className="flex items-center space-x-3">
              <button
                id="break-decrement"
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                onClick={handleBreakLength}
              >
                -
              </button>
              <p
                id="break-length"
                className="w-8 text-center text-xl font-mono"
              >
                {breakLength}
              </p>

              <button
                id="break-increment"
                className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600"
                onClick={handleBreakLength}
              >
                +
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <span id="session-label" className="font-semibold mb-2 text-lg">
              Session Length
            </span>
            <div className="flex items-center space-x-3">
              <button
                id="session-decrement"
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                onClick={handleSessionLength}
              >
                -
              </button>
              <p
                id="session-length"
                className="w-8 text-center text-xl font-mono"
              >
                {sessionLength}
              </p>

              <button
                id="session-increment"
                className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600"
                onClick={handleSessionLength}
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mb-8">
          <p id="timer-label" className="text-lg font-semibold mb-2">
            {inSession ? "Session" : "Break"}
          </p>
          <p
            id="time-left"
            className="text-5xl font-mono font-bold text-gray-800"
          >
            {`${Math.floor(timerSeconds / 60)
              .toString()
              .padStart(2, "0")}:${(timerSeconds % 60)
              .toString()
              .padStart(2, "0")}`}
          </p>
        </div>

        <div className="flex justify-center space-x-4">
          <button
            id="start_stop"
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
            onClick={handleTimer}
          >
            {isCounting ? "Stop" : "Start"}
          </button>
          <button
            id="reset"
            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>

        <audio
          id="beep"
          src="https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
          preload="auto"
          ref={soundRef}
        />
      </div>
    </div>
  );
}

export default App;
