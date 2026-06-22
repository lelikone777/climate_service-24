"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { ymGoal } from "@/components/metrika/YandexMetrika";

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  goal: string;
  goalParams?: Record<string, unknown>;
};

export function TrackedLink({ goal, goalParams, onClick, ...props }: TrackedLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    ymGoal(goal, goalParams);
    onClick?.(event);
  };

  return <a {...props} onClick={handleClick} />;
}

