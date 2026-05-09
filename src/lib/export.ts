'use client';

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function exportToPDF(elementId: string, filename: string = 'resume.pdf'): Promise<boolean> {
  const element = document.getElementById(elementId);
  if (!element) {
    alert('Resume preview not found. Please try again.');
    return false;
  }

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      width: element.scrollWidth,
      height: element.scrollHeight,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;

    pdf.addImage(imgData, 'PNG', imgX, 0, imgWidth * ratio, imgHeight * ratio);
    pdf.save(filename);
    return true;
  } catch (err) {
    console.error('PDF export failed:', err);
    alert('Export failed. Please try again.');
    return false;
  }
}

export async function exportToImage(elementId: string, filename: string = 'resume.png'): Promise<boolean> {
  const element = document.getElementById(elementId);
  if (!element) return false;

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
    });

    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
    return true;
  } catch (err) {
    console.error('Image export failed:', err);
    return false;
  }
}

export function exportToDOCX(resumeText: string, filename: string = 'resume.docx'): boolean {
  try {
    // Generate a simple HTML-based .doc file (universally openable)
    const htmlContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"><title>Resume</title>
      <style>body{font-family:'Calibri',sans-serif;font-size:11pt;line-height:1.5;color:#1a1a2e;margin:1in;}</style></head>
      <body>${resumeText}</body></html>
    `;
    const blob = new Blob([htmlContent], { type: 'application/msword' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    URL.revokeObjectURL(link.href);
    return true;
  } catch (err) {
    console.error('DOCX export failed:', err);
    return false;
  }
}
