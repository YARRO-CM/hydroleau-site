import React from "react";
import ReactPDF from "@react-pdf/renderer";
import path from "path";
import CVPdf from "./CVPdf";

(async () => {
  const out = path.resolve(__dirname, "cv.pdf");
  await ReactPDF.render(<CVPdf />, out);
  console.log("PDF généré :", out);
})();