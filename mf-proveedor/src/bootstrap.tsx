// Modo standalone: corre mf-proveedor en localhost:3001 de forma independiente
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppLayout, TooltipProvider, Toaster } from "@fintech/ui-core";
import { ProviderView } from "./pages/ProviderView";
import { WizardView } from "./pages/WizardView";
import "@fintech/ui-core/styles/index.css";

const queryClient = new QueryClient({ defaultOptions: { mutations: { retry: 1 } } });

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster position="top-center" richColors />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<ProviderView />} />
            <Route path="wizard" element={<WizardView />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);
