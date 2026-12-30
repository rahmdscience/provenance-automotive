import { NextResponse } from "next/server";
import { getAdminSessionForRoute } from "@/lib/cms/auth";
import { createMediaAsset, listMediaAssets, MediaValidationError } from "@/lib/cms/media";

export async function GET() {
  const session = await getAdminSessionForRoute();
  if (!session) return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });
  const assets = await listMediaAssets();
  return NextResponse.json({ assets });
}

export async function POST(request: Request) {
  const session = await getAdminSessionForRoute();
  if (!session) return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Form unggahan tidak valid." }, { status: 400 });
  }
  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Berkas tidak ditemukan pada permintaan." }, { status: 400 });
  }
  try {
    const asset = await createMediaAsset({
      filename: file.name || "unggahan",
      mimeType: file.type || "application/octet-stream",
      bytes: await file.arrayBuffer(),
      alt: String(formData.get("alt") ?? ""),
      caption: String(formData.get("caption") ?? ""),
      credit: String(formData.get("credit") ?? ""),
    });
    return NextResponse.json({ asset }, { status: 201 });
  } catch (error) {
    if (error instanceof MediaValidationError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error("[media] upload gagal:", error);
    return NextResponse.json({ error: "Gagal menyimpan media." }, { status: 500 });
  }
}
