const delay = (ms: number) => new Promise<void>((resolve) => { setTimeout(resolve, ms); });

export const mockDianApi = {
  acceptFactorAssignment: () => delay(1500),
};
