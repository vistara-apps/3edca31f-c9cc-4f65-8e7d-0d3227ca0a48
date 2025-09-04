'use client';

import { PayoutTransaction } from '../types';

interface TransactionHistoryProps {
  transactions: PayoutTransaction[];
  variant?: 'default';
}

export function TransactionHistory({ transactions, variant = 'default' }: TransactionHistoryProps) {
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const getStatusColor = (status: PayoutTransaction['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (transactions.length === 0) {
    return (
      <div className="card text-center py-8">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions yet</h3>
        <p className="text-gray-600">Transaction history will appear here once payouts are processed.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-display text-gray-900 mb-4">Transaction History</h3>
      <div className="space-y-3">
        {transactions.map((transaction) => (
          <div key={transaction.transactionId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-gray-900">{transaction.amount.toFixed(3)} ETH</p>
                <p className="text-sm text-gray-600">
                  To {formatAddress(transaction.beneficiaryAddress)}
                </p>
                <p className="text-xs text-gray-500">
                  {transaction.timestamp.toLocaleDateString()} at {transaction.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(transaction.status)}`}>
                {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
              </span>
              {transaction.txHash && (
                <p className="text-xs text-gray-500 mt-1">
                  <a 
                    href={`https://basescan.org/tx/${transaction.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary"
                  >
                    View on BaseScan ↗
                  </a>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
