"use client";

import React, { useState, useRef } from "react";
import { toPng, toSvg } from "html-to-image";
import { 
  Barcode, 
  Settings, 
  Sparkles, 
  Printer, 
  Download, 
  Image as ImageIcon, 
  Layers, 
  Palette, 
  RotateCcw, 
  Info,
  CheckCircle,
  AlertTriangle,
  Grid,
  X
} from "lucide-react";
import PriceTagPreview from "@/components/PriceTagPreview";

// Barcode presets (Thai labels)
const BARCODE_FORMATS = [
  { value: "CODE128", label: "CODE128 (ตัวเลขและตัวอักษรทั่วไป)" },
  { value: "EAN13", label: "EAN-13 (ตัวเลข 13 หลัก, ค้าปลีกทั่วไป)" },
  { value: "EAN8", label: "EAN-8 (ตัวเลข 8 หลัก, ค้าปลีกขนาดเล็ก)" },
  { value: "UPC", label: "UPC-A (ตัวเลข 12 หลัก, ค้าปลีกสหรัฐฯ)" },
  { value: "CODE39", label: "CODE39 (ตัวพิมพ์ใหญ่และตัวเลข)" },
  { value: "ITF", label: "ITF-14 (ตัวเลขจำนวนคู่หลัก, บรรจุภัณฑ์)" },
  { value: "MSI", label: "MSI Plessey (ตัวเลขเท่านั้น)" },
  { value: "pharmacode", label: "Pharmacode (ตัวเลข 3-131070)" }
];

// Preset color themes (Thai labels)
const PRESET_THEMES = [
  { name: "กระดาษขาวคลาสสิก", bg: "#ffffff", fg: "#000000" },
  { name: "น้ำเงินเข้มหรูหรา", bg: "#0f172a", fg: "#ffffff" },
  { name: "เหลืองดำทรงพลัง", bg: "#fef08a", fg: "#1e293b" },
  { name: "เขียวชอุ่มธรรมชาติ", bg: "#dcfce7", fg: "#14532d" },
  { name: "ชมพูแดงลดราคา", bg: "#ffe4e6", fg: "#9f1239" },
  { name: "ฟ้านอร์ดิกสะอาด", bg: "#f0f9ff", fg: "#0369a1" }
];

