"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

type LegacyLinkProps = ComponentProps<typeof Link>;

export function LegacyLink({ href, onClick, ...props }: LegacyLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0 ||
      props.target
    ) {
      return;
    }

    const targetHref = typeof href === "string" ? href : href.toString();

    if (targetHref.startsWith("#") || targetHref.startsWith("mailto:") || targetHref.startsWith("tel:")) {
      return;
    }

    event.preventDefault();
    window.location.href = targetHref;
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}
