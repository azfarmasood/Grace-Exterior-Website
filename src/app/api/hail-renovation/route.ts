// src/app/api/hail-renovation/route.ts
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  console.log("Hail Renovation form submission received!");
  const { name, email, help, message } = await req.json();

  try {
    const transporter = nodemailer.createTransport({
      host: "mail.privateemail.com", // Namecheap Private Email SMTP Server
      port: 587, // TLS ke liye 587, SSL ke liye 465
      secure: false, // 465 ke liye true
      auth: {
        user: "info@graceexterior.ca", // Business Email
        pass: process.env.EMAIL_PASS, // .env file me rakho
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    // Send confirmation email to the user
    await transporter.sendMail({
      from: `"Grace Exterior" <info@graceexterior.ca>`,
      to: email,
      subject: "Hail Renovation Inquiry Received",
      text: `Dear ${name},

Thank you for contacting us regarding your hail renovation needs. We have received your inquiry and will get back to you shortly.

Best regards,
Grace Exterior Team`,
    });

    // Send notification email to business
    await transporter.sendMail({
      from: `"Grace Exterior" <info@graceexterior.ca>`,
      to: "info@graceexterior.ca", // Admin Email
      subject: "New Hail Renovation Inquiry",
      text: `New inquiry received:

Customer Information:
- Name: ${name}
- Email: ${email}
- Help Needed: ${help}
- Message: ${message}

Please review and follow up with the customer.`,
    });

    return NextResponse.json(
      { message: "Your message has been sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { message: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}

// Handle unsupported methods
export async function GET() {
  return NextResponse.json({ message: "Method not allowed" }, { status: 405 });
}
