// import { useState } from 'react';
// import { allServices } from '../../data/services';

// export default function EnquiryForm({
//   compact = false,
//   defaultService = '',
// }) {
//   const [fileName, setFileName] = useState('');
//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const [form, setForm] = useState({
//     name: '',
//     company: '',
//     email: '',
//     phone: '',
//     service: defaultService,
//     message: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     // phone: digits only, max 10
//     if (name === 'phone') {
//       let digits = value.replace(/\D/g, '');
//       if (digits.length > 10) digits = digits.slice(-10); // pasted +91 / 0 prefix: keep last 10
//       setForm((previous) => ({ ...previous, phone: digits }));
//       return;
//     }

//     setForm((previous) => ({
//       ...previous,
//       [name]: value,
//     }));
//   };

//   const handleFile = (e) => {
//     const file = e.target.files?.[0];

//     if (file) {
//       if (file.size > 20 * 1024 * 1024) {
//         setError('File size must be 20MB or less.');
//         e.target.value = '';
//         setFileName('');
//         return;
//       }

//       setError('');
//       setFileName(file.name);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     if (!/^[6-9]\d{9}$/.test(form.phone)) {
//       setError('Please enter a valid 10-digit mobile number.');
//       return;
//     }

//     setLoading(true);

//     try {
//       const res = await fetch('http://localhost:5000/api/enquiries', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           ...form,
//           source: 'contact-page',
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok || !data.ok) {
//         const message = data.errors
//           ? Object.values(data.errors).join(', ')
//           : data.message || 'Unable to submit your enquiry.';

//         throw new Error(message);
//       }

//       setSubmitted(true);
//     } catch (err) {
//       console.error('Enquiry submission failed:', err);
//       setError(err.message || 'Cannot connect to the server. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (submitted) {
//     return (
//       <div
//         className="p-4 border rounded-3"
//         style={{ borderColor: 'var(--line)' }}
//       >
//         <h5 className="mb-2">Thank you!</h5>
//         <p className="text-secondary mb-0">
//           Your enquiry has been submitted successfully.
//           Our team will get back to you soon.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <form className="form-pl" onSubmit={handleSubmit}>
//       <div className="row g-3">
//         <div className="col-md-6">
//           <label htmlFor="ef-name">Full name *</label>
//           <input
//             id="ef-name"
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             required
//             maxLength={120}
//             className="form-control"
//             type="text"
//             placeholder="Your name"
//           />
//         </div>

//         <div className="col-md-6">
//           <label htmlFor="ef-company">Company</label>
//           <input
//             id="ef-company"
//             name="company"
//             value={form.company}
//             onChange={handleChange}
//             maxLength={160}
//             className="form-control"
//             type="text"
//             placeholder="Company name"
//           />
//         </div>

//         <div className="col-md-6">
//           <label htmlFor="ef-email">Email *</label>
//           <input
//             id="ef-email"
//             name="email"
//             value={form.email}
//             onChange={handleChange}
//             required
//             maxLength={160}
//             className="form-control"
//             type="email"
//             placeholder="you@company.com"
//           />
//         </div>

//         <div className="col-md-6">
//           <label htmlFor="ef-phone">Phone *</label>
//           <input
//             id="ef-phone"
//             name="phone"
//             value={form.phone}
//             onChange={handleChange}
//             required
//             inputMode="numeric"
//             maxLength={10}
//             pattern="[6-9][0-9]{9}"
//             title="Enter a valid 10-digit mobile number"
//             className="form-control"
//             type="tel"
//             placeholder="+91 98765 43210"
//           />
//         </div>

//         <div className="col-12">
//           <label htmlFor="ef-service">I'm interested in</label>
//           <select
//             id="ef-service"
//             name="service"
//             value={form.service}
//             onChange={handleChange}
//             className="form-select"
//           >
//             <option value="">Select a service</option>

//             {allServices.map((s) => (
//               <option key={s.slug} value={s.slug}>
//                 {s.verticalName} — {s.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="col-12">
//           <label htmlFor="ef-brief">Tell us about your project *</label>
//           <textarea
//             id="ef-brief"
//             name="message"
//             value={form.message}
//             onChange={handleChange}
//             required
//             minLength={10}
//             maxLength={3000}
//             className="form-control"
//             rows={compact ? 3 : 5}
//             placeholder="Timelines, budget range, goals..."
//           />
//         </div>

//         <div className="col-12">
//           <label>Attach a brief or reference file (optional)</label>
//           <label className="upload-drop d-block mb-0">
//             <input
//               type="file"
//               accept=".pdf,.doc,.docx,.ppt,.pptx"
//               className="d-none"
//               onChange={handleFile}
//             />
//             <i className="bi bi-cloud-arrow-up fs-3 d-block mb-2 text-secondary"></i>
//             <span className="small text-secondary">
//               {fileName || 'Click to upload PDF, DOC or PPT (max 20MB)'}
//             </span>
//           </label>
//         </div>

//         {error && (
//           <div className="col-12">
//             <p className="text-danger mb-0" role="alert">
//               {error}
//             </p>
//           </div>
//         )}

//         <div className="col-12">
//           <button
//             type="submit"
//             disabled={loading}
//             className="btn-pl btn-pl-signal w-100 w-md-auto justify-content-center"
//           >
//             {loading ? 'Sending...' : 'Send Enquiry'}
//           </button>
//         </div>
//       </div>
//     </form>
//   );
// }


//BY EMAIL CODES OF THIS ONE  EMAIL WILL COME BY 
import { useState } from 'react';
import { allServices } from '../../data/services';

// address of your backend (set VITE_API_URL in the frontend .env when you host the site)
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function EnquiryForm({
  compact = false,
  defaultService = '',
}) {
  const [fileName, setFileName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: defaultService,
    message: '',
    website: '', // hidden spam-trap field: real visitors never fill it
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // phone: digits only, max 10
    if (name === 'phone') {
      let digits = value.replace(/\D/g, '');
      if (digits.length > 10) digits = digits.slice(-10); // pasted +91 / 0 prefix: keep last 10
      setForm((previous) => ({ ...previous, phone: digits }));
      return;
    }

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      if (file.size > 20 * 1024 * 1024) {
        setError('File size must be 20MB or less.');
        e.target.value = '';
        setFileName('');
        return;
      }

      setError('');
      setFileName(file.name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    // send the readable service name (e.g. "Experiential Marketing — Events"), not the slug
    const picked = allServices.find((s) => s.slug === form.service);
    const serviceLabel = picked ? `${picked.verticalName} — ${picked.name}` : '';

    setLoading(true);

    try {
      const res = await fetch(`${API}/api/enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          company: form.company,
          email: form.email,
          phone: form.phone,
          service: serviceLabel,
          message: form.message,
          website: form.website,              // must stay empty
          page: window.location.pathname,     // which page the form was sent from
          source: 'contact-page',
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        const message = data.errors
          ? Object.values(data.errors).join(', ')
          : data.error || data.message || 'Unable to submit your enquiry.';

        throw new Error(message);
      }

      setSubmitted(true);
    } catch (err) {
      console.error('Enquiry submission failed:', err);
      // "Failed to fetch" means the backend is not reachable
      setError(
        err instanceof TypeError
          ? 'Cannot connect to the server. Please try again.'
          : err.message || 'Unable to submit your enquiry.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div
        className="p-4 border rounded-3"
        style={{ borderColor: 'var(--line)' }}
      >
        <h5 className="mb-2">Thank you!</h5>
        <p className="text-secondary mb-0">
          Your enquiry has been submitted successfully.
          Our team will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form className="form-pl" onSubmit={handleSubmit}>
      {/* spam trap: hidden from people, bots fill it in */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
      />

      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="ef-name">Full name *</label>
          <input
            id="ef-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            maxLength={120}
            className="form-control"
            type="text"
            placeholder="Your name"
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="ef-company">Company</label>
          <input
            id="ef-company"
            name="company"
            value={form.company}
            onChange={handleChange}
            maxLength={160}
            className="form-control"
            type="text"
            placeholder="Company name"
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="ef-email">Email *</label>
          <input
            id="ef-email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            maxLength={160}
            className="form-control"
            type="email"
            placeholder="you@company.com"
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="ef-phone">Phone *</label>
          <input
            id="ef-phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            inputMode="numeric"
            maxLength={10}
            pattern="[6-9][0-9]{9}"
            title="Enter a valid 10-digit mobile number"
            className="form-control"
            type="tel"
            placeholder="+91 98765 43210"
          />
        </div>

        <div className="col-12">
          <label htmlFor="ef-service">I'm interested in</label>
          <select
            id="ef-service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className="form-select"
          >
            <option value="">Select a service</option>

            {allServices.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.verticalName} — {s.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12">
          <label htmlFor="ef-brief">Tell us about your project *</label>
          <textarea
            id="ef-brief"
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            minLength={10}
            maxLength={3000}
            className="form-control"
            rows={compact ? 3 : 5}
            placeholder="Timelines, budget range, goals..."
          />
        </div>

        <div className="col-12">
          <label>Attach a brief or reference file (optional)</label>
          <label className="upload-drop d-block mb-0">
            <input
              type="file"
              accept=".pdf,.doc,.docx,.ppt,.pptx"
              className="d-none"
              onChange={handleFile}
            />
            <i className="bi bi-cloud-arrow-up fs-3 d-block mb-2 text-secondary"></i>
            <span className="small text-secondary">
              {fileName || 'Click to upload PDF, DOC or PPT (max 20MB)'}
            </span>
          </label>
        </div>

        {error && (
          <div className="col-12">
            <p className="text-danger mb-0" role="alert">
              {error}
            </p>
          </div>
        )}

        <div className="col-12">
          <button
            type="submit"
            disabled={loading}
            className="btn-pl btn-pl-signal w-100 w-md-auto justify-content-center"
          >
            {loading ? 'Sending...' : 'Send Enquiry'}
          </button>
        </div>
      </div>
    </form>
  );
}