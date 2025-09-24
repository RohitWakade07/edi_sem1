'use client';

import { Link, usePathname } from '@/navigation';
import { Bot, FileText, Home, Leaf, ShoppingCart, Tractor, User } from 'lucide-react';

import { SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import { useTranslations } from 'next-intl';

export function Nav() {
  const pathname = usePathname();
  const t = useTranslations('Navigation');

  const navItems = [
    { href: '/', label: t('home'), icon: Home },
    { href: '/marketplace', label: t('marketplace'), icon: ShoppingCart },
    { href: '/contract-farming', label: t('contractFarming'), icon: FileText },
    { href: '/recommendations', label: t('pesticideRecs'), icon: Leaf },
    { href: '/soil-health', label: t('soilAndCropRecs'), icon: Tractor },
    { href: '/chat', label: t('marathiChatbot'), icon: Bot },
    { href: '/profile', label: t('profile'), icon: User },
  ];


  return (
    <>
      <div className="flex h-14 shrink-0 items-center border-b px-4 lg:h-16 lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold font-headline">
          <Icons.logo className="h-6 w-6 text-primary" />
          <span className="group-data-[collapsible=icon]:hidden">{t('appName')}</span>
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
