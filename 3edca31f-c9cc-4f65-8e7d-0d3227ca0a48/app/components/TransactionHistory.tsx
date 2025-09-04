'use client';

import { PayoutTransaction } from '@/app/lib/types';
import { formatCurrency, formatAddress } from '@/app/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Clock, CheckCircle, XCircle, ExternalLink } from 'lucide-react';

interface TransactionHistoryProps {
  transactions: PayoutTransaction[];
  variant?: 'default';
}

export function TransactionHistory({
  transactions,
  variant = 'default'
}: TransactionHistoryProps) {
  const getStatusIcon = (status: PayoutTransaction['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-400" />;
    }
  };

  const getStatusBadge = (status: PayoutTransaction['status']) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">Completed</Badge>;
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>;
      default:
        return <Badge variant="warning">Pending</Badge>;
    }
  };

  if (transactions.length === 0) {
    return (
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-white">Transaction History</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <div className="text-gray-400">
            <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No transactions yet</p>
            <p className="text-sm mt-2">Payouts will appear here once processed</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="text-white">Transaction History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div
              key={transaction.transactionId}
              className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700"
            >
              <div className="flex items-center space-x-3">
                {getStatusIcon(transaction.status)}
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-white">
                      {formatCurrency(transaction.amount)}
                    </span>
                    {getStatusBadge(transaction.status)}
                  </div>
                  <div className="text-sm text-gray-400">
                    To {formatAddress(transaction.beneficiaryAddress)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {transaction.timestamp.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {transaction.txHash && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-gray-400 hover:text-white"
                    onClick={() => window.open(
                      `https://basescan.org/tx/${transaction.txHash}`,
                      '_blank'
                    )}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
