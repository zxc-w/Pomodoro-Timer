// eslint-disable-next-line react/prop-types
function Controls({ toggleTimer, isCounting, handleReset }) {
  return (
    <div className="flex justify-center space-x-4">
      <button
        id="start_stop"
        className="w-20 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
        onClick={toggleTimer}
      >
        {isCounting ? "Stop" : "Start"}
      </button>
      <button
        id="reset"
        className="w-20 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
        onClick={handleReset}
      >
        Reset
      </button>
    </div>
  );
}

export default Controls;
