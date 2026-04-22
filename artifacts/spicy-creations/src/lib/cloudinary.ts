const CLOUD_NAME = "dsmtn8aiy";
const UPLOAD_PRESET = "Douae_upload";

export async function uploadToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: "POST", body: formData }
  );

  if (!response.ok) {
    let detail = "";
    try {
      const data = await response.json();
      detail = data?.error?.message ?? "";
    } catch {
      /* ignore */
    }
    throw new Error(`Cloudinary upload failed${detail ? `: ${detail}` : ""}`);
  }

  const data = await response.json();
  if (!data.secure_url) throw new Error("Cloudinary returned no URL");
  return data.secure_url as string;
}
