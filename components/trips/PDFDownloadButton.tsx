"use client";

import { toPng } from "html-to-image";
import jsPDF from "jspdf";

export default function PDFDownloadButton() {
  const downloadPDF = async () => {
    const node = document.getElementById("trip-details");

    if (!node) return;

    const dataUrl = await toPng(node, {
      cacheBust: true,
      pixelRatio: 2,
    });

    const pdf = new jsPDF("p", "mm", "a4");

    const width = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imageHeight = (node.clientHeight * width) / node.clientWidth;
    let remainingHeight = imageHeight;
    let position = 0;

    pdf.addImage(dataUrl, "PNG", 0, position, width, imageHeight);
    remainingHeight -= pageHeight;

    while (remainingHeight > 0) {
      position -= pageHeight;
      pdf.addPage();
      pdf.addImage(dataUrl, "PNG", 0, position, width, imageHeight);
      remainingHeight -= pageHeight;
    }

    pdf.save("DIYANSH-AI-Trip.pdf");
  };

  return (
    <button
      onClick={downloadPDF}
      className="rounded-xl bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
    >
      📄 Download PDF
    </button>
  );
}
