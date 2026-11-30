import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "온라인 CMS 이미지 업로드가 비활성화되었습니다. GitHub의 public/images에 파일을 추가해 주세요." },
    { status: 403 },
  );
}
