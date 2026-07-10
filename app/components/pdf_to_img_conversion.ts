import type * as PdfJs from "pdfjs-dist";

export interface PdfConversionResult {
  imageUrl: string;
  file: File | null;
  error?: string;
}

let pdfjs: typeof PdfJs | null = null;
let loadingPromise: Promise<typeof PdfJs> | null = null;

async function getPdfJs() {
  if (pdfjs) return pdfjs;
  if (loadingPromise) return loadingPromise;

  // Dynamically import the entire library to keep the build server clean
  loadingPromise = import("pdfjs-dist").then((lib) => {
    // FIX: Set workerSrc directly using the dynamically loaded module
    lib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
    pdfjs = lib;
    return lib;
  });

  return loadingPromise;
}

export async function convertPdfToImage(
  pdfFile: File
): Promise<PdfConversionResult> {
  try {
    const pdfjs = await getPdfJs();

    const buffer = await pdfFile.arrayBuffer();

    const pdf = await pdfjs.getDocument({
      data: buffer,
    }).promise;

    const page = await pdf.getPage(1);

    const viewport = page.getViewport({
      scale: 4,
    });

    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      return {
        imageUrl: "",
        file: null,
        error: "Unable to create canvas context.",
      };
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    await page.render({
      canvasContext: ctx,
      viewport,
    } as any).promise;

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, "image/png", 1);
    });

    if (!blob) {
      return {
        imageUrl: "",
        file: null,
        error: "Failed to generate image.",
      };
    }

    const name = pdfFile.name.replace(/\.pdf$/i, "");

    const imageFile = new File([blob], `${name}.png`, {
      type: "image/png",
    });

    return {
      imageUrl: URL.createObjectURL(blob),
      file: imageFile,
    };
  } catch (error) {
    return {
      imageUrl: "",
      file: null,
      error:
        error instanceof Error ? error.message : "Unknown conversion error",
    };
  }
}
