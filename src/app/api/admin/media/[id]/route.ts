import { NextResponse } from "next/server";
import { getAdminSessionForRoute } from "@/lib/cms/auth";
import { deleteMediaAsset, updateMediaMetadata } from "@/lib/cms/media";

interface MediaRouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, { params }: MediaRouteContext) {
  const session = await getAdminSessionForRoute();
  if (!session) return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });
  const { id } = await params;

  let body: { alt?: string; caption?: string; credit?: string };
  try {
    body = (await request.json()) as { alt?: string; caption?: string; credit?: string };
  } catch {
    return NextResponse.json({ error: "Data tidak valid." }, { status: 400 });
  }
  const asset = await updateMediaMetadata(id, {
    alt: typeof body.alt === "string" ? body.alt : undefined,
    caption: typeof body.caption === "string" ? body.caption : undefined,
    credit: typeof body.credit === "string" ? body.credit : undefined,
  });
  if (!asset) return NextResponse.json({ error: "Media tidak ditemukan." }, { status: 404 });
  return NextResponse.json({ asset });
}

export async function DELETE(_request: Request, { params }: MediaRouteContext) {
  const session = await getAdminSessionForRoute();
  if (!session) return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });
  const { id } = await params;
  const result = await deleteMediaAsset(id);
  if (result.ok) return NextResponse.json({ ok: true });
  if (result.usedBy && result.usedBy.length > 0) {
    return NextResponse.json(
      {
        error: `Media masih dipakai artikel: ${result.usedBy.join(", ")}. Lepas dari artikel tersebut sebelum menghapus.`,
        usedBy: result.usedBy,
      },
      { status: 409 },
    );
  }
  return NextResponse.json({ error: "Media tidak ditemukan." }, { status: 404 });
}
