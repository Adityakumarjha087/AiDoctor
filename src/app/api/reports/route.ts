import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import dbConnect from "@/lib/dbConnect";
import Report from "@/models/Report";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const reports = await Report.find({ userId: (session.user as any).id })
      .select("-fileData") // Exclude heavy file data for list view
      .sort({ createdAt: -1 });

    return NextResponse.json({ reports }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Failed to fetch reports" },
      { status: 500 }
    );
  }
}
