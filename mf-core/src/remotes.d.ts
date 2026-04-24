declare module "mfProveedor/ProviderApp" {
  import { FC } from "react";
  interface ProviderAppProps { token?: string; }
  export const ProviderApp: FC<ProviderAppProps>;
}

declare module "mfFactor/FactorApp" {
  import { FC } from "react";
  interface FactorAppProps { token?: string; }
  export const FactorApp: FC<FactorAppProps>;
}

declare module "mfPagador/PayerApp" {
  import { FC } from "react";
  interface PayerAppProps { token?: string; }
  export const PayerApp: FC<PayerAppProps>;
}
