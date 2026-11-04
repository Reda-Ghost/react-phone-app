import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Query from "./Query.jsx";
import "./App.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Query />
    </QueryClientProvider>
  </StrictMode>,
);
