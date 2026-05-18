import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
// import { Resend } from 'resend';

// const resend = new Resend(process.env.RESEND_API_KEY);

const schema = z.object({
  name: z.string().min(2),
  company: z.string().min(2),
  country: z.string().min(2),
  needType: z.string(),
  message: z.string().min(20),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid data', details: parsed.error }, { status: 400 });
    }

    // Example Resend implementation
    /*
    await resend.emails.send({
      from: 'GFK SOURCING Website <noreply@gfksourcing.com>',
      to: 'info@gfksourcing.com',
      subject: `New Lead: ${parsed.data.needType} - ${parsed.data.company}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${parsed.data.name}</p>
        <p><strong>Company:</strong> ${parsed.data.company}</p>
        <p><strong>Country:</strong> ${parsed.data.country}</p>
        <p><strong>Service Needed:</strong> ${parsed.data.needType}</p>
        <h3>Message:</h3>
        <p>${parsed.data.message}</p>
      `
    });
    */

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
