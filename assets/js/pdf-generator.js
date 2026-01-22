function printBiosketch() {
  window.print();
}

function generatePDF() {
  // Get name from the DOM (from the new identifying-info structure)
  const nameElement = document.querySelector(".info-line");
  let name = "Biosketch";
  
  if (nameElement) {
    // Extract name from "Name: [name]" format
    const nameText = nameElement.textContent || "";
    const match = nameText.match(/Name:\s*(.+)/);
    if (match && match[1]) {
      name = match[1].trim();
    }
  }
  
  // Format filename: replace spaces with underscores and append _biosketch.pdf
  const filename = `${name.replace(/\s+/g, "_")}_Biosketch.pdf`;

  // Get the main content wrapper
  const element = document.querySelector(".main-wrapper");
  
  if (!element) {
    console.error("Error: Could not find main content wrapper");
    return;
  }

  // Configure pdf options
  const opt = {
    margin: [10, 10, 10, 10],
    filename: filename,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
      windowWidth: 816, // 8.5in at 96dpi
    },
    jsPDF: {
      unit: "mm",
      format: "letter",
      orientation: "portrait",
    },
  };

  // Generate PDF
  html2pdf()
    .set(opt)
    .from(element)
    .save()
    .catch((err) => console.error("Error generating PDF:", err));
}
