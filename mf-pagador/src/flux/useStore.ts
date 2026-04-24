import { useSyncExternalStore, useCallback } from "react";
import { payerStore } from "./payerStore";
import type { PayerStoreState } from "./payerStore";

function useStoreSubscribe() {
  return useCallback((listener: () => void) => {
    payerStore.addListener(listener);
    return () => payerStore.removeListener(listener);
  }, []);
}

export function usePayerStore(): PayerStoreState {
  const subscribe = useStoreSubscribe();
  return useSyncExternalStore(subscribe, () => payerStore.getState());
}
