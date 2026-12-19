/* ============================================
   SWIFTGLOBAL LOGISTICS — CONTACT FORM
   ============================================ */

/* ---------- EMAILJS CONFIG ---------- */
const EMAIL_CONFIG = {
  publicKey:     "dl3dnygkNYm6k3nak",
  serviceId:     "service_q1971fi",
  templateReply: "template_b35wwrd",
};

/* Legacy EmailJS account — still used for admin contact notifications
   until a contact template is created in the new SwiftGlobal account */
const LEGACY_EMAIL_CONFIG = {
  publicKey:       "TtNp08mJHpnvCjPew",
  serviceId:       "service_jasd42a",
  templateContact: "template_kadcmca",
};

const ADMIN_EMAILS = ["amiridirisu@gmail.com", "info@swiftglobalogistics.com"];

/* ---------- LEAD SCORING SYSTEM ---------- */
function calculateLeadScore(data) {
  let score = 0;
  
  // Company name indicates business lead
  if (data.companyName && data.companyName.trim().length > 0) {
    score += 10;
  }
  
  // Industry shows legitimate business
  if (data.industry && data.industry !== "") {
    score += 5;
  }
  
  // Shipping volume - higher volume = higher score
  const volumeScores = {
    "1-10": 5,
    "11-50": 15,
    "51-100": 25,
    "100+": 35
  };
  if (data.shippingVolume && volumeScores[data.shippingVolume]) {
    score += volumeScores[data.shippingVolume];
  }
  
  // Urgency - immediate needs get higher score
  const urgencyScores = {
    "immediate": 20,
    "soon": 15,
    "planning": 10,
    "future": 5
  };
  if (data.urgency && urgencyScores[data.urgency]) {
    score += urgencyScores[data.urgency];
  }
  
  // Budget range - higher budget = higher score
  const budgetScores = {
    "under-1k": 5,
    "1k-5k": 10,
    "5k-10k": 15,
    "10k-25k": 20,
    "25k-50k": 25,
    "50k+": 30
  };
  if (data.budget && budgetScores[data.budget]) {
    score += budgetScores[data.budget];
  }
  
  // Premium quote request indicates serious interest
  if (data.premiumQuote === true) {
    score += 20;
  }
  
  // Phone number provided (better contactability)
  if (data.phone && data.phone.trim().length > 0) {
    score += 5;
  }
  
  return Math.min(score, 100); // Cap at 100
}

function getLeadQuality(score) {
  if (score >= 60) return "Hot";
  if (score >= 40) return "Warm";
  if (score >= 20) return "Cold";
  return "Low";
}

/* ---------- SECURITY: RATE LIMITING ---------- */
let formTimestamps = [];
const MAX_FORM_SUBMISSIONS_PER_HOUR = 5;

(function initEmailJS() {
  if (typeof emailjs !== "undefined") {
    emailjs.init(EMAIL_CONFIG.publicKey);
  }
})();

/* ---------- FORM INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (validateForm()) submitForm();
  });
});

/* ---------- VALIDATE ---------- */
function validateForm() {
  let valid = true;

  const fields = [
    { id: "firstName", errorId: "firstNameError", msg: "Please enter your first name." },
    { id: "lastName",  errorId: "lastNameError",  msg: "Please enter your last name."  },
    { id: "subject",   errorId: "subjectError",   msg: "Please enter a subject."       },
    { id: "message",   errorId: "messageError",   msg: "Please enter your message."    },
  ];

  fields.forEach(f => {
    const el  = document.getElementById(f.id);
    const err = document.getElementById(f.errorId);
    if (!el || !err) return;
    if (!el.value.trim()) {
      err.textContent      = f.msg;
      el.style.borderColor = "var(--error)";
      valid = false;
    } else {
      err.textContent      = "";
      el.style.borderColor = "var(--success)";
    }
  });

  const emailEl  = document.getElementById("email");
  const emailErr = document.getElementById("emailError");
  if (emailEl && emailErr) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(emailEl.value.trim())) {
      emailErr.textContent      = "Please enter a valid email address.";
      emailEl.style.borderColor = "var(--error)";
      valid = false;
    } else {
      emailErr.textContent      = "";
      emailEl.style.borderColor = "var(--success)";
    }
  }

  return valid;
}

/* ---------- SECURITY: RATE LIMITING CHECK ---------- */
function checkFormRateLimit() {
  const now = Date.now();
  const oneHourAgo = now - 3600000;

  // Remove timestamps older than 1 hour
  formTimestamps = formTimestamps.filter(ts => ts > oneHourAgo);

  // Check if user exceeded rate limit
  if (formTimestamps.length >= MAX_FORM_SUBMISSIONS_PER_HOUR) {
    return false;
  }

  // Add current timestamp
  formTimestamps.push(now);
  return true;
}

