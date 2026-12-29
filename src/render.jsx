import React from "react";
import { renderToString } from "react-dom/server";
import PublicApp from "./PublicApp.jsx";

export function renderPublic() {
  return renderToString(<PublicApp />);
}
