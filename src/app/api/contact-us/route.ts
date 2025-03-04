import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  console.log("Contact Us form submission received!");
  const { name, email, help, message } = await req.json();

  try {
    const transporter = nodemailer.createTransport({
      host: "mail.privateemail.com", // Namecheap ka SMTP server
      port: 587, // TLS ke liye 587
      secure: false, // 465 ke liye true, 587 ke liye false
      auth: {
        user: process.env.EMAIL_USER, // Business email
        pass: process.env.EMAIL_PASS, // .env file me rakho password
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    // ✅ Send confirmation email to user
    await transporter.sendMail({
      from: `"Grace Exterior" <${process.env.EMAIL_USER}>`, // ✅ Fixing syntax
      to: email,
      subject: "Thank You for Contacting Grace Exterior",
      text: `Dear ${name},

Thank you for reaching out to Grace Exterior. We have received your inquiry and will get back to you shortly.

Best regards,
Grace Exterior Team`,
    });

    // ✅ Send notification email to Admin (Correct email: `info@graceexterior.ca`)
    await transporter.sendMail({
      from: `"Grace Exterior" <${process.env.EMAIL_USER}>`, // ✅ Fixing syntax
      to: "info@graceexterior.ca", // ✅ Sending to correct admin email
      subject: "New Contact Form Submission",
      text: `New contact form submission received:

Name: ${name}
Email: ${email}
Help Needed: ${help}
Message: ${message}`,
    });

    return NextResponse.json(
      { message: "Your message has been sent successfully!" },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Error sending email:", error);
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Failed to send message. Please try again later.";
    return NextResponse.json({ message: errorMessage }, { status: 500 });
  }
}

// Handle unsupported methods
export async function GET() {
  return NextResponse.json({ message: "Method not allowed" }, { status: 405 });
}
