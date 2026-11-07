// // const express = require("express");
// // const Enquiry = require("../models/Enquiry");

// // const router = express.Router();

// // const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// // const phoneRe = /^[+\d][\d\s\-()]{6,}$/;


// // router.post("/", async (req, res) => {
// //     try {
// //         const { name, company, email, phone, service, serviceSlug, message, website, source } = req.body || {};

// //         // honeypot: real users never fill this hidden field, bots do
// //         if (website) return res.status(200).json({ ok: true });

// //         const errors = {};
// //         if (!name || !String(name).trim()) errors.name = "Please enter your name";
// //         if (!email || !emailRe.test(String(email).trim())) errors.email = "Please enter a valid email";
// //         if (!phone || !phoneRe.test(String(phone).trim())) errors.phone = "Please enter a valid phone number";
// //         if (!message || String(message).trim().length < 10) errors.message = "Please tell us a little more (10+ characters)";

// //         if (Object.keys(errors).length) {
// //             return res.status(400).json({ ok: false, errors });
// //         }

// //         const enquiry = await Enquiry.create({
// //             name,
// //             company,
// //             email,
// //             phone,
// //             service,
// //             serviceSlug,
// //             message,
// //             source
// //         });

// //         res.status(201).json({ ok: true, id: enquiry._id });
// //     } catch (err) {
// //     console.error("Enquiry save failed:", err);
// //     res.status(500).json({ ok: false, message: err.message });
// // }
// // });

// // module.exports = router;

// const express = require("express");
// const Enquiry = require("../models/Enquiry");

// const router = express.Router();

// const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// const phoneRe = /^[6-9]\d{9}$/; // Indian mobile: exactly 10 digits

// router.post("/", async (req, res) => {
//     try {
//         const { name, company, email, phone, service, message, website, source } = req.body || {};

//         // honeypot: real users never fill this hidden field, bots do
//         if (website) return res.status(200).json({ ok: true });

//         const errors = {};
//         if (!name || !String(name).trim()) errors.name = "Please enter your name";
//         if (!email || !emailRe.test(String(email).trim())) errors.email = "Please enter a valid email";
//         if (!phone || !phoneRe.test(String(phone).trim())) errors.phone = "Please enter a valid 10-digit mobile number";
//         if (!message || String(message).trim().length < 10) errors.message = "Please tell us a little more (10+ characters)";

//         if (Object.keys(errors).length) {
//             return res.status(400).json({ ok: false, errors });
//         }

//         const enquiry = await Enquiry.create({
//             name,
//             company,
//             email,
//             phone,
//             service,
//             message,
//             source,
//         });

//         res.status(201).json({ ok: true, id: enquiry._id });
//     } catch (err) {
//         console.error("Enquiry save failed:", err);
//         res.status(500).json({ ok: false, message: err.message });
//     }
// });

// module.exports = router;

const express = require("express");
const Enquiry = require("../models/Enquiry");

const router = express.Router();

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^[6-9]\d{9}$/; // Indian mobile: exactly 10 digits

// "+91 98765-43210", "098765 43210" -> "9876543210"
const cleanPhone = (p = "") =>
    String(p).replace(/[\s\-()]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");

router.post("/", async (req, res) => {
    try {
        const { name, company, email, phone, service, message, website, source } = req.body || {};

        // honeypot: real users never fill this hidden field, bots do
        if (website) return res.status(200).json({ ok: true });

        const phoneClean = cleanPhone(phone);

        const errors = {};
        if (!name || !String(name).trim()) errors.name = "Please enter your name";
        if (!email || !emailRe.test(String(email).trim())) errors.email = "Please enter a valid email";
        if (!phoneRe.test(phoneClean)) errors.phone = "Please enter a valid 10-digit mobile number";
        if (!message || String(message).trim().length < 10) errors.message = "Please tell us a little more (10+ characters)";

        if (Object.keys(errors).length) {
            return res.status(400).json({ ok: false, errors });
        }

        const enquiry = await Enquiry.create({
            name,
            company,
            email,
            phone: phoneClean,
            service,
            message,
            source,
        });

        res.status(201).json({ ok: true, id: enquiry._id });
    } catch (err) {
        console.error("Enquiry save failed:", err);
        res.status(500).json({ ok: false, message: "Something went wrong. Please try again." });
    }
});

module.exports = router;