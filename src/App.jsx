import "./App.css";
import { useState, useRef, useEffect } from "react";
import LengthControl from "./components/LengthControl";
import TimerDisplay from "./components/TimerDisplay";
import Controls from "./components/Controls";

function App() {
  const [breakLength, setBreakLength] = useState(5);
  const [sessionLength, setSessionLength] = useState(25);
  const [timerSeconds, setTimerSeconds] = useState(sessionLength * 60);
  const [isCounting, setIsCounting] = useState(false);
  const [inSession, setInSession] = useState(true);
  const intervalRef = useRef(null);
  const soundRef = useRef(null);

  function adjustBreakLength(e) {
    if (isCounting) return;
    if (e.target.textContent == "+")
      setBreakLength((prev) => (prev <= 59 ? prev + 1 : prev));
    else setBreakLength((prev) => (prev != 1 ? prev - 1 : prev));
  }

  function adjustSessionLength(e) {
    if (isCounting) return;
    if (e.target.textContent == "+")
      setSessionLength((prev) => (prev <= 59 ? prev + 1 : prev));
    else setSessionLength((prev) => (prev != 1 ? prev - 1 : prev));
  }

  function toggleTimer() {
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
          <LengthControl
            id="break"
            label="Break"
            length={breakLength}
            adjustLength={adjustBreakLength}
          />

          <LengthControl
            id="session"
            label="Session"
            length={sessionLength}
            adjustLength={adjustSessionLength}
          />
        </div>

        <TimerDisplay inSession={inSession} timerSeconds={timerSeconds} />

        <Controls
          toggleTimer={toggleTimer}
          isCounting={isCounting}
          handleReset={handleReset}
        />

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
