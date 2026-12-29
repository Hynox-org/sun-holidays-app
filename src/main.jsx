import React from "react";
import { hydrateRoot } from "react-dom/client";
import PublicApp from "./PublicApp.jsx";

hydrateRoot(document.getElementById("root"), <PublicApp activate />);
