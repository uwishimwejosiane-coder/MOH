import { BrowserRouter } from "react-router-dom";
import AppRoutes from "../routes/index.jsx";
import { ErrorBoundary } from "../errors/ErrorBoundary.jsx";
import ErrorFallback from "../errors/ErrorFallback.jsx";
import { AuthProvider } from "./providers/AuthProvider.jsx";
import { LoadingProvider } from "./providers/LoadingProvider.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary fallback={<ErrorFallback />}>
        <AuthProvider>
          <LoadingProvider>
            <AppRoutes />
          </LoadingProvider>
        </AuthProvider>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
