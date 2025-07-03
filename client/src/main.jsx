import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { appStore } from "./app/store.js";
import { Toaster } from "sonner";
import { useLoadUserQuery } from "./features/api/authApi";
import LoadingScreen from "./components/loader/LoadingScreen";

const Custom = ({ children }) => {
  const token = localStorage.getItem("token");
  const queryResult = useLoadUserQuery(undefined, { skip: !token });

  // Only show loading if we have a token and are actually loading/fetching
  const isLoadingUser = token && (queryResult.isLoading || queryResult.isFetching);

  return <>{isLoadingUser ? <LoadingScreen /> : children}</>;
};

createRoot(document.getElementById("root")).render(
  <Provider store={appStore}>
    <StrictMode>
      <Custom>
        <App />
        <Toaster richColors position="top-center" />
      </Custom>
    </StrictMode>
  </Provider>
);