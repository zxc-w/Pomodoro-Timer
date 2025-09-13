// eslint-disable-next-line react/prop-types
function LengthControl({ id, label, length, adjustLength }) {
  return (
    <div className="flex flex-col items-center">
      <span id={`${id}-label`} className="font-semibold mb-2 text-lg">
        {label} Length
      </span>
      <div className="flex items-center space-x-3">
        <button
          id={`${id}-decrement`}
          className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
          onClick={adjustLength}
        >
          -
        </button>
        <p id={`${id}-length`} className="w-8 text-center text-xl font-mono">
          {length}
        </p>

        <button
          id={`${id}-increment`}
          className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600"
          onClick={adjustLength}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default LengthControl;
