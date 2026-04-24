const delay = (ms: number) => new Promise<void>((resolve) => { setTimeout(resolve, ms); });

export const mockDianApi = {
  acknowledgePayerCession: (_notificationId: string) => delay(1500),
  confirmPayerPaymentToFactor: (_notificationId: string) => delay(1500),
};
