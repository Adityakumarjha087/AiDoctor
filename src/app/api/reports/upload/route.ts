import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import dbConnect from "@/lib/dbConnect";
import Report from "@/models/Report";
import { analyzeMedicalReport } from "@/lib/groq";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;
    const extractedText = formData.get("text") as string;

    if (!file || !extractedText) {
      console.log("Missing file or text in request");
      return NextResponse.json({ message: "No file or text provided" }, { status: 400 });
    }

    console.log(`Received report text. Length: ${extractedText.length} chars`);

    // AI Analysis
    console.log("Starting AI analysis with Groq...");
    const analysis = await analyzeMedicalReport(extractedText);
    console.log("AI analysis complete");

    await dbConnect();
    console.log("Connected to DB, saving report...");

    const buffer = Buffer.from(await file.arrayBuffer());

    const newReport = await Report.create({
      userId: (session.user as any).id,
      fileName: file.name,
      fileType: file.type,
      fileData: buffer,
      analysis: {
        ...analysis,
        rawAiResponse: JSON.stringify(analysis),
      },
    });

    console.log("Report saved successfully");

    console.log("Report saved successfully");

    return NextResponse.json(
      { message: "Report uploaded and analyzed successfully", report: newReport },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Upload Error:", error);
    return NextResponse.json(
      { message: error.message || "Failed to process report" },
      { status: 500 }
    );
  }
}

// Removed deprecated config
