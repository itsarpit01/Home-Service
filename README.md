# 🏠 Home Services - Professional Home Service Solutions

🌐 Website: https://home-service-tau-jet.vercel.app/

A multi-page website for connecting customers with verified home service professionals.

---

## 📁 Project Structure

```
home service/
├── index.html              # Homepage
├── about.html              # About page
├── services.html           # Services listing with filter
├── contact.html            # Contact form
├── providers.html          # Service providers
├── pricing.html            # Pricing plans
├── blog.html               # Blog page
├── dashboard.html          # User dashboard
├── booking.html            # Booking page
├── faq.html                # FAQ page
├── provider-details.html   # Provider detail page
├── service-details.html    # Service detail page
├── testimonials.html       # Testimonials page
├── css/
│   └── style.css           # Main stylesheet
├── js/
│   ├── script.js           # Main JavaScript
│   └── chatbot.js          # Chatbot functionality
└── images/
    ├── Rakesh.png          # Plumbing professional
    ├── Sourav.png          # Electrical professional
    └── Arjun.png           # Painting professional
```

---

## 🚀 How to Run

### Option 1 — VS Code Live Server (Recommended)
1. Open the `home service` folder in **VS Code**
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**
4. Browser opens at `http://127.0.0.1:5500`

### Option 2 — Python Server
1. Open Command Prompt inside the `home service` folder
2. Run: `python -m http.server 8000`
3. Open browser → go to `http://localhost:8000`

> ⚠️ Do NOT open HTML files by double-clicking — images and scripts may not load correctly due to browser security restrictions on local file paths.

---

## 🛠️ Features

- **Homepage** — Hero section, service search, popular services, how it works, testimonials, statistics
- **Services Page** — Filter by category dropdown, service cards grid
- **Contact Page** — Contact form with custom dropdown, office info, map placeholder, FAQ accordion
- **Providers Page** — Verified professional listings with ratings
- **Dashboard** — User bookings and account management
- **Chatbot** — Floating chat support widget on all pages
- **Responsive Design** — Works on mobile, tablet, and desktop

---

## 🖼️ Images

All images must be placed inside the `images/` folder with these exact filenames:

| File | Used For |
|------|----------|
| `Rakesh.png` | Plumbing service & Rakesh Kumar profile |
| `Sourav.png` | Electrical service & Sourav Singh profile |
| `Arjun.png` | Painting service & Arjun Sharma profile |

> ⚠️ Filenames are case-sensitive. `rakesh.png` ≠ `Rakesh.png`

---

## ⚙️ Known Issues & Fixes

### 1. Images Not Showing
**Cause:** Wrong file paths or double extensions (e.g. `Rakesh.png.png`)

**Fix:**
- Rename files to remove double extension: `Rakesh.png.png` → `Rakesh.png`
- Make sure `images/` folder is in the same directory as `index.html`
- Use relative paths in HTML: `images/Rakesh.png` ✅ not `C:\Users\...\Rakesh.png` ❌

---

### 2. Contact Page Dropdown Overflow
**Cause:** Native browser `<select>` dropdown popups cannot be styled with CSS — they render using the OS/browser's own UI.

**Fix:** Replace the native `<select>` with a custom HTML + JS dropdown component.

Add this CSS inside the `<style>` block in `contact.html`:
```css
.custom-select { position: relative; width: 100%; }
.custom-select-trigger {
    width: 100%; min-height: 50px; font-size: 1.1rem;
    padding: var(--spacing-sm) var(--spacing-md);
    border: 1px solid var(--border-color); border-radius: 5px;
    background: white; display: flex; justify-content: space-between;
    align-items: center; cursor: pointer; text-align: left;
    font-family: inherit; color: #333; box-sizing: border-box;
}
.custom-select-trigger:focus,
.custom-select.open .custom-select-trigger {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1);
}
.custom-select-options {
    display: none; position: absolute; top: 100%; left: 0;
    width: 100%; background: white;
    border: 1px solid var(--border-color); border-radius: 5px;
    margin-top: 4px; max-height: 240px; overflow-y: auto;
    list-style: none; padding: 0; z-index: 50;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
.custom-select.open .custom-select-options { display: block; }
.custom-select-options li { padding: var(--spacing-sm) var(--spacing-md); cursor: pointer; font-size: 1rem; }
.custom-select-options li:hover { background: var(--light-color); color: var(--primary-color); }
```

Replace the `<select>` HTML with:
```html
<div class="custom-select" id="subjectCustomSelect">
    <button type="button" class="custom-select-trigger" id="subjectTrigger">
        <span id="subjectSelectedText">Select a subject</span>
        <span>▾</span>
    </button>
    <ul class="custom-select-options" id="subjectOptions">
        <li data-value="">Select a subject</li>
        <li data-value="booking">Booking Issue</li>
        <li data-value="service">Service Quality</li>
        <li data-value="billing">Billing Question</li>
        <li data-value="feedback">Feedback</li>
        <li data-value="other">Other</li>
    </ul>
    <input type="hidden" id="subject" required>
</div>
```

---

## 📞 Contact Info (Demo)

| Type | Details |
|------|---------|
| Phone | 1-800-HOME-SVC |
| Email | support@homeservices.com |
| Emergency | 1-800-EMERGENCY |
| Hours | Mon–Fri 9AM–8PM, Sat 9AM–5PM, Emergency 24/7 |

---

## 🎨 Design

- **Primary Color:** `#FF6B35` (Orange)
- **Secondary Color:** `#004E89` (Dark Blue)
- **Accent Color:** `#F7931E` (Amber)
- **Font:** CSS variable `--font-primary`
- **Responsive Breakpoints:** 768px (tablet), 480px (mobile)

---

## 📝 Credits

Built by Arpit Thakur  
© 2026 Home Services. All rights reserved.
