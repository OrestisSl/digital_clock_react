import useClock from "./hooks/useClock";

const App = () => {

    const { hours, minutes, seconds, ampm, dayDate } = useClock();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="flex flex-col items-center justify-center bg-gray-800 rounded-full border-8 border-gray-900 shadow-2xl w-72 h-72 p-6">
        <div className="text-gray-400 text-sm mb-2">{dayDate}</div>
        <div className="flex text-white text-5xl font-orbitron">
          <span>{hours}</span>
          <span className="mx-1">:</span>
          <span>{minutes}</span>
          <span className="mx-1">:</span>
          <span className="text-gray-300">{seconds}</span>
        </div>
        <div className="text-gray-300 mt-2">{ampm}</div>
      </div>
    </div>
  );
};

export default App;