/* ---------- SECURITY: MESSAGE VALIDATION ---------- */
function validateFormData(data) {
  // Check message length
  if (data.message.length > 2000) {
    return { valid: false, error: "Message too long. Please keep it under 2000 characters." };
  }

  // Check for repeated characters (spam pattern)
  const repeatedCharPattern = /(.)\1{15,}/;
  if (repeatedCharPattern.test(data.message + data.subject)) {
    return { valid: false, error: "Invalid message format detected." };
  }

  // Check for non-English characters (optional - remove if you want to allow other languages)
  const nonEnglishPattern = /[\u0600-\u06FF\u0750-\u077F\u0590-\u05FF\u0400-\u04FF]/;
  if (nonEnglishPattern.test(data.message + data.subject)) {
    return { valid: false, error: "Please use English characters only." };
  }

  // Check for suspicious patterns (excessive URLs, etc.)
  const urlPattern = /(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/gi;
  const urlMatches = (data.message + data.subject).match(urlPattern);
  if (urlMatches && urlMatches.length > 3) {
    return { valid: false, error: "Too many URLs in your message. Please contact us directly." };
  }

  return { valid: true };
}

/* ---------- SUBMIT ---------- */
async function submitForm() {
  const btn    = document.getElementById("submitBtn");
  btn.disabled = true;
  btn.innerHTML = '<i class="fa fa-circle-notch fa-spin"></i> Sending...';

  const data = {
    firstName:     document.getElementById("firstName")?.value.trim() || "",
    lastName:      document.getElementById("lastName")?.value.trim()  || "",
    email:         document.getElementById("email")?.value.trim()     || "",
    phone:         document.getElementById("phone")?.value.trim()     || "—",
    service:       document.getElementById("service")?.value          || "",
    subject:       document.getElementById("subject")?.value.trim()   || "",
    message:       document.getElementById("message")?.value.trim()   || "",
    // Business qualification fields
    companyName:   document.getElementById("companyName")?.value.trim()   || "",
    industry:      document.getElementById("industry")?.value            || "",
    shippingVolume: document.getElementById("shippingVolume")?.value     || "",
    urgency:       document.getElementById("urgency")?.value            || "",
    budget:        document.getElementById("budget")?.value             || "",
    premiumQuote:  document.getElementById("premiumQuote")?.checked      || false,
  };
  
  // Calculate lead score
  const leadScore = calculateLeadScore(data);
  const leadQuality = getLeadQuality(leadScore);
  data.leadScore = leadScore;
  data.leadQuality = leadQuality;

  /* SECURITY: Rate limiting check */
  if (!checkFormRateLimit()) {
    alert("You've submitted too many forms recently. Please wait before trying again.");
    btn.disabled = false;
    btn.innerHTML = '<i class="fa fa-paper-plane"></i> Send Message';
    return;
  }

  /* SECURITY: Message validation */
  const validation = validateFormData(data);
  if (!validation.valid) {
    alert(validation.error);
    btn.disabled = false;
    btn.innerHTML = '<i class="fa fa-paper-plane"></i> Send Message';
    return;
  }

  const fromName = `${data.firstName} ${data.lastName}`.trim();

  try {
    /* STEP 1: Save to Firestore via bridge set by HTML module script */
    if (typeof window.__sgAddMessage === "function") {
      await window.__sgAddMessage(data);
      console.log("[SwiftGlobal] Message saved to Firestore ✅");
    } else {
      /* Fallback: localStorage so message isn't lost */
      console.warn("[SwiftGlobal] Firebase not ready — saving to localStorage");
      const existing = JSON.parse(localStorage.getItem("swiftglobal_messages") || "[]");
      existing.unshift({
        ...data,
        id:   Date.now().toString(),
        read: false,
        date: new Date().toISOString(),
      });
      localStorage.setItem("swiftglobal_messages", JSON.stringify(existing));
    }

    /* STEP 2: Send emails */
    if (typeof emailjs !== "undefined") {
      for (const adminEmail of ADMIN_EMAILS) {
        await emailjs.send(LEGACY_EMAIL_CONFIG.serviceId, LEGACY_EMAIL_CONFIG.templateContact, {
          from_name:     fromName,
          from_email:    data.email,
          phone:         data.phone,
          service:       data.service || "Not specified",
          subject:       data.subject,
          message:       data.message,
          company_name:  data.companyName || "Not provided",
          industry:      data.industry || "Not provided",
          shipping_vol:  data.shippingVolume || "Not provided",
          urgency:       data.urgency || "Not provided",
          budget:        data.budget || "Not provided",
          premium_quote: data.premiumQuote ? "Yes" : "No",
          lead_score:    leadScore.toString(),
          lead_quality:  leadQuality,
          to_email:      adminEmail,
        }, { publicKey: LEGACY_EMAIL_CONFIG.publicKey });
      }
      /* STEP 3: Auto-reply to sender */
      await emailjs.send(EMAIL_CONFIG.serviceId, EMAIL_CONFIG.templateReply, {
        from_name:     fromName,
        from_email:    data.email,
        service:       data.service || "Not specified",
        subject:       data.subject,
        premium_quote: data.premiumQuote ? "Yes" : "No",
      });
    }

    showSuccess();
  } catch (err) {
    console.error("[SwiftGlobal] Form submit error:", err);
    showSuccess(); /* Message is saved — don't show error to user */
  }

  btn.disabled  = false;
  btn.innerHTML = '<i class="fa fa-paper-plane"></i> Send Message';
}

/* ---------- SHOW SUCCESS ---------- */
function showSuccess() {
  const form    = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  const premiumQuote = document.getElementById("premiumQuote")?.checked;
  
  // Customize success message based on premium quote request
  if (success) {
    if (premiumQuote) {
      success.innerHTML = '<i class="fa fa-circle-check"></i> <strong>Premium Quote Requested!</strong> Our dedicated specialist will prioritize your request and provide a detailed analysis within 12 hours.';
    } else {
      success.innerHTML = '<i class="fa fa-circle-check"></i> Thank you! Your message has been sent. We\'ll get back to you within 24 hours.';
    }
    success.style.display = "flex";
  }
  
  if (form) {
    form.reset();
    form.querySelectorAll("input, textarea, select").forEach(f => {
      f.style.borderColor = "";
    });
  }
  setTimeout(() => {
    if (success) success.style.display = "none";
  }, 5000);
}