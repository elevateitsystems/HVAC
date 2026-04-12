import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, phone, service, message } = await req.json();

    // Mapping to your specific .env keys
    const userEmail = process.env.NEXT_PUBLIC_GOOGLE_EMAIL;
    const appPassword = process.env.NEXT_PUBLIC_GOOGLE_PASSWORD;

    if (!userEmail || !appPassword) {
      console.error("DEBUG: Environment variables not found. Check your .env file keys.");
      throw new Error("Server configuration error: Missing mail credentials.");
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: userEmail.trim(),
        pass: appPassword.trim(),
      },
    });

    const mailOptions = {
      from: `"Lead Alert: Q.C. HVAC" <${userEmail}>`,
      to: userEmail.trim(), // Sending lead to yourself
      replyTo: email, 
      subject: `New Service Request: ${service} - ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 20px auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; }
            .header { background: #1e3a8a; padding: 30px; text-align: center; color: white; }
            .header h1 { margin: 0; font-size: 24px; text-transform: uppercase; letter-spacing: 2px; }
            .content { padding: 40px; background: #ffffff; }
            .footer { background: #f8fafc; padding: 20px; text-align: center; font-size: 12px; color: #64748b; }
            .label { font-weight: bold; color: #D92626; text-transform: uppercase; font-size: 11px; letter-spacing: 1px; margin-bottom: 4px; display: block; }
            .value { font-size: 16px; margin-bottom: 24px; border-bottom: 1px solid #f1f5f9; padding-bottom: 8px; }
            .btn { display: inline-block; padding: 14px 28px; background: #D92626; color: white !important; text-decoration: none; border-radius: 8px; font-weight: bold; text-transform: uppercase; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>NEW SERVICE INQUIRY</h1>
              <p style="margin-top: 5px; opacity: 0.8; font-size: 12px;">Quality Control HVAC Lead System</p>
            </div>
            <div class="content">
              <span class="label">Customer Name</span>
              <p class="value">${name}</p>

              <span class="label">Email Address</span>
              <p class="value"><a href="mailto:${email}" style="color: #1e3a8a; text-decoration: none; font-weight: bold;">${email}</a></p>
              
              <span class="label">Priority Phone</span>
              <p class="value">${phone}</p>
              
              <span class="label">Service Required</span>
              <p class="value" style="color: #1e3a8a; font-weight: bold;">${service}</p>
              
              <span class="label">Message Details</span>
              <p class="value" style="white-space: pre-wrap;">${message || 'No additional details provided.'}</p>
              
              <div style="text-align: center;">
                <a href="tel:${phone}" class="btn">Click To Call Customer</a>
              </div>
            </div>
            <div class="footer">
              <p>This is an automated notification from your website. You can reply directly to this email to reach the customer.</p>
              <p>© ${new Date().getFullYear()} Quality Control HVAC LLC</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error("Mail Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
