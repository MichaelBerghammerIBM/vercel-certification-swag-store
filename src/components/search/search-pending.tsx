"use client";

import {
  createContext,
  type ReactNode,
  type TransitionStartFunction,
  use,
  useTransition,
} from "react";

type PendingState = {
  pending: boolean;
  startTransition: TransitionStartFunction;
};

const PendingContext = createContext<PendingState | null>(null);

// Links the filters (which start the navigation) to the results (which show the loading state).
export function SearchPendingProvider({ children }: { children: ReactNode }) {
  const [pending, startTransition] = useTransition();

  return (
    <PendingContext value={{ pending, startTransition }}>
      {children}
    </PendingContext>
  );
}

function usePendingState() {
  const state = use(PendingContext);
  if (!state) throw new Error("Missing SearchPendingProvider");
  return state;
}

export const useSearchTransition = () => usePendingState().startTransition;
export const useSearchPending = () => usePendingState().pending;

// Shows the skeleton while a search navigation is in flight, instead of the stale results.
export function SearchResultsFrame({
  skeleton,
  children,
}: {
  skeleton: ReactNode;
  children: ReactNode;
}) {
  const state = use(PendingContext);

  return (
    <div aria-busy={state?.pending ?? false}>
      {state?.pending ? skeleton : children}
    </div>
  );
}
