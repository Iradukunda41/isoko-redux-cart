import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Provider } from "react-redux"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import App from "./App"
import { store } from "./app/store"
import "./index.css"

const queryClient = new QueryClient()
// The root element of the application is selected from the DOM, and a React root is created for rendering the application. The application is wrapped with StrictMode for highlighting potential problems, Provider for Redux state management, and QueryClientProvider for React Query state management.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
)