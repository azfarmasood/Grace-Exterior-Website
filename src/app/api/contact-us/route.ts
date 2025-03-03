import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  console.log("Contact Us form submission received!");
  const { name, email, help, message } = await req.json();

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

    // Send confirmation email to the user
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Thank You for Contacting Grace Exterior",
      text: `Dear ${name},\n\nThank you for reaching out to Grace Exterior. We have received your inquiry and will get back to you shortly.\n\nBest regards,\nGrace Exterior Team`,
    });

    // Send notification email to business
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: "afnan.sid0@gmail.com",
      subject: "New Contact Form Submission",
      text: `New contact form submission received:\n\nName: ${name}\nEmail: ${email}\nHelp Needed: ${help}\nMessage: ${message}`,
    });

    return NextResponse.json(
      { message: "Your message has been sent successfully!" },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Error sending email:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to send message. Please try again later.";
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
