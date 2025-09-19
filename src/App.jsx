import { useState } from "react";
import { sculptureList } from "./data";
import "./App.css";

function App() {
  const [index, setIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);

  function handleClick() {
    setIndex((index + 1) % sculptureList.length); // loop back when reaching end
  }

  function handleShowDetails() {
    setShowMore(!showMore);
  }

  let sculpture = sculptureList[index];
  return (
    <div className="min-h-screen bg-amber-300 flex items-center justify-center p-6">
      <div className="bg-amber-200 rounded-2xl shadow-lg max-w-lg w-full p-6 transition-all duration-300">
        <button
          onClick={handleClick}
          className="px-4 py-2 mb-4 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Next Sculpture
        </button>

        <h2 className="text-2xl font-semibold text-gray-800">
          <i>{sculpture.name}</i> by {sculpture.artist}
        </h2>
        <h3 className="text-gray-500 text-sm mt-1">
          ({index + 1} of {sculptureList.length})
        </h3>

        <p className="mt-2 text-sm text-gray-600 italic">
          Click on the image to see the description
        </p>

        <div className="mt-4">
          <img
            src={sculpture.url}
            alt={sculpture.alt}
            onClick={handleShowDetails}
            className="w-full h-64 object-cover rounded-xl cursor-pointer shadow-md hover:scale-105 transition-transform duration-300"
          />
        </div>

        <button
          onClick={handleShowDetails}
          className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
        >
          {showMore ? "Hide Details" : "Show Details"}
        </button>

        {showMore && (
          <p className="mt-3 text-gray-700 leading-relaxed animate-fadeIn">
            {sculpture.description}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;