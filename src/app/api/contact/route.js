import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';
import { saveSubscriber } from '@/lib/subscribers';

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'worldfitnesszone@consultant.com', // Recipient of the form submission
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      text: `You have received a new message from your website's contact form.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    };

    await transporter.sendMail(mailOptions);

    try {
      await saveSubscriber({ email, name, source: 'contact_form' });
    } catch {
      // Never block contact confirmation
    }

    // Send automatic confirmation email to the visitor
    await transporter.sendMail({
      from: `"World Fitness Zone" <${process.env.EMAIL_USER}>`,
      to: email,
      replyTo: 'worldfitnesszone@consultant.com',
      subject: 'We Received Your Message — World Fitness Zone',
      text: `Hi ${name},\n\nThank you for contacting World Fitness Zone! Coach James's team has received your inquiry and will get back to you shortly.\n\nIf you need immediate assistance, you can also WhatsApp Coach James directly at +44 7776899913.\n\nStay strong,\nWorld Fitness Zone (London, UK • Est. 2007)`,
    });

    return NextResponse.json({ success: true, message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
