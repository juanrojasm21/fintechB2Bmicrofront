import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes } from "react-router-dom";
import { PayerView } from "./pages/PayerView";

const queryClient = new QueryClient({ defaultOptions: { mutations: { retry: 1 } } });

interface PayerAppProps {
  token?: string;
}

export function PayerApp({ token: _token }: PayerAppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route index element={<PayerView />} />
      </Routes>
    </QueryClientProvider>
  );
}
