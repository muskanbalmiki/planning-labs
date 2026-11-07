const express = require("express");
const Enquiry = require("../models/Enquiry");
const auth = require("../middleware/auth"); // change the path/name to match your auth middleware file

const router = express.Router();

// enquiries contain personal data, so every route here needs admin login
router.use(auth);

const STATUSES = ["new", "contacted", "closed"];

// GET /api/admin/enquiries?status=new&q=text
router.get("/", async (req, res) => {
  try {
    const { status, q } = req.query;
    const filter = {};

    if (status && STATUSES.includes(status)) filter.status = status;

    if (q) {
      const rx = new RegExp(String(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [
        { name: rx }, { email: rx }, { company: rx },
        { service: rx }, { message: rx }, { phone: rx },
      ];
    }

    const [items, total, newCount] = await Promise.all([
      Enquiry.find(filter).sort({ createdAt: -1 }).limit(200),
      Enquiry.countDocuments(filter),
      Enquiry.countDocuments({ status: "new" }),
    ]);

    res.json({ items, total, newCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/admin/enquiries/:id   body: { status }
router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body || {};
    if (!STATUSES.includes(status)) return res.status(400).json({ error: "Invalid status" });

    const doc = await Enquiry.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!doc) return res.status(404).json({ error: "Not found" });
    res.json(doc);
  } catch (err) {
    // res.status(500).json({ error: err.message });
    res.status(500).json({ error: "Server error" });  
  }
});

// DELETE /api/admin/enquiries/:id
router.delete("/:id", async (req, res) => {
  try {
    await Enquiry.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;