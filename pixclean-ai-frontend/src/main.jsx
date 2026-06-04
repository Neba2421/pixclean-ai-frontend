import React
  from "react";

import ReactDOM
  from "react-dom/client";

import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";

import { SpeedInsights }
  from "@vercel/speed-insights/react";

import App
  from "./App";

import AppErrorBoundary
  from "./components/AppErrorBoundary";

import "./styles/globals.css";

import "./styles/animations.css";

import "./styles/checkerboard.css";

const queryClient =
  new QueryClient();

ReactDOM.createRoot(
  document.getElementById(
    "root"
  )
).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <QueryClientProvider
        client={
          queryClient
        }
      >
        <App />
        <SpeedInsights />
      </QueryClientProvider>
    </AppErrorBoundary>
  </React.StrictMode>
);
