/**
 * Wouter compatibility shim for TanStack Router.
 * Lets pages ported from a wouter-based app keep using
 * `Link`, `useLocation`, `useParams`, `useSearch` unchanged.
 */
import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import {
  useNavigate,
  useRouterState,
  useParams as useTsrParams,
  Link as TsrLink,
} from "@tanstack/react-router";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  to?: string;
  children?: ReactNode;
  activeClassName?: string;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, to, children, activeClassName: _a, ...rest },
  ref,
) {
  const target = href ?? to ?? "/";
  // Fall back to a plain <a> for typed-safety escape; the app was designed
  // with runtime string URLs so this is intentional.
  const anyProps = rest as Record<string, unknown>;
  return (
    <TsrLink
      ref={ref as never}
      to={target as never}
      {...anyProps}
    >
      {children}
    </TsrLink>
  );
});

export function useLocation(): [string, (to: string) => void] {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const setLocation = (to: string) => {
    navigate({ to: to as never });
  };
  return [pathname, setLocation];
}

export function useParams<T extends Record<string, string> = Record<string, string>>(): T {
  // strict:false makes it usable inside components that aren't route leaves.
  return useTsrParams({ strict: false }) as T;
}

export function useSearch(): string {
  return useRouterState({ select: (s) => s.location.searchStr ?? "" });
}
