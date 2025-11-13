const nodemailer = require("nodemailer");
const fetch = require("node-fetch");

// Firebase Realtime DB URL
const FIREBASE_URL =
  "https://helmet-21113-default-rtdb.firebaseio.com/helmetData.json";

// Gmail SMTP Setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "shyamnagarajan325@gmail.com",
    pass: "govg wgmr drvr vjrh" // Gmail App password
  }
});

let lastVibration = false;

// Check Firebase continuously
async function checkFirebase() {
  try {
    const response = await fetch(FIREBASE_URL);
    const data = await response.json();

    if (!data) return;

    // If accident detected newly
    if (data.vibrationDetected === true && lastVibration === false) {
      console.log("🚨 Accident detected! Sending email...");
      sendEmailAlert();
    }

    lastVibration = data.vibrationDetected;
  } catch (err) {
    console.log("Firebase Error:", err);
  }
}

// Email function
function sendEmailAlert() {
  const mailOptions = {
    from: "shyamnagarajan325@gmail.com",
    to: "ashirjoseph989@gmail.com",
    subject: "🚨 Smart Helmet Accident Alert",
    text: "Accident detected! Immediate assistance required."
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
      console.log("Email Error:", err);
    } else {
      console.log("📩 Email Sent:", info.response);
    }
  });
}

// Call checkFirebase every 3 seconds
setInterval(checkFirebase, 3000);

console.log("🔥 Smart Helmet Alert System Running...");
