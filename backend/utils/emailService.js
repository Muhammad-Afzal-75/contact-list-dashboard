import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create transporter
const createTransporter = () => {
    return nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        secure: process.env.EMAIL_PORT == 465, // true for 465, false for other ports
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

// Send welcome email to new contact
export const sendContactAddedEmail = async (email, companyName) => {
    try {
        const transporter = createTransporter();

        // Read HTML template
        const templatePath = path.join(__dirname, '../emails/templates/contactAdded.html');
        let htmlTemplate = fs.readFileSync(templatePath, 'utf8');

        // Replace placeholders
        htmlTemplate = htmlTemplate.replace('{{EMAIL}}', email);
        htmlTemplate = htmlTemplate.replace('{{COMPANY_NAME}}', companyName);

        const mailOptions = {
            from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: 'Welcome! You\'ve Been Added to Our Dashboard',
            html: htmlTemplate
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: %s', info.messageId);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('Error sending email:', error);
        return { success: false, error: error.message };
    }
};
