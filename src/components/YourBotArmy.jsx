// src/components/YourBotArmy.jsx
import React from "react";
import BotCard from "./BotCard";

function YourBotArmy({ army, releaseFromArmy, dischargeBot }) {
  return (
    <div className="bg-gray-800 bg-opacity-60 rounded-2xl p-4 shadow-lg border border-gray-700">
      <h2 className="text-2xl font-bold text-yellow-400 mb-4">Your Bot Army</h2>

      {army.length === 0 ? (
        <p className="text-gray-300">No bots enlisted yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {army.map((bot) => (
            <BotCard
              key={bot.id}
              bot={bot}
              onClick={() => releaseFromArmy(bot.id)}   // ✅ THIS IS WHAT MAKES "Release" WORK
              onDelete={() => dischargeBot(bot.id)}     // ❌ Delete permanently
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default YourBotArmy;
