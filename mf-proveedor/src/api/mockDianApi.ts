const delay = (ms: number) => new Promise<void>((resolve) => { setTimeout(resolve, ms); });

export const mockDianApi = {
  submitProviderOffer: () => delay(1500),
  completeWizardOffer: () => delay(1500),
};
