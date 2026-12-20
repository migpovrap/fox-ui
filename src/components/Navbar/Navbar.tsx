import React from "react";
import { cn } from "../../utils/cn";
import styles from "./Navbar.module.css";

export interface NavbarProps extends React.ComponentPropsWithRef<"header"> {
  /** Stick to the top @default true */
  sticky?: boolean;
  /** Fix navbar to the top @default false */
  fixed?: boolean;
  /** Translucent background blur @default true */
  blur?: boolean;
}

export function NavbarRoot({
  children,
  sticky = true,
  fixed = false,
  blur = true,
  className,
  ref,
  ...props
}: NavbarProps) {
  return (
    <header
      ref={ref}
      className={cn(
        styles.navbar,
        fixed ? styles.fixed : sticky && styles.sticky,
        blur && styles.blur,
        className
      )}
      {...props}>
      <div className={styles.inner}>{children}</div>
    </header>
  );
}

export type NavbarBrandProps = React.ComponentPropsWithRef<"div">;

export function NavbarBrand({ children, className, ref, ...props }: NavbarBrandProps) {
  return (
    <div ref={ref} className={cn(styles.brand, className)} {...props}>
      {children}
    </div>
  );
}

export type NavbarLinksProps = React.ComponentPropsWithRef<"nav">;

export function NavbarLinks({ children, className, ref, ...props }: NavbarLinksProps) {
  return (
    <nav ref={ref} className={cn(styles.links, className)} {...props}>
      {children}
    </nav>
  );
}

export type NavbarActionsProps = React.ComponentPropsWithRef<"div">;

export function NavbarActions({ children, className, ref, ...props }: NavbarActionsProps) {
  return (
    <div ref={ref} className={cn(styles.actions, className)} {...props}>
      {children}
    </div>
  );
}

export const Navbar = Object.assign(NavbarRoot, {
  Brand: NavbarBrand,
  Links: NavbarLinks,
  Actions: NavbarActions,
});
