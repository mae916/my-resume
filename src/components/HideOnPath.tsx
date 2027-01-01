'use client';

import { usePathname } from 'next/navigation';

interface HideOnPathProps {
  /** 이 경로로 시작하는 페이지에서는 children을 숨긴다 */
  prefix: string;
  children: React.ReactNode;
}

export default function HideOnPath({ prefix, children }: HideOnPathProps) {
  const pathname = usePathname();
  if (pathname.startsWith(prefix)) return null;
  return <>{children}</>;
}
