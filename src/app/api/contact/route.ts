import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // In a production environment, you would integrate with an email service
    // like SendGrid, Mailgun, Resend, or Nodemailer
    // For now, we'll log the message and simulate a successful send
    
    console.log('Contact form submission:');
    console.log('To: landry.kel@gmail.com');
    console.log('From:', name, '<', email, '>');
    console.log('Message:', message);

    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // To actually send emails, you would integrate with a service like:
    // - Resend: https://resend.com
    // - SendGrid: https://sendgrid.com
    // - Mailgun: https://mailgun.com
    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'portfolio@yourdomain.com',
    //   to: 'landry.kel@gmail.com',
    //   subject: `Portfolio Contact: ${name}`,
    //   text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    // });

    return NextResponse.json(
      { success: true, message: 'Message sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
