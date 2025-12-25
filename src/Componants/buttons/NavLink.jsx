// "use client"
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import React from 'react';

// const NavLink = ({children , href}) => {
//     const pathName = usePathname()
//     return (
//       <Link className={`${pathName.startsWith(href) ? "text-primary" : ''} font-medium` } href={href}>{children}</Link>
//     );
// };

// export default NavLink;

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ children, href }) => {
  const pathname = usePathname();

  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`${isActive ? "text-primary" : ""} font-medium`}
    >
      {children}
    </Link>
  );
};

export default NavLink;
