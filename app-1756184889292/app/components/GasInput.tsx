
"use client";

import { useState } from "react";

interface GasInputProps {
  onAmountChange: (amount: string) => void;
  variant?: "default" | "withMax";
}

export function GasInput({ onAmountChange, variant = "default" }: GasInputProps) {
  const [amount, setAmount] = useState("");

  const handleAmountChange = (value: string) => {
    setAmount(value);
    onAmountChange(value);
  };

  const presetAmounts = ["0.01", "0.1", "1.0"];

  return (
    <div className="card animate-fade-in">
      <h3 className="text-lg font-semibold text-text-primary mb-4">
        Transaction Amount (ETH)
      </h3>
      
      <div className="space-y-3">
        <div className="relative">
          <input
            type="number"
            value={amount}
            onChange={(e) => handleAmountChange(e.target.value)}
            placeholder="0.00"
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary text-lg"
          />
          <span className="absolute right-3 top-3 text-text-secondary">ETH</span>
        </div>

        {variant === "withMax" && (
          <div className="flex space-x-2">
            {presetAmounts.map((preset) => (
              <button
                key={preset}
                onClick={() => handleAmountChange(preset)}
                className="flex-1 py-2 px-3 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors duration-250"
              >
                {preset} ETH
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
