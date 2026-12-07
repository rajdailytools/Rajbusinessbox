import { jsPDF } from 'jspdf';
import { formatCurrency } from '../utils/formatters';

export interface DocumentLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface BusinessDocumentPayload {
  type: 'INVOICE' | 'QUOTATION';
  documentNumber: string;
  issueDate: string;
  secondaryDateLabel: string;
  secondaryDate: string;
  currency: string;
  businessName: string;
  businessEmail: string;
  businessPhone: string;
  businessAddress: string;
  businessTaxId: string;
  clientName: string;
  clientEmail: string;
  clientAddress: string;
  items: DocumentLineItem[];
  discountPercent: number;
  taxLabel: string;
  taxPercent: number;
  notes: string;
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  grandTotal: number;
}

// Replace symbols unsupported by Helvetica standard PDF font (like ₹) with clean ISO text
function pdfSafeMoney(amount: number, currency: string): string {
  const formatted = formatCurrency(amount, currency);
  return formatted.replace(/₹/g, 'INR ').replace(/€/g, 'EUR ').replace(/£/g, 'GBP ');
}

export function downloadBusinessDocumentPdf(docData: BusinessDocumentPayload) {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;
  let y = 48;

  // Top royal blue accent bar
  pdf.setFillColor(29, 78, 216);
  pdf.rect(0, 0, pageWidth, 8, 'F');

  // Header left: Business info
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  pdf.setTextColor(23, 32, 51);
  pdf.text(docData.businessName || 'Your Business Name', margin, y);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.5);
  pdf.setTextColor(104, 117, 138);
  let leftY = y + 16;
  if (docData.businessAddress) {
    const addrLines = pdf.splitTextToSize(docData.businessAddress, 250);
    pdf.text(addrLines, margin, leftY);
    leftY += addrLines.length * 13;
  }
  if (docData.businessEmail || docData.businessPhone) {
    pdf.text([docData.businessEmail, docData.businessPhone].filter(Boolean).join('  |  '), margin, leftY);
    leftY += 13;
  }
  if (docData.businessTaxId) {
    pdf.text(`Tax ID / GSTIN: ${docData.businessTaxId}`, margin, leftY);
    leftY += 13;
  }

  // Header right: Document type & metadata
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(22);
  pdf.setTextColor(29, 78, 216);
  pdf.text(docData.type, pageWidth - margin, y, { align: 'right' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.5);
  pdf.setTextColor(23, 32, 51);
  pdf.text(`No: ${docData.documentNumber || '-'}`, pageWidth - margin, y + 18, { align: 'right' });
  pdf.text(`Date: ${docData.issueDate || '-'}`, pageWidth - margin, y + 32, { align: 'right' });
  pdf.text(`${docData.secondaryDateLabel}: ${docData.secondaryDate || '-'}`, pageWidth - margin, y + 46, {
    align: 'right',
  });

  y = Math.max(leftY, y + 62) + 14;

  // Divider
  pdf.setDrawColor(227, 234, 244);
  pdf.setLineWidth(1);
  pdf.line(margin, y, pageWidth - margin, y);
  y += 22;

  // Client Block
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.setTextColor(104, 117, 138);
  pdf.text(docData.type === 'INVOICE' ? 'BILL TO' : 'PREPARED FOR', margin, y);
  y += 15;

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  pdf.setTextColor(23, 32, 51);
  pdf.text(docData.clientName || 'Client Name', margin, y);
  y += 14;

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.5);
  pdf.setTextColor(104, 117, 138);
  if (docData.clientAddress) {
    const clientAddrLines = pdf.splitTextToSize(docData.clientAddress, 280);
    pdf.text(clientAddrLines, margin, y);
    y += clientAddrLines.length * 13;
  }
  if (docData.clientEmail) {
    pdf.text(docData.clientEmail, margin, y);
    y += 13;
  }

  y += 18;

  // Table Header
  pdf.setFillColor(245, 248, 255);
  pdf.rect(margin, y, contentWidth, 26, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9.5);
  pdf.setTextColor(23, 32, 51);
  pdf.text('Description', margin + 10, y + 16);
  pdf.text('Qty', margin + contentWidth * 0.58, y + 16, { align: 'right' });
  pdf.text('Unit Price', margin + contentWidth * 0.78, y + 16, { align: 'right' });
  pdf.text('Amount', pageWidth - margin - 10, y + 16, { align: 'right' });
  y += 34;

  // Line Items
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.5);
  docData.items.forEach((item) => {
    if (y > 720) {
      pdf.addPage();
      y = 50;
    }
    const lineTotal = item.quantity * item.unitPrice;
    const descLines = pdf.splitTextToSize(item.description || 'Item', contentWidth * 0.5);
    pdf.setTextColor(23, 32, 51);
    pdf.text(descLines, margin + 10, y);
    pdf.text(String(item.quantity), margin + contentWidth * 0.58, y, { align: 'right' });
    pdf.text(pdfSafeMoney(item.unitPrice, docData.currency), margin + contentWidth * 0.78, y, {
      align: 'right',
    });
    pdf.text(pdfSafeMoney(lineTotal, docData.currency), pageWidth - margin - 10, y, { align: 'right' });

    const rowHeight = Math.max(22, descLines.length * 13 + 8);
    y += rowHeight;
    pdf.setDrawColor(235, 240, 247);
    pdf.line(margin, y - 6, pageWidth - margin, y - 6);
  });

  y += 14;

  // Totals Box
  const totalsX = pageWidth - margin - 210;
  const drawTotalRow = (label: string, val: string, bold = false, highlight = false) => {
    if (highlight) {
      pdf.setFillColor(29, 78, 216);
      pdf.roundedRect(totalsX - 8, y - 14, 218, 26, 4, 4, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(11);
      pdf.text(label, totalsX, y + 3);
      pdf.text(val, pageWidth - margin - 6, y + 3, { align: 'right' });
      y += 32;
    } else {
      pdf.setTextColor(bold ? 23 : 104, bold ? 32 : 117, bold ? 51 : 138);
      pdf.setFont('helvetica', bold ? 'bold' : 'normal');
      pdf.setFontSize(10);
      pdf.text(label, totalsX, y);
      pdf.setTextColor(23, 32, 51);
      pdf.text(val, pageWidth - margin - 6, y, { align: 'right' });
      y += 18;
    }
  };

  drawTotalRow('Subtotal', pdfSafeMoney(docData.subtotal, docData.currency));
  if (docData.discountPercent > 0) {
    drawTotalRow(
      `Discount (${docData.discountPercent}%)`,
      `-${pdfSafeMoney(docData.discountAmount, docData.currency)}`
    );
  }
  if (docData.taxPercent > 0) {
    drawTotalRow(
      `${docData.taxLabel || 'Tax'} (${docData.taxPercent}%)`,
      pdfSafeMoney(docData.taxAmount, docData.currency)
    );
  }
  y += 6;
  drawTotalRow('Grand Total', pdfSafeMoney(docData.grandTotal, docData.currency), true, true);

  // Notes / Terms
  if (docData.notes.trim()) {
    y += 12;
    if (y > 740) {
      pdf.addPage();
      y = 50;
    }
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.5);
    pdf.setTextColor(23, 32, 51);
    pdf.text(docData.type === 'INVOICE' ? 'Payment Notes & Terms' : 'Quotation Terms & Validity', margin, y);
    y += 14;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    pdf.setTextColor(104, 117, 138);
    const noteLines = pdf.splitTextToSize(docData.notes, contentWidth);
    pdf.text(noteLines, margin, y);
  }

  // Quiet footer
  const pageHeight = pdf.internal.pageSize.getHeight();
  pdf.setFontSize(8);
  pdf.setTextColor(148, 163, 184);
  pdf.text('Generated with RajBusinessBox (rajbusinessbox.online)', margin, pageHeight - 24);

  const safeNum = (docData.documentNumber || 'document').replace(/[^a-zA-Z0-9_-]/g, '_');
  pdf.save(`${docData.type.toLowerCase()}-${safeNum}.pdf`);
}
