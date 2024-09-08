import generatePDF from "@/lib/generatePDF.js"; // Adjust import path based on file location

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");
  const outputPath = "output.pdf"; // Specify the output path for the generated PDF

  try {
    const pdfBuffer = await generatePDF(url);
    return new Response(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="document.pdf"',
      },
    });
  } catch (error) {
    console.error("Error generating PDF:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to generate PDF" }),
      { status: 500 }
    );
  }
}
