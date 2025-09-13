function timerDisplay({ inSession, timerSeconds }) {
  return (
    <div className="text-center mb-8">
      <p id="timer-label" className="text-lg font-semibold mb-2">
        {inSession ? "Session" : "Break"}
      </p>
      <p id="time-left" className="text-5xl font-mono font-bold text-gray-800">
        {`${Math.floor(timerSeconds / 60)
          .toString()
          .padStart(2, "0")}:${(timerSeconds % 60)
          .toString()
          .padStart(2, "0")}`}
      </p>
    </div>
  );
}

export default timerDisplay;
