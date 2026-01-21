declare module 'html2pdf.js' {
  interface Html2PdfOptions {
    margin?: number | [number, number, number, number];
    filename?: string;
    image?: { type: string; quality: number };
    html2canvas?: Record<string, unknown>;
    jsPDF?: Record<string, unknown>;
  }

  interface Html2PdfResult {
    save: () => void;
    output: () => Promise<string>;
  }

  const html2pdf: (options?: Html2PdfOptions) => Html2PdfResult;
  export default html2pdf;
} 