import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes } from "react-router-dom";
import { ProviderView } from "./pages/ProviderView";
import { WizardView } from "./pages/WizardView";

const queryClient = new QueryClient({ defaultOptions: { mutations: { retry: 1 } } });

interface ProviderAppProps {
  /** Token de sesión pasado por mf-core Shell */
  token?: string;
}

// Punto de entrada expuesto por Module Federation.
// No incluye BrowserRouter: el Shell (mf-core) provee el contexto de Router.
// En modo standalone el bootstrap.tsx envuelve con BrowserRouter propio.
export function ProviderApp({ token: _token }: ProviderAppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route index element={<ProviderView />} />
        <Route path="wizard" element={<WizardView />} />
      </Routes>
    </QueryClientProvider>
  );
}
