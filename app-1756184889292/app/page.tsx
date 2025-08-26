
"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useState, useCallback } from "react";
import { useFeeEstimates, type FeeEstimate } from "./hooks/useFeeEstimates";
import { FeeSlider } from "./components/FeeSlider";
import { NetworkStatusCard } from "./components/NetworkStatusCard";
import { GasInput } from "./components/GasInput";
import { PrimaryButton } from "./components/PrimaryButton";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [selectedFee, setSelectedFee] = useState<FeeEstimate | null>(null);
  const [transactionAmount, setTransactionAmount] = useState("");

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();
  
  const { feeEstimates, networkCongestion, loading, error, refresh } = useFeeEstimates();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  useEffect(() => {
    if (feeEstimates.length > 0 && !selectedFee) {
      setSelectedFee(feeEstimates[1]); // Default to standard fee
    }
  }, [feeEstimates, selectedFee]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const handleFeeSelect = (estimate: FeeEstimate) => {
    setSelectedFee(estimate);
  };

  const handleAmountChange = (amount: string) => {
    setTransactionAmount(amount);
  };

  const saveFrameButton = () => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="text-primary hover:text-primary/80 text-sm font-medium transition-colors duration-250"
        >
          + Save
        </button>
      );
    }

    if (frameAdded) {
      return (
        <div className="text-accent text-sm font-medium">
          ✓ Saved
        </div>
      );
    }

    return null;
  };

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-bg">
        <div className="w-full max-w-md mx-auto px-4 py-6">
          <div className="flex justify-center items-center h-64">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-text-secondary">Loading fee estimates...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-bg text-text-primary">
      <div className="w-full max-w-md mx-auto px-4 py-4">
        <header className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">⛽</span>
            </div>
            <div>
              <h1 className="text-xl font-semibold">Gas Saver</h1>
              <p className="text-xs text-text-secondary">Navigate fees like a pro</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Wallet className="z-10">
              <ConnectWallet>
                <div className="flex items-center space-x-2 px-3 py-2 bg-surface rounded-md border">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">👤</span>
                  </div>
                  <Name className="text-sm" />
                </div>
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                  <EthBalance />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
            {saveFrameButton()}
          </div>
        </header>

        <main className="space-y-4">
          <NetworkStatusCard congestion={networkCongestion} />
          
          <GasInput onAmountChange={handleAmountChange} variant="withMax" />
          
          {error ? (
            <div className="card bg-red-50 border-red-200 text-red-700">
              <div className="flex items-center justify-between">
                <span>{error}</span>
                <button
                  onClick={refresh}
                  className="text-red-600 hover:text-red-800 text-sm font-medium"
                >
                  Retry
                </button>
              </div>
            </div>
          ) : (
            <FeeSlider
              feeEstimates={feeEstimates}
              onFeeSelect={handleFeeSelect}
              selectedFee={selectedFee}
            />
          )}

          {selectedFee && (
            <div className="card bg-primary/5 border-primary/20 animate-fade-in">
              <h3 className="text-sm font-semibold text-primary mb-2">
                Selected Fee Estimate
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-text-secondary">Gas Price:</span>
                  <div className="font-semibold">{selectedFee.gasPrice}</div>
                </div>
                <div>
                  <span className="text-text-secondary">Est. Time:</span>
                  <div className="font-semibold">{selectedFee.estimatedTime}</div>
                </div>
                <div>
                  <span className="text-text-secondary">Cost:</span>
                  <div className="font-semibold text-accent">{selectedFee.usdCost}</div>
                </div>
                <div>
                  <span className="text-text-secondary">Priority:</span>
                  <div className="font-semibold capitalize">{selectedFee.level}</div>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <PrimaryButton>
              Use These Settings
            </PrimaryButton>
            <button
              onClick={refresh}
              className="btn-secondary w-full"
            >
              🔄 Refresh Estimates
            </button>
          </div>
        </main>

        <footer className="mt-6 pt-4 text-center">
          <button
            onClick={() => openUrl("https://base.org/builders/minikit")}
            className="text-text-secondary hover:text-text-primary text-xs transition-colors duration-250"
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </div>
  );
}
