
"use client";

import { useState, useEffect } from "react";

export type FeeLevel = "slow" | "standard" | "fast";

export interface FeeEstimate {
  level: FeeLevel;
  gasPrice: string;
  estimatedTime: string;
  usdCost: string;
}

export interface NetworkCongestion {
  level: "high" | "medium" | "low";
  description: string;
}

export function useFeeEstimates() {
  const [feeEstimates, setFeeEstimates] = useState<FeeEstimate[]>([]);
  const [networkCongestion, setNetworkCongestion] = useState<NetworkCongestion>({
    level: "medium",
    description: "Normal network activity"
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFeeEstimates = async () => {
    try {
      setLoading(true);
      setError(null);

      // Simulate API call to Base RPC
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock data for demonstration
      const mockEstimates: FeeEstimate[] = [
        {
          level: "slow",
          gasPrice: "0.5 gwei",
          estimatedTime: "2-5 min",
          usdCost: "$0.08"
        },
        {
          level: "standard",
          gasPrice: "1.2 gwei",
          estimatedTime: "30-60 sec",
          usdCost: "$0.15"
        },
        {
          level: "fast",
          gasPrice: "2.1 gwei",
          estimatedTime: "10-30 sec",
          usdCost: "$0.25"
        }
      ];

      // Mock congestion data
      const congestionLevel = Math.random() > 0.7 ? "high" : Math.random() > 0.3 ? "medium" : "low";
      const congestionDescriptions = {
        high: "High network activity - fees elevated",
        medium: "Normal network activity",
        low: "Low network activity - good time to transact"
      };

      setFeeEstimates(mockEstimates);
      setNetworkCongestion({
        level: congestionLevel,
        description: congestionDescriptions[congestionLevel]
      });
    } catch (err) {
      setError("Failed to fetch fee estimates");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeeEstimates();
    
    // Refresh every 30 seconds
    const interval = setInterval(fetchFeeEstimates, 30000);
    return () => clearInterval(interval);
  }, []);

  return {
    feeEstimates,
    networkCongestion,
    loading,
    error,
    refresh: fetchFeeEstimates
  };
}
