import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static frontend assets if production build exists
app.use(express.static(path.join(__dirname, 'dist')));

// Email sending endpoint
app.post('/api/send-email', async (req, res) => {
  try {
    const { name, phone, email, eventType, date, city, message } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ success: false, message: 'Name and Phone number are required.' });
    }

    const gmailUser = process.env.GMAIL_USER || 'madhavrasikofficial1@gmail.com';
    const gmailPass = process.env.GMAIL_APP_PASS || 'eiinhbpnuzlaqtcg';
    const recipientEmail = process.env.RECIPIENT_EMAIL || 'madhavrasikofficial1@gmail.com';

    // Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    // 1. Notification email to Madhav Rasik
    const mailToOwnerOptions = {
      from: `"Madhav Rasik Booking Portal" <${gmailUser}>`,
      to: recipientEmail,
      subject: `🌺 New Booking Request: ${eventType || 'Kirtan Seva'} from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #FAF6EE; padding: 24px; border-radius: 16px; border: 1.5px solid #8C6A1F;">
          <h2 style="color: #8C6A1F; border-bottom: 2px solid #8C6A1F; padding-bottom: 8px; font-family: Georgia, serif;">🌺 New Kirtan / Event Booking Request</h2>
          <p style="font-size: 15px; color: #3E2723;">A new booking inquiry has been submitted on your official portfolio website:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #8C6A1F; border-bottom: 1px solid #E5D5B5;">Devotee Name:</td>
              <td style="padding: 10px; color: #1B1710; border-bottom: 1px solid #E5D5B5;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #8C6A1F; border-bottom: 1px solid #E5D5B5;">Phone / WhatsApp:</td>
              <td style="padding: 10px; color: #1B1710; border-bottom: 1px solid #E5D5B5;"><a href="tel:${phone}" style="color: #B34700; font-weight: bold;">${phone}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #8C6A1F; border-bottom: 1px solid #E5D5B5;">Email Address:</td>
              <td style="padding: 10px; color: #1B1710; border-bottom: 1px solid #E5D5B5;">${email ? `<a href="mailto:${email}">${email}</a>` : 'Not provided'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #8C6A1F; border-bottom: 1px solid #E5D5B5;">Event Type:</td>
              <td style="padding: 10px; color: #1B1710; border-bottom: 1px solid #E5D5B5;">${eventType || 'Kirtan Seva'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #8C6A1F; border-bottom: 1px solid #E5D5B5;">Preferred Date:</td>
              <td style="padding: 10px; color: #1B1710; border-bottom: 1px solid #E5D5B5;">${date || 'Flexible'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #8C6A1F; border-bottom: 1px solid #E5D5B5;">City / Location:</td>
              <td style="padding: 10px; color: #1B1710; border-bottom: 1px solid #E5D5B5;">${city || 'Not specified'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #8C6A1F; border-bottom: 1px solid #E5D5B5;">Message:</td>
              <td style="padding: 10px; color: #1B1710; border-bottom: 1px solid #E5D5B5;">${message || 'No additional message.'}</td>
            </tr>
          </table>

          <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #8C6A1F; text-align: center; color: #6E5C3B; font-size: 13px;">
            Madhav Rasik Official Website • <a href="https://wa.me/${phone.replace(/[^0-9]/g, '')}" style="color: #25D366; font-weight: bold; text-decoration: none;">💬 Reply via WhatsApp</a>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailToOwnerOptions);

    // 2. Automatic confirmation email to customer (if email provided)
    if (email) {
      const mailToCustomerOptions = {
        from: `"Madhav Rasik Official" <${gmailUser}>`,
        to: email,
        subject: `🌸 Congratulations! Booking Request Received — Madhav Rasik Official`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #FAF6EE; padding: 32px 24px; border-radius: 20px; border: 2px solid #8C6A1F; box-shadow: 0 10px 30px rgba(140, 106, 31, 0.15);">
            
            <!-- Header Banner -->
            <div style="text-align: center; border-bottom: 2px dashed #E5D5B5; padding-bottom: 20px; margin-bottom: 24px;">
              <h1 style="color: #8C6A1F; font-size: 26px; margin: 0 0 6px 0; font-family: Georgia, serif;">🌸 राधे राधे! Radhe Radhe ${name} Ji 🌸</h1>
              <span style="font-size: 13px; font-weight: bold; color: #B34700; text-transform: uppercase; letter-spacing: 2px;">Congratulations! Booking Request Received</span>
            </div>

            <!-- Congratulations Body -->
            <div style="font-size: 15px; color: #3E2723; line-height: 1.7; margin-bottom: 24px;">
              <p style="margin-top: 0;">Dear <strong>${name} Ji</strong>,</p>
              <p>
                🎉 <strong>Congratulations!</strong> Your request to invite <strong>Madhav Rasik (@Madhav_Rasik)</strong> for your upcoming <strong>${eventType || 'Kirtan Seva'}</strong> has been successfully received and logged into our booking system.
              </p>
              <p>
                We are deeply honored by your divine invitation to serve Shri Radha Rani and Thakur Ji at your venue in <strong>${city || 'your location'}</strong>. Our team is reviewing your event request and will contact you directly via phone or WhatsApp at <a href="tel:${phone}" style="color: #B34700; font-weight: bold; text-decoration: none;">${phone}</a> within 4 hours.
              </p>
            </div>

            <!-- CRITICAL SPAM / PROMOTIONS ACTION CARD -->
            <div style="background: #FFFDF8; border: 2px solid #F3CA6B; border-radius: 16px; padding: 20px; margin: 24px 0; box-shadow: 0 4px 14px rgba(243, 202, 107, 0.2);">
              <div style="margin-bottom: 10px;">
                <span style="font-size: 22px;">📩</span>
                <h3 style="margin: 0; display: inline-block; color: #B34700; font-size: 16px;">IMPORTANT: Never Miss a Future Kirtan Update!</h3>
              </div>
              <p style="font-size: 14px; color: #4A3B2C; margin: 0 0 12px 0; line-height: 1.6;">
                To ensure you receive all future booking confirmations, event dates, and live kirtan schedules directly in your <strong>Primary Inbox</strong>:
              </p>
              <ol style="margin: 0; padding-left: 20px; font-size: 13.5px; color: #3E2723; line-height: 1.8;">
                <li>Please check your <strong>Spam</strong> or <strong>Promotions</strong> folder right now.</li>
                <li>If this email is in Spam or Promotions, click <strong>"Report as Not Spam"</strong> or <strong>"Move to Primary"</strong>.</li>
                <li>Add <strong><a href="mailto:${gmailUser}" style="color: #8C6A1F; font-weight: bold;">${gmailUser}</a></strong> to your Contacts list.</li>
              </ol>
            </div>

            <!-- Event Summary Box -->
            <div style="background: rgba(140, 106, 31, 0.08); border-radius: 12px; padding: 18px; margin-bottom: 24px;">
              <h4 style="margin: 0 0 10px 0; color: #8C6A1F; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Summary of Submitted Details:</h4>
              <ul style="margin: 0; padding-left: 18px; font-size: 14px; color: #1B1710; line-height: 1.8;">
                <li><strong>Event Type:</strong> ${eventType || 'Private Kirtan'}</li>
                <li><strong>Preferred Date:</strong> ${date || 'Flexible'}</li>
                <li><strong>City / Location:</strong> ${city || 'Specified'}</li>
                <li><strong>Contact Phone:</strong> ${phone}</li>
              </ul>
            </div>

            <!-- Devotional Quote -->
            <div style="text-align: center; border-top: 1px solid #E5D5B5; border-bottom: 1px solid #E5D5B5; padding: 16px 0; margin-bottom: 24px;">
              <p style="margin: 0; font-style: italic; color: #8C6A1F; font-size: 14px; line-height: 1.6; font-family: Georgia, serif;">
                "जहाँ राधा नाम का स्मरण होता है, वहाँ प्रेम और शांति का वास होता है। जहाँ भक्ति होती है, वहाँ श्री राधा रानी और ठाकुर जी की कृपा सदैव बनी रहती है।"
              </p>
              <span style="font-size: 12px; color: #6E5C3B; display: block; margin-top: 6px; font-weight: bold;">— 🌺 Radhe Radhe 🌺 —</span>
            </div>

            <!-- Footer Links -->
            <div style="text-align: center; font-size: 12.5px; color: #6E5C3B;">
              <p style="margin: 0 0 8px 0;">Official Website: <a href="https://madhavrasik.com" style="color: #8C6A1F; font-weight: bold;">madhavrasik.com</a> | YouTube: <a href="https://www.youtube.com/@madhav_rasik" style="color: #FF0000; font-weight: bold;">@madhav_rasik (124K+)</a></p>
              <p style="margin: 0; font-size: 11.5px; color: #8C6A1F;">Dedicated to the Lotus Feet of Shri Radha Rani • Serving Canada & Worldwide</p>
            </div>
          </div>
        `,
      };
      await transporter.sendMail(mailToCustomerOptions).catch(err => console.error('Customer confirmation email error:', err));
    }

    return res.status(200).json({ success: true, message: 'Booking request sent successfully via email!' });
  } catch (error) {
    console.error('Nodemailer Error:', error);
    return res.status(500).json({ success: false, message: 'Failed to send email.', error: error.message });
  }
});

// Fallback to index.html for any SPA routes
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
