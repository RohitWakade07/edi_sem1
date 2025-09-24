'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, FileText, Home, Leaf, ShoppingCart, Tractor } from 'lucide-react';

import { SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/marketplace', label: 'Marketplace', icon: ShoppingCart },
  { href: '/contract-farming', label: 'Contract Farming', icon: FileText },
  { href: '/recommendations', label: 'Pesticide Recs', icon: Leaf },
  { href: '/soil-health', label: 'Soil & Crop Recs', icon: Tractor },
  { href: '/chat', label: 'Marathi Chatbot', icon: Bot },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <>
      <div className="flex h-14 shrink-0 items-center border-b px-4 lg:h-16 lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold font-headline">
          <Icons.logo className="h-6 w-6 text-primary" />
          <span className="group-data-[collapsible=icon]:hidden">Krishi Sahayak</span>
        </Link>
      </div>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
