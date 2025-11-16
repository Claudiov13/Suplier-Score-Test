
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export const generatePdfFromElement = async (elementId: string, fileName: string): Promise<void> => {
  const input = document.getElementById(elementId);
  if (!input) {
    console.error(`Element with id ${elementId} not found.`);
    return;
  }

  try {
    const canvas = await html2canvas(input, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
    });
    
    const imgData = canvas.toDataURL('image/png');
    
    // A4 dimensions in mm: 210 x 297
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });
    
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    
    const ratio = imgWidth / imgHeight;
    const canvasPdfWidth = pdfWidth - 20; // with margin
    const canvasPdfHeight = canvasPdfWidth / ratio;
    
    let position = 0;
    let heightLeft = canvasPdfHeight;
    
    pdf.addImage(imgData, 'PNG', 10, 10, canvasPdfWidth, canvasPdfHeight);
    heightLeft -= (pdfHeight - 20);

    while (heightLeft > 0) {
      position = heightLeft - canvasPdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 10, position - 10, canvasPdfWidth, canvasPdfHeight);
      heightLeft -= (pdfHeight - 20);
    }
    
    pdf.save(`${fileName}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
  }
};
