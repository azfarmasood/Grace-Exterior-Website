// src/app/api/hail-renovation/route.ts
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  console.log("Hail Renovation form submission received!");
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
      subject: "Hail Renovation Inquiry Received",
      text: `Dear ${name},\n\nThank you for contacting us regarding your hail renovation needs. We have received your inquiry and will get back to you shortly.\n\nBest regards,\nGrace Exterior Team`,
    });

    // Send notification email to business
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: "afnan.sid0@gmail.com",
      subject: "New Hail Renovation Inquiry",
      text: `New inquiry received:\n\nName: ${name}\nEmail: ${email}\nHelp Needed: ${help}\nMessage: ${message}`,
    });

    return NextResponse.json(
      { message: "Your message has been sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { message: "Failed to send message", error },
      { status: 500 }
    );
  }
}

// Handle unsupported methods
export async function GET() {
  return NextResponse.json({ message: "Method not allowed" }, { status: 405 });
}