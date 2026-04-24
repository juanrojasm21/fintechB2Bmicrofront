import { useSyncExternalStore, useCallback } from "react";
import { providerStore } from "./providerStore";
import type { ProviderStoreState, WizardStoreState, Invoice } from "./providerStore";

function useStoreSubscribe() {
  return useCallback((listener: () => void) => {
    providerStore.addListener(listener);
    return () => providerStore.removeListener(listener);
  }, []);
}

export function useProviderStore(): ProviderStoreState {
  const subscribe = useStoreSubscribe();
  return useSyncExternalStore(subscribe, () => providerStore.getProviderState());
}

export function useWizardStore(): { state: WizardStoreState; selectedInvoice: Invoice | null } {
  const subscribe = useStoreSubscribe();
  const state = useSyncExternalStore(subscribe, () => providerStore.getWizardState());
  const selectedInvoice = useSyncExternalStore(subscribe, () => providerStore.getWizardSelectedInvoice());
  return { state, selectedInvoice };
}
