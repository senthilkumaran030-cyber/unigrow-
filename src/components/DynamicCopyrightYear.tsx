"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
const getClientYear = () => String(new Date().getFullYear());
const getServerYear = () => "";

export function DynamicCopyrightYear() {
  const year = useSyncExternalStore(
    emptySubscribe,
    getClientYear,
    getServerYear
  );

  return <span suppressHydrationWarning>{year}</span>;
}
