import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes } from "react-router-dom";
import { FactorView } from "./pages/FactorView";

const queryClient = new QueryClient({ defaultOptions: { mutations: { retry: 1 } } });

interface FactorAppProps {
  token?: string;
}

export function FactorApp({ token: _token }: FactorAppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route index element={<FactorView />} />
      </Routes>
    </QueryClientProvider>
  );
}
