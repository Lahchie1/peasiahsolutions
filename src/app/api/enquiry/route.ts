import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { formType, ...data } = body;

    // Validate essential fields
    if (!data.fullName || !data.contactPhone) {
      return NextResponse.json(
        { success: false, error: "Full Name and Contact Phone are required." },
        { status: 400 }
      );
    }

    // Server-side logging representing notification to info@peasiahsolutions.com.ng
    console.log(`[PEASIAH ENQUIRY] Received ${formType || "general"} enquiry:`, {
      timestamp: new Date().toISOString(),
      recipient: "info@peasiahsolutions.com.ng",
      data,
    });

    return NextResponse.json({
      success: true,
      message:
        formType === "power"
          ? "We have received your hardware requirements and will respond with product availability, specifications, and crated shipping details."
          : "We have received your visibility project brief. A lead consultant will review your specifications and contact you shortly.",
      referenceId: `PEA-${Date.now().toString().slice(-6)}`,
    });
  } catch (error) {
    console.error("Enquiry submission error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error. Please try again or reach out on WhatsApp." },
      { status: 500 }
    );
  }
}
