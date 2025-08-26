
"use client";

import { useState } from "react";
import type { FeeEstimate } from "../hooks/useFeeEstimates";

interface FeeSliderProps {
  feeEstimates: FeeEstimate[];
  onFeeSelect: (estimate: FeeEstimate) => void;
  selectedFee?: FeeEstimate;
}

export function FeeSlider({ feeEstimates, onFeeSelect, selectedFee }: FeeSliderProps) {
  const [sliderValue, setSliderValue] = useState(1);

  const handleSliderChange = (value: number) => {
    setSliderValue(value);
    if (feeEstimates[value]) {
      onFeeSelect(feeEstimates[value]);
    }
  };

  if (feeEstimates.length === 0) return null;

  return (
    <div className="card animate-fade-in">
      <h3 className="text-lg font-semibold text-text-primary mb-4">
        Fee vs Speed Trade-off
      </h3>
      
      <div className="space-y-4">
        <div className="relative">
          <input
            type="range"
            min="0"
            max={feeEstimates.length - 1}
            value={sliderValue}
            onChange={(e) => handleSliderChange(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, hsl(140 50% 50%) 0%, hsl(210 70% 50%) 50%, hsl(0 70% 50%) 100%)`
            }}
          />
          <div className="flex justify-between text-sm text-text-secondary mt-2">
            <span>Cheaper</span>
            <span>Faster</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {feeEstimates.map((estimate, index) => (
            <button
              key={estimate.level}
              onClick={() => {
                setSliderValue(index);
                onFeeSelect(estimate);
              }}
              className={`p-3 rounded-md border-2 transition-all duration-250 ${
                sliderValue === index
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-gray-200 bg-surface hover:border-primary/50"
              }`}
            >
              <div className="text-xs font-medium capitalize mb-1">
                {estimate.level}
              </div>
              <div className="text-sm font-semibold">{estimate.gasPrice}</div>
              <div className="text-xs text-text-secondary">{estimate.estimatedTime}</div>
              <div className="text-xs font-medium text-accent">{estimate.usdCost}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
