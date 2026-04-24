import { useSyncExternalStore, useCallback } from "react";
import { factorStore } from "./factorStore";
import type { InvoiceStoreState, AssignmentStoreState } from "./factorStore";

function useStoreSubscribe() {
  return useCallback((listener: () => void) => {
    factorStore.addListener(listener);
    return () => factorStore.removeListener(listener);
  }, []);
}

export function useInvoiceStore(): InvoiceStoreState {
  const subscribe = useStoreSubscribe();
  return useSyncExternalStore(subscribe, () => factorStore.getInvoiceState());
}

export function useAssignmentStore(): AssignmentStoreState {
  const subscribe = useStoreSubscribe();
  return useSyncExternalStore(subscribe, () => factorStore.getAssignmentState());
}
