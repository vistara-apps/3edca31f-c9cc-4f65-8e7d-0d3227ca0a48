'use client';

import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Identity } from '@coinbase/onchainkit/identity';
import { useAccount } from 'wagmi';
import { Bell, Search } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export function Header({ title = 'Revenue Splitter', subtitle = 'Fund your fund dashboard' }: HeaderProps) {
  const { address } = useAccount();

  return (
    <header className="flex items-center justify-between p-6 bg-gray-950 border-b border-gray-800">
      <div>
        <h1 className="text-2xl font-bold text-white">{title}</h1>
        {subtitle && (
          <p className="text-gray-400 mt-1">{subtitle}</p>
        )}
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search projects..."
            className="pl-10 w-64 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
          />
        </div>
        
        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
          <Bell className="w-5 h-5" />
        </Button>
        
        {address ? (
          <div className="flex items-center space-x-2">
            <Identity 
              address={address}
              className="bg-gray-800 text-white"
            />
          </div>
        ) : (
          <ConnectWallet />
        )}
      </div>
    </header>
  );
}
