
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,

  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },

  requireTLS: true,
  logger: true,
  debug: true,

  connectionTimeout: 30000,
  greetingTimeout: 30000,
  socketTimeout: 30000,
});

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } =
      await request.json();

    // Validate required fields
    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof subject !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: 'Please complete all fields.' },
        { status: 400 }
      );
    }

    // Prevent excessively large submissions
    if (
      name.length > 100 ||
      email.length > 254 ||
      subject.length > 200 ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { error: 'Your message is too long.' },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      !process.env.CONTACT_TO
    ) {
      return NextResponse.json(
        { error: 'Email service is not configured.' },
        { status: 500 }
      );
    }
    console.log('Testing Gmail SMTP connection...');
    await transporter.verify();

    console.log('Gmail SMTP connection successful!');
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO,
      replyTo: email.trim(),
      subject: `Portfolio Contact: ${subject.trim()}`,
      text: `
    Name: ${name.trim()}
    Email: ${email.trim()}
    Subject: ${subject.trim()}

    Message:
    ${message.trim()}
      `,
    });

    return NextResponse.json({
      success: true,
      message: 'Your message has been sent successfully!',
    });

  } catch (error) {
     console.error('========== EMAIL ERROR ==========');
  console.error(error);

  if (error instanceof Error) {
    console.error('Error message:', error.message);
    console.error('Error name:', error.name);
  }

  const smtpError = error as NodeJS.ErrnoException;

  // console.error('Error code:', smtpError.code);
  // console.error('SMTP command:', smtpError.command);

  console.error('=================================');

  return NextResponse.json(
    { error: 'Failed to send your message. Please try again.' },
    { status: 500 }
  );
  }
}
