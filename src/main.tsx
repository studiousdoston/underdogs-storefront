import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { CssBaseline } from "@mui/material";
import { CssVarsProvider } from "@mui/joy";

import App from "./App.tsx";
import { store } from "./store.ts";
import { theme } from "./theme.ts";
import { startSessionGuard } from "./lib/sessionGuard.ts";
import { removeOldMemberData } from "./lib/utils/oldStorage.ts";

import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./index.css";

removeOldMemberData();
startSessionGuard();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <CssVarsProvider theme={theme}>
        <CssBaseline>
          <App />
        </CssBaseline>
      </CssVarsProvider>
    </Provider>
  </StrictMode>,
);
