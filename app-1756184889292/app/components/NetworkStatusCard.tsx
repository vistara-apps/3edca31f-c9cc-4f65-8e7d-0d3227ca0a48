
"use client";

import type { NetworkCongestion } from "../hooks/useFeeEstimates";

interface NetworkStatusCardProps {
  congestion: NetworkCongestion;
}

export function NetworkStatusCard({ congestion }: NetworkStatusCardProps) {
  const getStatusIcon = () => {
    switch (congestion.level) {
      case "high":
        return "🔴";
      case "medium":
        return "🟡";
      case "low":
        return "🟢";
    }
  };

  const getStatusClass = () => {
    switch (congestion.level) {
      case "high":
        return "network-status-high";
      case "medium":
        return "network-status-medium";
      case "low":
        return "network-status-low";
    }
  };

  return (
    <div className={`card ${getStatusClass()} animate-fade-in`}>
      <div className="flex items-start space-x-3">
        <span className="text-2xl">{getStatusIcon()}</span>
        <div className="flex-1">
          <h3 className="font-semibold text-sm mb-1">
            Base Network Status
          </h3>
          <p className="text-sm opacity-90">
            {congestion.description}
          </p>
          <div className="text-xs mt-2 opacity-75">
            {congestion.level === "high" && "Consider waiting for lower fees"}
            {congestion.level === "medium" && "Standard transaction costs"}
            {congestion.level === "low" && "Great time for transactions"}
          </div>
        </div>
      </div>
    </div>
  );
}
