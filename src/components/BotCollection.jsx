// src/components/BotCollection.jsx
import React from "react";
import BotCard from "./BotCard";

function BotCollection({ bots, addToArmy, showBotSpecs, army }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-yellow-300">Available Bots</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {bots.map((bot) => (
          <BotCard
            key={bot.id}
            bot={bot}
            onClick={() => showBotSpecs(bot)}
            onAdd={() => addToArmy(bot)}
            isInArmy={army.some((b) => b.id === bot.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default BotCollection;
