// src/components/BotCard.jsx
import React from "react";

function BotCard({ bot, onAdd, onClick, onDelete, isInArmy }) {
  return (
    <div
      className="relative bg-gray-900 bg-opacity-70 p-4 rounded-xl shadow-lg cursor-pointer hover:shadow-yellow-500/20 transition-all"
      onClick={() => {
        if (onClick && !onAdd) onClick(); // fallback if no button
      }}
    >
      <img
        src={bot.avatar_url}
        alt={bot.name}
        className="w-full h-40 object-cover rounded-md mb-4"
      />
      <h3 className="text-xl font-semibold mb-2">{bot.name}</h3>
      <p className="text-gray-300 text-sm mb-2">{bot.bot_class}</p>

      {/* Add / Remove buttons */}
      {onAdd && (
        <button
          className={`mt-3 px-4 py-1 rounded-md text-sm font-semibold ${
            isInArmy
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-yellow-500 hover:bg-yellow-600"
          }`}
          onClick={(e) => {
            e.stopPropagation();
            if (!isInArmy) onAdd();
          }}
        >
          {isInArmy ? "In Army" : "Enlist"}
        </button>
      )}

      {onClick && !onAdd && (
        <button
          className="mt-3 px-4 py-1 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-semibold"
          onClick={(e) => {
            e.stopPropagation();
            onClick(); // releaseFromArmy(bot.id)
          }}
        >
          Release
        </button>
      )}

      {onDelete && (
        <button
          className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white rounded-full w-6 h-6 flex items-center justify-center"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          ✖
        </button>
      )}
    </div>
  );
}

export default BotCard;
