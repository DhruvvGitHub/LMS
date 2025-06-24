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
  const { isLoading, isFetching, isUninitialized  } = useLoadUserQuery();
  return <>{isLoading || isFetching || isUninitialized ? <LoadingScreen /> : children}</>;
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