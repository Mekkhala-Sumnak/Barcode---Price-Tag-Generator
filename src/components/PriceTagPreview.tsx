"use client";

import React, { forwardRef } from "react";
import BarcodeRenderer from "./BarcodeRenderer";

interface PriceTagPreviewProps {
  productName: string;
  productCode: string;
  price: string;
  promoText: string;
  format: string;
  width: number;
  height: number;
  displayValue: boolean;
  lineColor: string;
  background: string;
  layout: "tag" | "minimal" | "custom";
  customWidth?: number;
  customHeight?: number;
  error: string | null;
  onError: (errorMsg: string | null) => void;
}

// Helper to determine if a hex color is dark
const isDarkBackground = (hex: string): boolean => {
  if (!hex || hex.startsWith("rgba") || hex.startsWith("rgb")) return false;
  let cleanHex = hex.replace("#", "");
  if (cleanHex.length === 3) {
    cleanHex = cleanHex.split("").map(c => c + c).join("");
  }
  if (cleanHex.length !== 6) return false;
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  
  // ITU-R BT.709 luma formula
  const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luma < 140; // threshold for white text
};

export const PriceTagPreview = forwardRef<HTMLDivElement, PriceTagPreviewProps>(
  (
    {
      productName,
      productCode,
      price,
      promoText,
      format,
      width,
      height,
      displayValue,
      lineColor,
      background,
      layout,
      customWidth = 360,
      customHeight = 460,
      error,
      onError,
    },
    ref
  ) => {
    const isDark = isDarkBackground(background);
    const textPrimary = isDark ? "text-white" : "text-slate-900";
    const textSecondary = isDark ? "text-slate-300" : "text-slate-500";
    const borderTheme = isDark ? "border-slate-700/50" : "border-slate-200";

    // Dynamic styles for the custom layout container
    const isCustom = layout === "custom";
    const isMinimal = layout === "minimal";
    
    const tagStyle: React.CSSProperties = { 
      backgroundColor: background,
      width: isCustom ? `${customWidth}px` : undefined,
      minHeight: isCustom ? `${customHeight}px` : undefined
    };

    return (
      <div
        ref={ref}
        style={tagStyle}
        className={`printable-tag relative flex flex-col justify-between overflow-hidden rounded-xl border transition-all duration-300 ${
          layout === "tag"
            ? "w-[360px] min-h-[460px] p-6 shadow-lg shadow-slate-100/50"
            : isMinimal
            ? "w-[320px] min-h-[200px] p-4 shadow-md shadow-slate-100/30"
            : "p-6 shadow-lg shadow-slate-100/50" // custom layout styling
        } ${borderTheme}`}
      >
        {/* Promo Badge - Only for Full Tag & Custom layouts */}
        {layout !== "minimal" && promoText.trim() && (
          <div className="absolute top-5 right-5 animate-fade-in">
            {/* Font 50% larger: text-xs (12px) -> text-base (16px) */}
            <span className="inline-flex items-center rounded-full bg-rose-500 px-4 py-1.5 text-base font-black uppercase tracking-wider text-white shadow-sm shadow-rose-200">
              {promoText}
            </span>
          </div>
        )}

        {layout !== "minimal" ? (
          /* ==================== LAYOUT: FULL PRICE TAG / CUSTOM ==================== */
          <div className="flex flex-col justify-between flex-1 gap-4">
            {/* Header: Product Name */}
            <div className="flex flex-col gap-1.5 pr-20">
              {/* Font 50% larger: text-[10px] -> text-[15px] */}
              <span className="text-[15px] font-bold uppercase tracking-widest text-indigo-500">
                รายละเอียดสินค้า
              </span>
              {/* Font 50% larger: text-lg (18px) -> text-[27px] */}
              <h3 className={`font-display text-[27px] font-extrabold leading-tight line-clamp-2 ${textPrimary}`}>
                {productName.trim() ? productName : "ชื่อสินค้าตัวอย่าง"}
              </h3>
            </div>

            {/* Middle: Barcode Canvas */}
            <div className="flex flex-col justify-center items-center py-4 my-auto bg-white/5 rounded-lg border border-white/5 backdrop-blur-xs min-h-[140px]">
              <BarcodeRenderer
                value={productCode}
                format={format}
                width={width}
                height={height}
                displayValue={displayValue}
                lineColor={lineColor}
                background={background}
                onError={onError}
              />
              {error && (
                /* Font 50% larger: text-xs (12px) -> text-[18px] */
                <div className="px-3 text-center text-[18px] font-bold text-rose-500 max-w-[90%]">
                  {error}
                </div>
              )}
            </div>

            {/* Footer: Price */}
            <div className="flex flex-col items-center justify-center pt-3 border-t border-dashed border-slate-500/20">
              {/* Font 50% larger: text-[10px] -> text-[15px] */}
              <span className={`text-[15px] font-bold uppercase tracking-widest ${textSecondary}`}>
                ราคา
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                {/* Font 50% larger: text-3xl (30px) -> text-[45px] */}
                <span className="font-display text-[45px] font-black tracking-tight text-rose-500">
                  {price.trim() ? price : "฿0.00"}
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* ==================== LAYOUT: MINIMAL LABEL ==================== */
          <div className="flex flex-col justify-between flex-1 gap-2">
            {/* Upper: Product Name & Promo Badge (inline if exists) */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                {/* Font 50% larger: text-sm (14px) -> text-[21px] */}
                <h3 className={`font-display text-[21px] font-extrabold leading-tight line-clamp-1 ${textPrimary}`}>
                  {productName.trim() ? productName : "สินค้าตัวอย่าง"}
                </h3>
                {price.trim() && (
                  /* Font 50% larger: text-xs (12px) -> text-[18px] */
                  <span className="text-[18px] font-black text-rose-500">
                    {price}
                  </span>
                )}
              </div>
              {promoText.trim() && (
                /* Font 50% larger: text-[8px] -> text-[12px] */
                <span className="shrink-0 inline-block rounded bg-rose-500 px-2 py-1 text-[12px] font-black uppercase tracking-wider text-white">
                  {promoText}
                </span>
              )}
            </div>

            {/* Lower: Barcode Canvas */}
            <div className="flex flex-col justify-center items-center py-2 bg-white/5 rounded-md border border-white/5 min-h-[90px]">
              <BarcodeRenderer
                value={productCode}
                format={format}
                width={width}
                height={height}
                displayValue={displayValue}
                lineColor={lineColor}
                background={background}
                onError={onError}
              />
              {error && (
                /* Font 50% larger: text-[10px] -> text-[15px] */
                <div className="px-2 text-center text-[15px] font-bold text-rose-500 max-w-[95%]">
                  {error}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

PriceTagPreview.displayName = "PriceTagPreview";
export default PriceTagPreview;
