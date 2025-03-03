import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  console.log("Get a Quote form submission received!");
  const formData = await req.formData();
  
  // Extract form fields
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;
  const email = formData.get("email") as string;
  const siteAddress = formData.get("siteAddress") as string;
  const propertyType = formData.get("propertyType") as string;
  const serviceType = formData.get("serviceType") as string;
  const comments = formData.get("comments") as string;
  const file = formData.get("file") as File | null;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    // Prepare file attachment if exists
    const attachments = [];
    if (file) {
      const buffer = Buffer.from(await file.arrayBuffer());
      attachments.push({
        filename: file.name,
        content: buffer,
      });
    }

    // Send confirmation email to the user
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Thank You for Requesting a Quote - Grace Exterior",
      text: `Dear ${name},

Thank you for requesting a quote from Grace Exterior. We have received your inquiry and will review the details promptly.

Quote Request Details:
- Property Type: ${propertyType}
- Service Type: ${serviceType}
- Site Address: ${siteAddress}

We will contact you at ${phone} or ${email} to discuss your project in detail.

Best regards,
Grace Exterior Team`,
    });

    // Send notification email to business
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: "afnan.sid0@gmail.com",
      subject: "New Quote Request",
      text: `New quote request received:

Customer Information:
- Name: ${name}
- Phone: ${phone}
- Email: ${email}
- Site Address: ${siteAddress}

Project Details:
- Property Type: ${propertyType}
- Service Type: ${serviceType}
- Comments: ${comments}

Please review and follow up with the customer.`,
      attachments: attachments,
    });

    return NextResponse.json(
      { message: "Your quote request has been sent successfully!" },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Error sending email:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to send quote request. Please try again later.";
    return NextResponse.json(
      { message: errorMessage },
      { status: 500 }
    );
  }
}

// Handle unsupported methods
export async function GET() {
  return NextResponse.json({ message: "Method not allowed" }, { status: 405 });
}
