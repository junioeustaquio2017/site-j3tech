import React, { useState, useRef } from "react";
import { Mail, Phone, MapPin, Instagram, Download, Share2, Check, FileDown } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import jsPDF from "jspdf";
import logoTechflow from "@/assets/logo-techflow.png";
const CartaoDigital = () => {
  const [copied, setCopied] = useState(false);
  const [generatingPdf, setGeneratingPdf] = useState(false);
  const qrRef = useRef<SVGSVGElement>(null);
  
  const contactInfo = {
    name: "J3 TechFlow",
    title: "Transformação Digital, Automação & IA",
    email: "contato@j3techflow.com",
    phone: "+55 (31) 98827-2864",
    whatsapp: "5531988272864",
    location: "Belo Horizonte, MG",
    website: "https://j3techflow.com",
    instagram: "https://instagram.com/j3techflow",
  };

  const currentUrl = window.location.href;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${contactInfo.name} - Cartão Digital`,
          text: `Entre em contato com ${contactInfo.name}`,
          url: currentUrl,
        });
      } catch (err) {
        // Fallback to copy link if share fails (permission denied, user cancelled, etc.)
        handleCopyLink();
      }
    } else {
      handleCopyLink();
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    toast.success("Link copiado para a área de transferência!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadVCard = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${contactInfo.name}
ORG:${contactInfo.name}
TITLE:${contactInfo.title}
TEL;TYPE=CELL:${contactInfo.phone}
EMAIL:${contactInfo.email}
URL:${contactInfo.website}
ADR;TYPE=WORK:;;${contactInfo.location};;;Brasil
END:VCARD`;

    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "j3techflow.vcf";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Contato baixado com sucesso!");
  };

  const handleDownloadPDF = async () => {
    setGeneratingPdf(true);
    try {
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: [89, 51], // Tamanho padrão cartão de visitas
      });

      // Background
      pdf.setFillColor(15, 23, 42); // slate-900
      pdf.rect(0, 0, 89, 51, "F");

      // Header gradient bar
      pdf.setFillColor(8, 145, 178); // cyan-600
      pdf.rect(0, 0, 89, 15, "F");

      const svgToPngDataUrl = async (svg: string, size = 64): Promise<string | null> => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          if (!ctx) return null;

          const img = new Image();
          await new Promise<void>((resolve) => {
            img.onload = () => resolve();
            img.onerror = () => resolve();
            img.src =
              "data:image/svg+xml;base64," +
              btoa(unescape(encodeURIComponent(svg)));
          });

          ctx.clearRect(0, 0, size, size);
          ctx.drawImage(img, 0, 0, size, size);
          return canvas.toDataURL("image/png");
        } catch {
          return null;
        }
      };

      const whatsappIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24">
  <circle cx="12" cy="12" r="12" fill="#22c55e"/>
  <path d="M8.5 6.8c.3-.7.6-.7 1-.7h.8c.3 0 .7 0 .9.6.3.8 1 2.5 1.1 2.7.1.2.1.5 0 .7-.1.2-.2.4-.4.6l-.4.4c-.2.2-.3.4-.1.7.2.4.8 1.3 1.7 2.1.9.9 1.8 1.5 2.2 1.7.3.2.5.1.7-.1l.6-.6c.2-.2.5-.3.8-.2.3.1 2 .9 2.3 1 .3.1.5.2.6.3.1.1.1.8-.2 1.6-.3.8-1.5 1.5-2.1 1.5-.6 0-1.4.1-3.1-.6-2.1-.9-3.6-2.6-4.6-4.3-1-1.7-1.5-3.3-1.5-4.5 0-1.1.5-2 0.9-2.7z" fill="#ffffff"/>
