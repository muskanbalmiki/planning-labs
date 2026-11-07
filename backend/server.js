// const serviceRoutes = require("./routes/serviceRoutes");

// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");

// const connectDB = require("./config/db");

// dotenv.config();

// const app = express();

// // Connect MongoDB
// connectDB();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Test route
// app.get("/", (req, res) => {
//     res.json({
//         message: "Planning Labs Backend is running"
//     });
// });

// // Port
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });
const path = require('path');
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");
const serviceRoutes = require("./routes/serviceRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");

dotenv.config();

const app = express();

// needed when the API is deployed behind a proxy (Render, Railway, Nginx...)
// so the rate limiter sees each visitor's real IP. Harmless on localhost.
app.set("trust proxy", 1);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/upload', require('./routes/upload'));
// app.use(cors());
// only your own website may call this API
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim());

app.use(cors({
  origin: (origin, cb) => {
    // no origin = tools like Postman or server-to-server, allow
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    // cb(new Error("Not allowed by CORS"));
    const e = new Error("Not allowed by CORS");
    e.status = 403;
    cb(e);
  },
}));
app.use(express.json({ limit: "1mb" }));
app.use('/api/pages', require('./routes/pages'));
app.use('/api/admin', require('./routes/adminLogin1'));
// app.use('/api/auth', require('./routes/admin/auth'));
app.use("/api/admin/enquiries", require("./routes/adminEnquiries"));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/media', require('./routes/media'));
// sitemap for Google
// app.get('/sitemap.xml', async (req, res) => {
//   const Page = require('./models/Page');
//   const base = process.env.SITE_URL || 'http://localhost:5173';
//   const pages = await Page.find({ indexable: true }).select('slug');
//   const urls = pages.map(p => `  <url><loc>${base}${p.slug}</loc></url>`).join('\n');
//   res.type('application/xml').send(
//     `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
//   );
// });

app.get('/sitemap.xml', async (req, res) => {
  try {
    const Page = require('./models/Page');
    const base = (process.env.SITE_URL || 'http://localhost:5173').replace(/\/+$/, '');
    const pages = await Page.find({ indexable: true }).select('slug');
    const urls = pages.map(p => `  <url><loc>${base}${p.slug}</loc></url>`).join('\n');
    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
    );
  } catch (err) {
    console.error(err);
    res.status(500).send('Sitemap error');
  }
});

// MongoDB
connectDB();

// Rate limit for the contact form: 5 submissions per IP every 15 minutes
// const enquiryLimiter = rateLimit({
//     windowMs: 15 * 60 * 1000,
//     max: 5,
//     standardHeaders: true,
//     legacyHeaders: false,
//     message: {
//         ok: false,
//         message: "Too many requests. Please try again in a few minutes."
//     }
// });
const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    message: 'Too many requests. Please try again later.',
  },
});

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "Planning Labs Backend is running"
    });
});

// Services API
app.use("/api/services", serviceRoutes);


// Enquiries API (contact form)
app.use("/api/enquiries", enquiryLimiter, enquiryRoutes);
// catches any error that slips through, so the server never crashes
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: "Server error" });
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

