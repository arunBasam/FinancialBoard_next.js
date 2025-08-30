'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface PDFGeneratorProps {
  data: {
    aum: {
      current: number;
      unit: string;
      momChange: number;
      isPositive: boolean;
    };
    sip: {
      current: number;
      unit: string;
      momChange: number;
      isPositive: boolean;
    };
    stats: {
      purchases: { value: number; amount: string };
      redemptions: { value: number; amount: string };
      rejTransactions: { value: number; amount: string };
      sipRejections: { value: number; amount: string };
      newSip: { value: number; amount: string };
    };
  };
}

export default function PDFGenerator({ data }: PDFGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = async () => {
  setIsGenerating(true);

  try {
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // -------- Build hidden container with Header + Stats --------
    const content = document.createElement("div");
    content.style.width = "900px";
    content.style.padding = "30px";
    content.style.backgroundColor = "white";
    content.style.fontFamily = "Arial, sans-serif";
    content.style.position = "absolute";
    content.style.left = "-9999px";
    content.style.top = "0";

    content.innerHTML = `
      <!-- HEADER -->
      <div style="text-align: center; margin-bottom: 30px;">
        <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 15px;">
          <div style="width: 28px; height: 28px; background: linear-gradient(45deg, #3b82f6, #10b981); border-radius: 4px; margin-right: 10px;"></div>
          <h1 style="font-size: 24px; font-weight: bold; color: #1f2937; margin: 0;">Wealth Elite</h1>
        </div>
        <h2 style="font-size: 18px; color: #6b7280; margin: 0;">Financial Dashboard Report</h2>
        <p style="color: #9ca3af; margin: 6px 0 0 0;">${new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}</p>
      </div>

      <!-- AUM + SIP -->
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px;">
        <div style="background: #f9fafb; padding: 20px; border-radius: 10px; border: 1px solid #e5e7eb;">
          <h3 style="font-size: 14px; color: #6b7280; margin: 0 0 8px 0;">Assets Under Management</h3>
          <div style="display: flex; align-items: baseline; margin-bottom: 10px;">
            <span style="font-size: 28px; font-weight: bold; color: #1f2937;">AUM ${data.aum.current}</span>
            <span style="font-size: 14px; color: #6b7280; margin-left: 6px;">${data.aum.unit}</span>
          </div>
          <div style="color: #10b981; font-weight: 600;">
            ▲ +${data.aum.momChange}% MoM
          </div>
        </div>

        <div style="background: #f9fafb; padding: 20px; border-radius: 10px; border: 1px solid #e5e7eb;">
          <h3 style="font-size: 14px; color: #6b7280; margin: 0 0 8px 0;">Systematic Investment Plan</h3>
          <div style="display: flex; align-items: baseline; margin-bottom: 10px;">
            <span style="font-size: 28px; font-weight: bold; color: #1f2937;">SIP ${data.sip.current}</span>
            <span style="font-size: 14px; color: #6b7280; margin-left: 6px;">${data.sip.unit}</span>
          </div>
          <div style="color: #10b981; font-weight: 600;">
            ▲ +${data.sip.momChange}% MoM
          </div>
        </div>
      </div>

      <!-- TRANSACTION STATS -->
      <div style="margin-bottom: 25px;">
        <h3 style="font-size: 16px; font-weight: bold; color: #1f2937; margin-bottom: 15px;">Transaction Statistics</h3>
        <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 15px;">
          <div style="background: #fef2f2; padding: 12px; border-radius: 8px; text-align: center;">
            <div style="font-size: 18px; font-weight: bold; color: #1f2937;">${data.stats.purchases.value}</div>
            <div style="font-size: 12px; font-weight: 600; color: #374151;">Purchases</div>
            <div style="font-size: 11px; color: #6b7280;">${data.stats.purchases.amount}</div>
          </div>
          <div style="background: #eff6ff; padding: 12px; border-radius: 8px; text-align: center;">
            <div style="font-size: 18px; font-weight: bold; color: #1f2937;">${data.stats.redemptions.value}</div>
            <div style="font-size: 12px; font-weight: 600; color: #374151;">Redemptions</div>
            <div style="font-size: 11px; color: #6b7280;">${data.stats.redemptions.amount}</div>
          </div>
          <div style="background: #f9fafb; padding: 12px; border-radius: 8px; text-align: center;">
            <div style="font-size: 18px; font-weight: bold; color: #1f2937;">${data.stats.rejTransactions.value}</div>
            <div style="font-size: 12px; font-weight: 600; color: #374151;">Rej Transactions</div>
            <div style="font-size: 11px; color: #6b7280;">${data.stats.rejTransactions.amount}</div>
          </div>
          <div style="background: #fef2f2; padding: 12px; border-radius: 8px; text-align: center;">
            <div style="font-size: 18px; font-weight: bold; color: #1f2937;">${data.stats.sipRejections.value}</div>
            <div style="font-size: 12px; font-weight: 600; color: #374151;">SIP Rejections</div>
            <div style="font-size: 11px; color: #6b7280;">${data.stats.sipRejections.amount}</div>
          </div>
          <div style="background: #f0fdf4; padding: 12px; border-radius: 8px; text-align: center;">
            <div style="font-size: 18px; font-weight: bold; color: #1f2937;">${data.stats.newSip.value}</div>
            <div style="font-size: 12px; font-weight: 600; color: #374151;">New SIP</div>
            <div style="font-size: 11px; color: #6b7280;">${data.stats.newSip.amount}</div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(content);

    // ---- Capture header + stats ----
    const headerCanvas = await html2canvas(content, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });
    document.body.removeChild(content);

    const headerImgData = headerCanvas.toDataURL("image/png");
    const headerRatio = Math.min(pdfWidth / headerCanvas.width, pdfHeight / headerCanvas.height);
    let yPosition = 10;

    pdf.addImage(
      headerImgData,
      "PNG",
      10,
      yPosition,
      headerCanvas.width * headerRatio - 20,
      headerCanvas.height * headerRatio
    );

    // ---- Now charts ----
    yPosition += headerCanvas.height * headerRatio + 10;

    const chartSelectors = [
      "#clients-chart",
      '[data-chart="sip-business"]',
      '[data-chart="monthly-mis"]',
    ];

    const chartWidth = (pdfWidth - 30) / 3;
    const chartHeight = 70;
    let xPosition = 10;

    for (const selector of chartSelectors) {
      const chartElement = document.querySelector(selector) as HTMLElement;
      if (chartElement) {
        const canvas = await html2canvas(chartElement, {
          scale: 3,
          useCORS: true,
          backgroundColor: "#ffffff",
        });
        const imgData = canvas.toDataURL("image/png");
        pdf.addImage(imgData, "PNG", xPosition, yPosition, chartWidth, chartHeight);
        xPosition += chartWidth + 10;
      }
    }

    // ---- Footer ----
    pdf.setFontSize(10);
    pdf.setTextColor(107, 114, 128);
    pdf.text(
      "This report was generated automatically from the Wealth Elite Financial Dashboard",
      pdfWidth / 2,
      pdfHeight - 20,
      { align: "center" }
    );
    pdf.text(
      `© ${new Date().getFullYear()} Wealth Elite. All rights reserved.`,
      pdfWidth / 2,
      pdfHeight - 10,
      { align: "center" }
    );

    // Save file
    const fileName = `wealth-elite-dashboard-${new Date().toISOString().split("T")[0]}.pdf`;
    pdf.save(fileName);

  } catch (error) {
    console.error("Error generating PDF:", error);
    alert("Error generating PDF. Please try again.");
  } finally {
    setIsGenerating(false);
  }
};

  return (
    <Button
      onClick={generatePDF}
      disabled={isGenerating}
      className="bg-red-600 hover:bg-red-700 text-white"
    >
      {isGenerating ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          Generating...
        </>
      ) : (
        <>
          <Download className="h-4 w-4 mr-2" />
          Download PDF Report
        </>
      )}
    </Button>
  );
}
