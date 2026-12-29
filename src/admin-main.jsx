import React from "react";
import { hydrateRoot } from "react-dom/client";
import AdminApp from "./AdminApp.jsx";
hydrateRoot(document.getElementById("root"), <AdminApp isOwner activate />);
