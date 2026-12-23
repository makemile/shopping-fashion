"use client"
import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ShoppingBag } from "@components/svg/ShoppingBag";
import { BurgerNav } from "@components/svg/BurgerNav";
import { Button } from "@components/ui/Button";
import { CloseCircle } from "@components/svg/CloseCircle";
import { ShoppingCartContext } from "@context/ShoppingCartContext";

const NavLinks = () => {
  const context = useContext(ShoppingCartContext);
   const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  const pathname = usePathname();
  if (!context) return null;
  const openCart = (event: any) => {
    event.stopPropagation();
    event.preventDefault();
    context.openCheckoutSideMenu();
  };

  const signOut = isClient
    ? (localStorage.getItem("sign-out") ?? "false")
    : "false";
  const parsedSignOut = JSON.parse(signOut);
  const isUserSignOut = context.signOut || parsedSignOut;

  const account = isClient
    ? (localStorage.getItem("account") ?? "{}")
    : "{}";
  const formValues = JSON.parse(account);


  const handleSignOut = () => {
    const stringifiedSignOut = JSON.stringify(true);
    localStorage.setItem("sign-out", stringifiedSignOut);
    context.setSignOut(true);
  };

  const getNavLinkStyle = (href: string) =>
    pathname === href
      ? { textDecoration: "underline", textUnderlineOffset: "4px" }
      : {};

  const renderView = () => {
    if (isUserSignOut) {
      return (
        <li className="list-none">
          <Link
            href="/sign-in"
            onClick={() => handleSignOut()}
            style={getNavLinkStyle("/")}
          >
            Sign out
          </Link>
        </li>
      );
    } else {
      return (
        <div className="flex gap-5 items-center">
          <li className="text-white list-none">{formValues.email}</li>
          <li className="list-none">
            <Link href="/my-orders" style={getNavLinkStyle("/my-orders")}>
              My Orders
            </Link>
          </li>
          <li className="list-none">
            <Link href="my-account" style={getNavLinkStyle("/my-account")}>
              My Account
            </Link>
          </li>
          <li className="list-none">
            <Link
              href="/sign-in"
              style={getNavLinkStyle("/sign-in")}
              onClick={() => handleSignOut()}
            >
              Sign out
            </Link>
          </li>
        </div>
      );
    }
  };
  return (
    <>
      <Link href="/" style={getNavLinkStyle("/")}>
        All
      </Link>

      <Link href="/clothes" style={getNavLinkStyle("/clothes")}>
        Clothes
      </Link>

      <Link href="/electronics" style={getNavLinkStyle("/electronics")}>
        Electronics
      </Link>

      <Link href="/furniture" style={getNavLinkStyle("/furniture")}>
        Furnitures
      </Link>

      <Link href="/miscellaneous" style={getNavLinkStyle("/miscellaneous")}>
        Miscellaneous
      </Link>

      <Link href="/shoes" style={getNavLinkStyle("/shoes")}>
        Shoes
      </Link>

      <div>{renderView()}</div>
      <li className="list-none">
        <button
          type="button"
          onClick={openCart}
          aria-label="Open shopping cart"
          className="flex gap-1 items-center cursor-pointer
               focus:outline-none focus:ring-2 focus:ring-white"
        >
          <ShoppingBag fillColor="transparent" aria-hidden="true" />
          <span aria-hidden="true">{context.count}</span>
          <span className="sr-only">{context.count} items in cart</span>
        </button>
      </li>
    </>
  );
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="flex w-full justify-between items-center">
        <Link href="/" className="font-bold">
          SHOPI
        </Link>
        <div className="hidden gap-3 md:flex items-center">
          <NavLinks />
        </div>
        <div className="md:hidden">
          <Button onClick={toggleNavbar} type="button">
            {isOpen ? (
              <Button>
                <CloseCircle />
              </Button>
            ) : (
              <BurgerNav />
            )}
          </Button>
        </div>
      </nav>
      {isOpen && (
        <div className="md:hidden flex basis-full flex-col items-center gap-3">
          <NavLinks />
        </div>
      )}
    </>
  );
};
