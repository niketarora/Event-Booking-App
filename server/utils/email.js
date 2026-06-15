const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendOTPEmail = async (email, otp, type) => {
    try{
        const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Your OTP for Lucky Events',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2>Lucky Events</h2>
                <p>Hello,</p>
                <p>Your OTP for ${type === 'account_verification' ? 'account verification' : 'event booking'} is: <strong>${otp}</strong></p>
                <p>This OTP is valid for 5 minutes. If you did not request this, please ignore this email.</p>
                <p>Best regards,<br>The Lucky Events Team</p>
            </div>
        `,
        };
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error('Error sending OTP email:', error);
        throw error;
    }
};


const sendBookingConfirmationEmail = async (email, eventDetails) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Booking Confirmation - Lucky Events',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2>Lucky Events</h2>
                    <p>Hello,</p>
                    <p>Your booking for the event <strong>${eventDetails.name}</strong> has been confirmed.</p>
                    <p><strong>Event Details:</strong></p>
                    <ul>
                        <li><strong>Date:</strong> ${eventDetails.date}</li>
                        <li><strong>Time:</strong> ${eventDetails.time}</li>
                        <li><strong>Location:</strong> ${eventDetails.location}</li>
                    </ul>
                    <p>Thank you for choosing Lucky Events!</p>
                    <p>Best regards,<br>The Lucky Events Team</p>
                </div>
            `,
        };
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error('Error sending booking confirmation email:', error);
        throw error;
    }
};

module.exports = { sendOTPEmail, sendBookingConfirmationEmail };