export default function Home() {
  // Product state (localized defaults)
  const [productName, setProductName] = useState("คีย์บอร์ดกลไกไร้สายระดับพรีเมียม");
  const [productCode, setProductCode] = useState("PROMO-KBD-99"); // Default CODE128 format alphanumeric string
  const [price, setPrice] = useState("฿2,490.00");
  const [promoText, setPromoText] = useState("ลด 10%");
  
  // Customization state
  const [format, setFormat] = useState("CODE128");
  const [width, setWidth] = useState(2);
  const [height, setHeight] = useState(70);
  const [displayValue, setDisplayValue] = useState(true);
  const [lineColor, setLineColor] = useState("#000000");
  const [background, setBackground] = useState("#ffffff");
  const [layout, setLayout] = useState<"tag" | "minimal" | "custom">("tag");
  const [tagCardWidth, setTagCardWidth] = useState(360);
  const [tagCardHeight, setTagCardHeight] = useState(460);

  // Print Mode state
  const [isPrintMode, setIsPrintMode] = useState(false);
  const [printColumns, setPrintColumns] = useState(3);
  const [printCopies, setPrintCopies] = useState(12);

  // Errors and references
  const [barcodeError, setBarcodeError] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Apply theme preset
  const applyTheme = (theme: typeof PRESET_THEMES[0]) => {
    setBackground(theme.bg);
    setLineColor(theme.fg);
  };

  // Reset defaults
  const handleReset = () => {
    setProductName("คีย์บอร์ดกลไกไร้สายระดับพรีเมียม");
    setProductCode("PROMO-KBD-99");
    setPrice("฿2,490.00");
    setPromoText("ลด 10%");
    setFormat("CODE128");
    setWidth(2);
    setHeight(70);
    setDisplayValue(true);
    setLineColor("#000000");
    setBackground("#ffffff");
    setLayout("tag");
    setTagCardWidth(360);
    setTagCardHeight(460);
    setPrintColumns(3);
    setPrintCopies(12);
  };

  // Export PNG
  const handleExportPng = async () => {
    if (previewRef.current === null) return;
    try {
      const dataUrl = await toPng(previewRef.current, {
        cacheBust: true,
        style: {
          transform: "scale(1)",
          boxShadow: "none",
          borderRadius: "0",
        },
      });
      const link = document.createElement("a");
      link.download = `${productName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-tag.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Export PNG failed:", err);
    }
  };

  // Export SVG
  const handleExportSvg = async () => {
    if (previewRef.current === null) return;
    try {
      const dataUrl = await toSvg(previewRef.current, {
        cacheBust: true,
        style: {
          transform: "scale(1)",
          boxShadow: "none",
          borderRadius: "0",
        },
      });
      const link = document.createElement("a");
      link.download = `${productName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-tag.svg`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Export SVG failed:", err);
    }
  };

  // Quick autofill template based on format selection to ease typing
  const handleFormatChange = (newFormat: string) => {
    setFormat(newFormat);
    setBarcodeError(null);
    if (newFormat === "EAN13") {
      setProductCode("8851234567890");
    } else if (newFormat === "EAN8") {
      setProductCode("87654321");
    } else if (newFormat === "UPC") {
      setProductCode("012345678905");
    } else if (newFormat === "ITF") {
      setProductCode("12345678901234");
    } else if (newFormat === "pharmacode") {
      setProductCode("12345");
    } else if (newFormat === "CODE128") {
      setProductCode("PROMO-KBD-99");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased">
      {/* ==================== NORMAL WORKSPACE UI ==================== */}
      <div className={`flex flex-col min-h-screen ${isPrintMode ? "no-print hidden" : ""}`}>
        {/* Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/80 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-100">
              <Barcode className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold leading-tight tracking-tight text-slate-900">
                Barcode & Price Tag Studio
              </h1>
              <p className="text-[11px] font-medium text-slate-500">
                ออกแบบและสร้างบาร์โค้ดพร้อมป้ายราคาสินค้าสำหรับร้านค้าแบบเรียลไทม์
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              รีเซ็ตค่าเริ่มต้น
            </button>
          </div>
        </header>

        {/* Main App Grid */}
        <main className="flex flex-1 flex-col lg:flex-row gap-6 p-6 max-w-[1600px] w-full mx-auto">
          {/* Left Panel: Controls */}
          <section className="flex flex-col gap-6 w-full lg:w-[480px] shrink-0">
            
            {/* Group 1: Product Information */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
                <Sparkles className="h-4 w-4 text-indigo-500" />
                <h2 className="font-display text-sm font-bold text-slate-900">1. ข้อมูลสินค้าและราคา</h2>
              </div>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    ชื่อสินค้า
                  </label>
                  <input
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="กรอกชื่อสินค้าสินค้าที่นี่..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 outline-hidden transition-all focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      ราคาขาย (บาท)
                    </label>
                    <input
                      type="text"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="เช่น ฿990.00"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 outline-hidden transition-all focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1">
                      ข้อความโปรโมชั่น
                      <span className="text-[9px] lowercase font-normal text-slate-400">(มุมป้าย)</span>
                    </label>
                    <input
                      type="text"
                      value={promoText}
                      onChange={(e) => setPromoText(e.target.value)}
                      placeholder="เช่น SALE, ใหม่, ลดราคา"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 outline-hidden transition-all focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Group 2: Barcode Format & Config */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
                <Settings className="h-4 w-4 text-indigo-500" />
                <h2 className="font-display text-sm font-bold text-slate-900">2. ตั้งค่าระบบบาร์โค้ด</h2>
              </div>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    ประเภทของบาร์โค้ด
                  </label>
                  <select
                    value={format}
                    onChange={(e) => handleFormatChange(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm text-slate-900 outline-hidden transition-all focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                  >
                    {BARCODE_FORMATS.map((f) => (
                      <option key={f.value} value={f.value}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      รหัสสินค้า / SKU
                    </label>
                    <span className="text-[10px] font-semibold text-slate-400">
                      ฟอร์แมต: <span className="text-indigo-600 font-mono">{format}</span>
                    </span>
                  </div>
                  <input
                    type="text"
                    value={productCode}
                    onChange={(e) => {
                      setProductCode(e.target.value);
                      setBarcodeError(null);
                    }}
                    placeholder="กรอกรหัสสินค้าให้ตรงตามรูปแบบประเภทบาร์โค้ด..."
                    className={`w-full font-mono rounded-xl border px-3.5 py-2 text-sm outline-hidden transition-all ${
                      barcodeError 
                        ? "border-rose-400 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 text-rose-900" 
                        : "border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100 text-slate-900"
                    }`}
                  />
                  {/* Interactive Pre-Validation Indicator */}
                  {barcodeError ? (
                    <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-rose-600">
                      <AlertTriangle className="h-3 w-3 shrink-0" />
                      {barcodeError}
                    </p>
                  ) : (
                    <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                      <CheckCircle className="h-3 w-3 shrink-0" />
                      รูปแบบรหัสสินค้าถูกต้องตามประเภทบาร์โค้ด
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 mt-1">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      ความกว้างเส้นบาร์โค้ด ({width}px)
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="4"
                      step="1"
                      value={width}
                      onChange={(e) => setWidth(parseInt(e.target.value, 10))}
                      className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      ความสูงบาร์โค้ด ({height}px)
                    </label>
                    <input
                      type="range"
                      min="40"
                      max="150"
                      step="5"
                      value={height}
                      onChange={(e) => setHeight(parseInt(e.target.value, 10))}
                      className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs font-semibold text-slate-600">แสดงรหัสสินค้าตัวหนังสือใต้บาร์โค้ด</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={displayValue}
                      onChange={(e) => setDisplayValue(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Group 3: Style & Appearance */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
                <Palette className="h-4 w-4 text-indigo-500" />
                <h2 className="font-display text-sm font-bold text-slate-900">3. ปรับแต่งโทนสีและแบรนดิ้ง</h2>
              </div>
              <div className="flex flex-col gap-4">
                {/* Preset Themes */}
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                    เลือกธีมสีสำเร็จรูป
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {PRESET_THEMES.map((theme) => (
                      <button
                        key={theme.name}
                        onClick={() => applyTheme(theme)}
                        className="flex flex-col items-center justify-center rounded-xl border border-slate-200 p-2 text-center transition-all hover:scale-102 hover:border-slate-400 active:scale-98"
                      >
                        <div className="flex h-5 w-10 overflow-hidden rounded-sm border border-slate-300 mb-1">
                          <div className="w-1/2" style={{ backgroundColor: theme.bg }} />
                          <div className="w-1/2" style={{ backgroundColor: theme.fg }} />
                        </div>
                        <span className="text-[9px] font-bold text-slate-700">{theme.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Color Pickers */}
                <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      สีเส้นบาร์โค้ด
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-slate-300">
                        <input
                          type="color"
                          value={lineColor}
                          onChange={(e) => setLineColor(e.target.value)}
                          className="absolute -inset-1 cursor-pointer"
                        />
                      </div>
                      <span className="font-mono text-xs text-slate-600">{lineColor.toUpperCase()}</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      สีพื้นหลังป้ายราคา
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-slate-300">
                        <input
                          type="color"
                          value={background}
                          onChange={(e) => setBackground(e.target.value)}
                          className="absolute -inset-1 cursor-pointer"
                        />
                      </div>
                      <span className="font-mono text-xs text-slate-600">{background.toUpperCase()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Group 4: Layout & Grid */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
                <Layers className="h-4 w-4 text-indigo-500" />
                <h2 className="font-display text-sm font-bold text-slate-900">4. รูปแบบเลย์เอาต์และขนาดพิมพ์</h2>
              </div>
              <div className="flex flex-col gap-4">
                {/* Layout Selector */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                    เลือกรูปแบบขนาดของป้ายราคา
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setLayout("tag")}
                      type="button"
                      className={`flex flex-col items-center justify-between gap-1 rounded-xl border p-2 text-center transition-all ${
                        layout === "tag"
                          ? "border-indigo-600 bg-indigo-50/50 text-indigo-700 shadow-sm font-bold"
                          : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      <Layers className="h-4.5 w-4.5 shrink-0" />
                      <span className="text-[11px] font-bold">ป้ายตั้งโต๊ะ</span>
                      <span className="text-[8px] opacity-75 leading-tight">ป้ายราคาใหญ่</span>
                    </button>
                    <button
                      onClick={() => setLayout("minimal")}
                      type="button"
                      className={`flex flex-col items-center justify-between gap-1 rounded-xl border p-2 text-center transition-all ${
                        layout === "minimal"
                          ? "border-indigo-600 bg-indigo-50/50 text-indigo-700 shadow-sm font-bold"
                          : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      <Barcode className="h-4.5 w-4.5 shrink-0" />
                      <span className="text-[11px] font-bold">สติกเกอร์ย่อ</span>
                      <span className="text-[8px] opacity-75 leading-tight">เน้นบาร์โค้ด</span>
                    </button>
                    <button
                      onClick={() => setLayout("custom")}
                      type="button"
                      className={`flex flex-col items-center justify-between gap-1 rounded-xl border p-2 text-center transition-all ${
                        layout === "custom"
                          ? "border-indigo-600 bg-indigo-50/50 text-indigo-700 shadow-sm font-bold"
                          : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      <Settings className="h-4.5 w-4.5 shrink-0" />
                      <span className="text-[11px] font-bold">กำหนดเอง</span>
                      <span className="text-[8px] opacity-75 leading-tight">ปรับความกว้าง/สูง</span>
                    </button>
                  </div>
                </div>

                {/* Custom Sizing Sliders */}
                {layout === "custom" && (
                  <div className="flex flex-col gap-3 border-t border-slate-100 pt-3 transition-all">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                          ความกว้างป้าย ({tagCardWidth}px)
                        </label>
                        <input
                          type="range"
                          min="200"
                          max="500"
                          step="10"
                          value={tagCardWidth}
                          onChange={(e) => setTagCardWidth(parseInt(e.target.value, 10))}
                          className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                          ความสูงป้าย ({tagCardHeight}px)
                        </label>
                        <input
                          type="range"
                          min="150"
                          max="700"
                          step="10"
                          value={tagCardHeight}
                          onChange={(e) => setTagCardHeight(parseInt(e.target.value, 10))}
                          className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-hidden"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Print Sheet Config */}
                <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      จำนวนคอลัมน์ (A4)
                    </label>
                    <select
                      value={printColumns}
                      onChange={(e) => setPrintColumns(parseInt(e.target.value, 10))}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm text-slate-900 outline-hidden focus:border-indigo-500 focus:bg-white"
                    >
                      <option value="2">2 คอลัมน์</option>
                      <option value="3">3 คอลัมน์</option>
                      <option value="4">4 คอลัมน์</option>
                      <option value="5">5 คอลัมน์</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      จำนวนสติกเกอร์ที่พิมพ์
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={printCopies}
                      onChange={(e) => setPrintCopies(Math.max(1, parseInt(e.target.value, 10) || 1))}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-1.5 text-sm text-slate-900 outline-hidden focus:border-indigo-500 focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

          </section>

          {/* Right Panel: Live Preview & Action Center */}
          <section className="flex flex-1 flex-col gap-6 items-center justify-start rounded-3xl border border-slate-200 bg-slate-100/40 p-8 min-h-[500px]">
            
            {/* Title / Action Banner */}
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200/50 pb-6">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">ตัวอย่างป้ายราคาจำลอง</h3>
                <p className="text-xs text-slate-500">ตรวจสอบความสวยงามและกดบันทึกหรือเตรียมสั่งพิมพ์</p>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  onClick={handleExportPng}
                  disabled={!!barcodeError}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm transition-all hover:bg-slate-50 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ImageIcon className="h-3.5 w-3.5 text-slate-500" />
                  ส่งออกภาพ PNG
                </button>
                <button
                  onClick={handleExportSvg}
                  disabled={!!barcodeError}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm transition-all hover:bg-slate-50 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Download className="h-3.5 w-3.5 text-slate-500" />
                  ส่งออกไฟล์ SVG
                </button>
                <button
                  onClick={() => setIsPrintMode(true)}
                  disabled={!!barcodeError}
                  className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-indigo-100 transition-all hover:bg-indigo-700 hover:shadow-indigo-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Printer className="h-3.5 w-3.5" />
                  เตรียมพิมพ์ (ตาราง A4)
                </button>
              </div>
            </div>

            {/* Main Interactive Zoomable Preview Area */}
            <div className="flex flex-1 items-center justify-center p-8 w-full">
              <div className="relative transition-all duration-300 hover:scale-102">
                {/* Glow Background Effect */}
                <div className="absolute -inset-2 rounded-2xl bg-slate-200/50 opacity-0 transition-opacity duration-300 hover:opacity-100 blur-md" />
                <PriceTagPreview
                  ref={previewRef}
                  productName={productName}
                  productCode={productCode}
                  price={price}
                  promoText={promoText}
                  format={format}
                  width={width}
                  height={height}
                  displayValue={displayValue}
                  lineColor={lineColor}
                  background={background}
                  layout={layout}
                  customWidth={tagCardWidth}
                  customHeight={tagCardHeight}
                  error={barcodeError}
                  onError={setBarcodeError}
                />
              </div>
            </div>

            {/* Quick Tips */}
            <div className="w-full flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <Info className="h-4 w-4 shrink-0 text-indigo-500 mt-0.5" />
              <div className="text-xs text-slate-600 leading-normal">
                <span className="font-bold text-slate-800">คำแนะนำ: </span> 
                ดีไซน์นี้สอดคล้องตามมาตรฐาน WCAG ในการวัดค่าความสว่าง (Luminance) หากคุณเปลี่ยนสีพื้นหลังป้ายเป็นสีโทนทึบแสง 
                ระบบจะทำการเปลี่ยนสีตัวหนังสือบนป้ายราคาเป็นสีขาวให้อัตโนมัติเพื่อให้สแกนและอ่านได้อย่างชัดเจน
              </div>
            </div>

          </section>
        </main>
        {/* Footer Credit */}
        <footer className="border-t border-slate-200/60 bg-white py-3.5 text-center text-xs font-medium text-slate-400 no-print mt-auto">
          <p>จัดทำโดย ลำดับที่ 58 เมขลา สุ่มนาค</p>
        </footer>
      </div>

      {/* ==================== BULK A4 PRINT PREVIEW MODE ==================== */}
      {isPrintMode && (
        <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col antialiased">
          
          {/* Top Control Bar for Printing (Will not print!) */}
          <div className="no-print bg-slate-950 border-b border-slate-800 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 sticky top-0 z-50">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Grid className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-white">ตัวอย่างการจัดวางบนกระดาษพิมพ์ A4</h3>
                <p className="text-[10px] text-slate-400">
                  ปรับจำนวนแถว คอลัมน์ และจำนวนป้ายราคา จากนั้นกดสั่งพิมพ์ออกทางเครื่องพิมพ์ทั่วไปหรือเครื่องสติกเกอร์
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Columns Selector */}
              <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-500">รูปแบบตาราง</span>
                <select
                  value={printColumns}
                  onChange={(e) => setPrintColumns(parseInt(e.target.value, 10))}
                  className="bg-transparent text-xs font-bold text-white border-none focus:outline-hidden"
                >
                  <option value="2">ตาราง 2 คอลัมน์</option>
                  <option value="3">ตาราง 3 คอลัมน์</option>
                  <option value="4">ตาราง 4 คอลัมน์</option>
                  <option value="5">ตาราง 5 คอลัมน์</option>
                </select>
              </div>

              {/* Total Copies Input */}
              <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-500">จำนวนพิมพ์ทั้งหมด</span>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={printCopies}
                  onChange={(e) => setPrintCopies(Math.max(1, parseInt(e.target.value, 10) || 1))}
                  className="bg-transparent text-xs font-bold text-white border-none w-10 text-center focus:outline-hidden"
                />
              </div>

              {/* Print Action */}
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-emerald-900/10 transition-colors"
              >
                <Printer className="h-3.5 w-3.5" />
                สั่งพิมพ์ป้ายราคาตอนนี้
              </button>

              {/* Exit Mode */}
              <button
                onClick={() => setIsPrintMode(false)}
                className="flex items-center gap-1.5 rounded-xl border border-slate-800 hover:bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-300 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
                กลับหน้าหลัก
              </button>
            </div>
          </div>

          {/* Printable Area (Styled to resemble A4 sheet on screen, raw layout on paper) */}
          <div className="flex-1 overflow-auto p-8 flex justify-center bg-slate-900/40">
            <div 
              style={{
                gridTemplateColumns: `repeat(${printColumns}, minmax(0, 1fr))`,
                gap: "4mm"
              }}
              className="print-area grid w-[210mm] min-h-[297mm] p-[10mm] bg-white rounded-lg shadow-2xl text-slate-900 transition-all duration-300"
            >
              {Array.from({ length: printCopies }).map((_, index) => (
                <div key={index} className="flex justify-center items-center">
                  {/* Scaled down preview inside print grid on screen, exact dimensions on paper */}
                  <div className="scale-90 hover:scale-95 origin-center transition-transform duration-200">
                    <PriceTagPreview
                      productName={productName}
                      productCode={productCode}
                      price={price}
                      promoText={promoText}
                      format={format}
                      width={width}
                      height={height}
                      displayValue={displayValue}
                      lineColor={lineColor}
                      background={background}
                      layout={layout}
                      customWidth={tagCardWidth}
                      customHeight={tagCardHeight}
                      error={null}
                      onError={() => {}}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
