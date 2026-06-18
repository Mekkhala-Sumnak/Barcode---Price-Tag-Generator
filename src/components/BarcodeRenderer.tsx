"use client";

import React, { useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";

interface BarcodeRendererProps {
  value: string;
  format: string;
  width: number;
  height: number;
  displayValue: boolean;
  lineColor: string;
  background: string;
  onError: (errorMsg: string | null) => void;
}

export const BarcodeRenderer: React.FC<BarcodeRendererProps> = ({
  value,
  format,
  width,
  height,
  displayValue,
  lineColor,
  background,
  onError,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    if (!value.trim()) {
      onError("กรุณากรอกรหัสสินค้า");
      svgRef.current.innerHTML = "";
      return;
    }

    // Custom Pre-Validation based on common barcode types
    if (format === "EAN13") {
      if (!/^\d{13}$/.test(value)) {
        onError("EAN-13 ต้องเป็นตัวเลข 13 หลักเท่านั้น (0-9)");
        svgRef.current.innerHTML = "";
        return;
      }
    } else if (format === "EAN8") {
      if (!/^\d{8}$/.test(value)) {
        onError("EAN-8 ต้องเป็นตัวเลข 8 หลักเท่านั้น (0-9)");
        svgRef.current.innerHTML = "";
        return;
      }
    } else if (format === "UPC") {
      if (!/^\d{12}$/.test(value)) {
        onError("UPC-A ต้องเป็นตัวเลข 12 หลักเท่านั้น (0-9)");
        svgRef.current.innerHTML = "";
        return;
      }
    } else if (format === "ITF") {
      if (!/^\d+$/.test(value)) {
        onError("ITF ต้องเป็นตัวเลขเท่านั้น (0-9)");
        svgRef.current.innerHTML = "";
        return;
      }
      if (value.length % 2 !== 0) {
        onError("ITF ต้องเป็นตัวเลขจำนวนคู่หลักเท่านั้น");
        svgRef.current.innerHTML = "";
        return;
      }
    } else if (format === "MSI") {
      if (!/^\d+$/.test(value)) {
        onError("MSI ต้องเป็นตัวเลขเท่านั้น (0-9)");
        svgRef.current.innerHTML = "";
        return;
      }
    } else if (format === "pharmacode") {
      if (!/^\d+$/.test(value)) {
        onError("Pharmacode ต้องเป็นตัวเลขเท่านั้น (0-9)");
        svgRef.current.innerHTML = "";
        return;
      }
      const num = parseInt(value, 10);
      if (num < 3 || num > 131070) {
        onError("Pharmacode ต้องมีค่าระหว่าง 3 ถึง 131,070");
        svgRef.current.innerHTML = "";
        return;
      }
    }

    try {
      JsBarcode(svgRef.current, value, {
        format: format,
        width: width,
        height: height,
        displayValue: displayValue,
        lineColor: lineColor,
        background: background,
        margin: 10,
        valid: (valid) => {
          if (!valid) {
            onError(`รหัสสินค้าไม่ถูกต้องตามข้อกำหนดของรูปแบบ ${format}`);
          } else {
            onError(null);
          }
        },
      });
    } catch (err: any) {
      console.error("JsBarcode generation error:", err);
      onError(err.message || `ไม่สามารถสร้างบาร์โค้ดในรูปแบบ ${format} ได้`);
      svgRef.current.innerHTML = "";
    }
  }, [value, format, width, height, displayValue, lineColor, background, onError]);

  return (
    <div className="flex justify-center items-center overflow-auto p-2">
      <svg ref={svgRef} className="max-w-full" />
    </div>
  );
};

export default BarcodeRenderer;
