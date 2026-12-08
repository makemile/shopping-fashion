import Link from "next/link";
import { usePathname } from "next/navigation";

export const NavItem = ({ to, children, activeStyle }: any) => {
  const pathname = usePathname();
  const isActive = pathname === to;
  return (
    <Link href={to} className={isActive ? activeStyle : undefined}>
      {children}
    </Link>
  );
};
