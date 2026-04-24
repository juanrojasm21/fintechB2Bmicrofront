import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppLayout, TooltipProvider, Toaster } from "@fintech/ui-core";
import { FactorView } from "./pages/FactorView";
import "@fintech/ui-core/styles/index.css";

const queryClient = new QueryClient({ defaultOptions: { mutations: { retry: 1 } } });

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster position="top-center" richColors />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<FactorView />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);
