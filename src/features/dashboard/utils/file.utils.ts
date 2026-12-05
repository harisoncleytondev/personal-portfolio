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
  "w-full rounded-md bg-[#08080e] p-3 border border-[#2c2c42] outline-none text-sm text-[#ececf2] focus:border-[#7c3aed] transition-colors font-sans placeholder:text-[#5c5c76]";

export const DASHBOARD_FILE_INPUT_CLASS =
  "w-full rounded-md bg-[#08080e] p-2 border border-[#2c2c42] text-xs text-[#ececf2] file:mr-4 file:py-2 file:px-3.5 file:rounded file:border-0 file:text-xs file:font-mono file:bg-[#7c3aed]/20 file:text-[#c4b5fd] hover:file:bg-[#7c3aed]/30 font-mono";
