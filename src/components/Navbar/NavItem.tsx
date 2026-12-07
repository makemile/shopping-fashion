import Link from "next/link";

export const NavItem = ({ to, children, activeStyle }: any) => {
  return (
    <Link
      href={to}
      className={({ isActive }) => (isActive ? activeStyle : undefined)}
    >
      {children}
    </Link>
  );
};
