export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      resolve(result.split(",")[1] || "");
    };
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsDataURL(file);
  });
}

export const DASHBOARD_INPUT_CLASS =
  "w-full bg-[#0f0f1a] p-3 border border-[#2a2a40] outline-none text-sm text-[#e8e8ed] focus:border-[#7c3aed] transition-colors font-mono placeholder:text-[#555570]";

export const DASHBOARD_FILE_INPUT_CLASS =
  "w-full bg-[#0f0f1a] p-2 border border-[#2a2a40] text-sm text-[#e8e8ed] file:mr-4 file:py-2 file:px-4 file:border-0 file:text-xs file:font-mono file:bg-[#7c3aed]/20 file:text-[#7c3aed] hover:file:bg-[#7c3aed]/30 font-mono";
