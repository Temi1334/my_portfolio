import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <contact@tmsubs.com.ng>", // Sender email (from your verified domain)
      to: process.env.CONTACT_EMAIL || "malomodamilola4@gmail.com", // Recipient email (where you receive messages)
      replyTo: email,
      subject: `New Contact Form Message from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #1e1e22; color: #ffffff;">
          <h2 style="color: #00eaff; margin-bottom: 20px;">New Contact Form Submission</h2>
          <div style="background-color: #2a2a2e; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <p style="margin: 10px 0;"><strong style="color: #00eaff;">Name:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong style="color: #00eaff;">Email:</strong> ${email}</p>
            <p style="margin: 10px 0;"><strong style="color: #00eaff;">Message:</strong></p>
            <p style="margin: 10px 0; white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
          <p style="color: #888; font-size: 12px; margin-top: 20px;">
            This message was sent from your portfolio contact form.
          </p>
        </div>
      `,
      text: `
        New Contact Form Submission
        
        Name: ${name}
        Email: ${email}
        Message: ${message}
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Message sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}

