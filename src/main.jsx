import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "@mantine/core/styles.css";
import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import { MantineProvider } from "@mantine/core";
import { StudentProvider } from "./context/StudentContext";

const root = createRoot(document.getElementById("root"));

root.render(
  <StrictMode>
    <MantineProvider>
      <StudentProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </StudentProvider>
    </MantineProvider>
  </StrictMode>
);
