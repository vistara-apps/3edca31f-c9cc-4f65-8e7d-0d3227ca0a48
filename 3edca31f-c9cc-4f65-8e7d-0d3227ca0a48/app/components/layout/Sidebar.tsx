'use client';

import { cn } from '@/app/lib/utils';
import { 
  BarChart3, 
  Users, 
  DollarSign, 
  Settings, 
  User, 
  Plus,
  Split
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  className?: string;
}

const sidebarItems = [
  { href: '/', label: 'Splitr', icon: Split, isTitle: true },
  { href: '/', label: 'Overview', icon: BarChart3 },
  { href: '/projects', label: 'Projects', icon: DollarSign },
  { href: '/collaborators', label: 'Collaborators', icon: Users },
  { href: '/transactions', label: 'Transactions', icon: BarChart3 },
  { href: '/settings', label: 'Settings', icon: Settings },
  { href: '/profile', label: 'Profile', icon: User },
];

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className={cn(
      'flex flex-col w-64 bg-gray-950 border-r border-gray-800 min-h-screen',
      className
    )}>
      <div className="p-4">
        <div className="flex items-center space-x-2 mb-8">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
            <Split className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold text-white">Splitr</span>
        </div>
        
        <nav className="space-y-2">
          {sidebarItems.map((item) => {
            if (item.isTitle) return null;
            
            const isActive = pathname === item.href;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      
      <div className="mt-auto p-4">
        <Link
          href="/projects/new"
          className="flex items-center justify-center space-x-2 w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </Link>
      </div>
    </div>
  );
}
