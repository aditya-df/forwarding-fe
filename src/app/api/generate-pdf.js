import generatePDF from "../../generatePDF";

export default async function handler(req, res) {
  const { url } = req.query;
  const outputPath = "output.pdf"; // Specify the output path for the generated PDF
  try {
    await generatePDF(url, outputPath);
    return res
      .status(200)
      .json({ success: true, message: "PDF generated successfully" });
  } catch (error) {
    console.error("Error generating PDF:", error);
    return res
      .status(500)
      .json({ success: false, error: "Failed to generate PDF" });
  }
}
