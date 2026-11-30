import { NextResponse } from "next/server";
import { readPublishedSnapshot } from "@/content/github";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await readPublishedSnapshot());
}

const editingDisabled = () => NextResponse.json(
  { error: "온라인 CMS 저장 기능이 비활성화되었습니다. GitHub에서 콘텐츠와 이미지를 수정해 주세요." },
  { status: 403 },
);

export const PUT = editingDisabled;
export const POST = editingDisabled;
