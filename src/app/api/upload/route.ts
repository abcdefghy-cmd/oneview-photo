import { NextRequest, NextResponse } from "next/server";

const UPLOAD_SERVICE_URL =
  process.env.UPLOAD_SERVICE_URL || "https://0x0.st";
const USER_AGENT =
  process.env.UPLOAD_USER_AGENT || "OneViewPhoto/1.0 (https://github.com)";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json(
        { error: "Aucun fichier fourni" },
        { status: 400 }
      );
    }

    const uploadFormData = new FormData();
    uploadFormData.append("file", file);

    const response = await fetch(UPLOAD_SERVICE_URL, {
      method: "POST",
      body: uploadFormData,
      headers: {
        "User-Agent": USER_AGENT,
      },
    });

    if (!response.ok) {
      const text = await response.text();
      return NextResponse.json(
        { error: "Échec de l'upload", details: text },
        { status: response.status }
      );
    }

    const url = (await response.text()).trim();
    const token = response.headers.get("X-Token") ?? undefined;

    if (!/^https?:\/\//i.test(url)) {
      return NextResponse.json(
        { error: "URL invalide retournée par le service" },
        { status: 502 }
      );
    }

    return NextResponse.json({ url, token });
  } catch (err) {
    console.error("[api/upload]", err);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}
