"use client";

import NextLink from "next/link";
import { usePathname, useRouter as useNextRouter } from "next/navigation";
import type { AnchorHTMLAttributes, ComponentType, ReactNode } from "react";

type ActiveProps =
  | { className?: string }
  | (() => { className?: string })
  | undefined;

type CompatLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> & {
  to: string;
  activeProps?: ActiveProps;
  activeOptions?: { exact?: boolean };
  preload?: unknown;
};

type RouteOptions = {
  component?: ComponentType;
  head?: () => unknown;
  server?: unknown;
  shellComponent?: ComponentType<{ children: ReactNode }>;
  notFoundComponent?: ComponentType;
  errorComponent?: ComponentType<{ error: Error; reset: () => void }>;
};

function isActivePath(pathname: string, to: string, exact?: boolean) {
  if (exact) return pathname === to;
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

function resolveActiveClassName(activeProps: ActiveProps) {
  const props = typeof activeProps === "function" ? activeProps() : activeProps;
  return props?.className;
}

export function Link({
  to,
  activeProps,
  activeOptions,
  className,
  preload: _preload,
  ...props
}: CompatLinkProps) {
  void _preload;

  const pathname = usePathname() ?? "/";
  const activeClassName = isActivePath(pathname, to, activeOptions?.exact)
    ? resolveActiveClassName(activeProps)
    : undefined;
  const mergedClassName = [className, activeClassName].filter(Boolean).join(" ");

  return (
    <NextLink href={to} className={mergedClassName || undefined} {...props} />
  );
}

export function createFileRoute<Path extends string>(path: Path) {
  return function defineRoute<Options extends RouteOptions>(options: Options) {
    return {
      path,
      options,
      useRouteContext: () => ({}),
    };
  };
}

export function createRootRouteWithContext<_Context>() {
  return function defineRootRoute<Options extends RouteOptions>(options: Options) {
    return {
      path: "/",
      options,
      useRouteContext: () => ({} as _Context),
    };
  };
}

export function Outlet() {
  return null;
}

export function HeadContent() {
  return null;
}

export function Scripts() {
  return null;
}

export function useRouter() {
  const router = useNextRouter();

  return {
    ...router,
    invalidate: () => router.refresh(),
  };
}
