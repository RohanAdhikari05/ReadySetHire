import { extractText } from "unpdf";

export async function extractPdfText(file: File) {
  const buffer = await file.arrayBuffer();

  const result = await extractText(new Uint8Array(buffer));

  return result.text.join("\n");
}