</svg>`;

      const instagramIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24">
  <circle cx="12" cy="12" r="12" fill="#ec4899"/>
  <rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#ffffff" stroke-width="2"/>
  <circle cx="12" cy="12" r="3" fill="none" stroke="#ffffff" stroke-width="2"/>
  <circle cx="15.5" cy="8.5" r="1" fill="#ffffff"/>
</svg>`;

      const [whatsappIconPng, instagramIconPng] = await Promise.all([
        svgToPngDataUrl(whatsappIconSvg),
        svgToPngDataUrl(instagramIconSvg),
      ]);

      // Load and add logo image
      const logoImg = new Image();
      logoImg.crossOrigin = "anonymous";
      
      await new Promise<void>((resolve) => {
        logoImg.onload = () => {
          const logoCanvas = document.createElement("canvas");
          const logoCtx = logoCanvas.getContext("2d");
          logoCanvas.width = 100;
          logoCanvas.height = 100;
          
          // Dark background matching card theme
          if (logoCtx) {
            logoCtx.fillStyle = "#1e293b"; // slate-800
            logoCtx.fillRect(0, 0, 100, 100);
            logoCtx.drawImage(logoImg, 5, 5, 90, 90);
          }
          
          const logoData = logoCanvas.toDataURL("image/png");
          pdf.addImage(logoData, "PNG", 5, 12, 14, 14);
          resolve();
        };
        logoImg.onerror = () => {
          // Fallback to text if logo fails
          pdf.setFillColor(6, 182, 212);
          pdf.circle(12, 18, 7, "F");
          pdf.setTextColor(255, 255, 255);
          pdf.setFontSize(10);
          pdf.setFont("helvetica", "bold");
          pdf.text("J3", 12, 20, { align: "center" });
          resolve();
        };
        logoImg.src = logoTechflow;
      });

      // Company name
      pdf.setFontSize(14);
      pdf.setTextColor(255, 255, 255);
      pdf.setFont("helvetica", "bold");
      pdf.text(contactInfo.name, 24, 20);

      // Tagline
      pdf.setFontSize(6);
      pdf.setTextColor(34, 211, 238); // cyan-400
      pdf.setFont("helvetica", "normal");
      pdf.text(contactInfo.title, 24, 25);

      // Contact info
      pdf.setFontSize(7);
      pdf.setTextColor(203, 213, 225); // slate-300

      pdf.text(`Email: ${contactInfo.email}`, 5, 34);

      const whatsappText = contactInfo.phone;
      if (whatsappIconPng) {
        pdf.addImage(whatsappIconPng, "PNG", 5, 35.8, 3.5, 3.5);
      }
      pdf.text(whatsappText, 10, 39);
      const whatsappMessage = encodeURIComponent("Gostaria de mais informações sobre a J3TechFlow.");
      pdf.link(5, 35.8, pdf.getTextWidth(whatsappText) + 5, 4, {
        url: `https://wa.me/${contactInfo.whatsapp}?text=${whatsappMessage}`,
      });

      pdf.text(contactInfo.location, 5, 44);

      const instagramText = `@j3techflow`;
      if (instagramIconPng) {
        pdf.addImage(instagramIconPng, "PNG", 5, 45.8, 3.5, 3.5);
      }
      pdf.text(instagramText, 10, 49);
      pdf.link(5, 45.8, pdf.getTextWidth(instagramText) + 5, 4, {
        url: contactInfo.instagram,
      });

      // QR Code - convert SVG to image
      if (qrRef.current) {
        const svgData = new XMLSerializer().serializeToString(qrRef.current);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();
        
        await new Promise<void>((resolve) => {
          img.onload = () => {
            canvas.width = 150;
            canvas.height = 150;
            ctx?.drawImage(img, 0, 0);
            const imgData = canvas.toDataURL("image/png");
            pdf.addImage(imgData, "PNG", 65, 28, 20, 20);
            resolve();
          };
          img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
        });
      }

      pdf.save("cartao-j3techflow.pdf");
      toast.success("PDF gerado com sucesso!");
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      toast.error("Erro ao gerar PDF");
    } finally {
      setGeneratingPdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Card Container */}
        <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-cyan-500/20 overflow-hidden">
          
          {/* Header with gradient */}
          <div className="relative h-32 bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-500">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
              <div className="w-24 h-24 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center shadow-xl border-4 border-cyan-500/30 overflow-hidden p-2">
                <img src={logoTechflow} alt="J3 TechFlow Logo" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="pt-16 pb-8 px-6">
            {/* Name and Title */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-white mb-1">{contactInfo.name}</h1>
              <p className="text-cyan-400 font-medium">{contactInfo.title}</p>
            </div>

            {/* Contact Links */}
            <div className="space-y-3 mb-8">
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 transition-colors group"
              >
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <Mail className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">E-mail</p>
                  <p className="text-white">{contactInfo.email}</p>
                </div>
              </a>

              <a
                href={`https://wa.me/${contactInfo.whatsapp}?text=Olá,%20gostaria%20de%20mais%20informações`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 transition-colors group"
              >
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                  <Phone className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">WhatsApp</p>
                  <p className="text-white">{contactInfo.phone}</p>
                </div>
              </a>

              <a
                href={contactInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 transition-colors group"
              >
                <div className="w-10 h-10 bg-pink-500/20 rounded-lg flex items-center justify-center group-hover:bg-pink-500/30 transition-colors">
                  <Instagram className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Instagram</p>
                  <p className="text-white">@j3techflow</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/50">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Localização</p>
                  <p className="text-white">{contactInfo.location}</p>
                </div>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="bg-white rounded-2xl p-4 mb-6 mx-auto w-fit">
              <QRCodeSVG
                ref={qrRef}
                value={contactInfo.website}
                size={150}
                level="H"
                includeMargin={false}
                fgColor="#0f172a"
              />
            </div>
            <p className="text-center text-slate-400 text-sm mb-6">
              Escaneie para acessar o site
            </p>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 mb-3">
              <Button
                onClick={handleDownloadVCard}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl h-12"
              >
                <Download className="w-4 h-4 mr-2" />
                Salvar Contato
              </Button>
              <Button
                onClick={handleShare}
                variant="outline"
                className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 rounded-xl h-12"
              >
                {copied ? <Check className="w-4 h-4 mr-2" /> : <Share2 className="w-4 h-4 mr-2" />}
                {copied ? "Copiado!" : "Compartilhar"}
              </Button>
            </div>
            
            {/* PDF Download Button */}
            <Button
              onClick={handleDownloadPDF}
              disabled={generatingPdf}
              variant="outline"
              className="w-full border-slate-600 text-slate-300 hover:bg-slate-700/50 rounded-xl h-12"
            >
              <FileDown className="w-4 h-4 mr-2" />
              {generatingPdf ? "Gerando PDF..." : "Baixar PDF para Impressão"}
            </Button>

          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-slate-500 text-xs mt-6">
          © 2024 J3 TechFlow • Transformação Digital
        </p>
      </div>
    </div>
  );
};

export default CartaoDigital;
