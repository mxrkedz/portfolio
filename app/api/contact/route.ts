import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Anything else falls back to the first one.
const INQUIRY_TYPES = ['Job', 'Freelance project', 'Event crew', 'Other'];

const MAX_LENGTH = { name: 100, email: 200, subject: 200, message: 5000 };

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const { name, email, subject, message, website, type } = body ?? {};

    // People never see the website field, so only bots fill it in.
    if (website) {
      return NextResponse.json(
        { message: 'Email sent successfully' },
        { status: 200 }
      );
    }

    if (
      ![name, email, subject, message].every(
        (field) => typeof field === 'string' && field.trim()
      )
    ) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    if (
      Object.entries(MAX_LENGTH).some(([key, max]) => body[key].length > max)
    ) {
      return NextResponse.json({ error: 'Message too long' }, { status: 400 });
    }

    const inquiry = INQUIRY_TYPES.includes(type) ? type : 'Other';

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject: `[${inquiry}] Portfolio contact from ${name}: ${subject}`,
      text: `
        Inquiry: ${inquiry}
        Name: ${name}
        Email: ${email}
        Subject: ${subject}
        Message: ${message}
      `,
      html: `
        <p><strong>Inquiry:</strong> ${escapeHtml(inquiry)}</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <div style="background-color: #f4f4f5; padding: 12px; border-radius: 4px;">
          <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Failed to send email:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
