# Carewell appointment booking demo

A mobile-friendly, static hospital appointment booking interface. It runs in a modern browser and does not require a build step, server-side code, or account setup.

## Run locally

From this folder, run:

```powershell
py -m http.server 8000 --bind 0.0.0.0
```

Open `http://localhost:8000` on your computer. To try it from a phone on the same Wi-Fi, open `http://<your-computer-local-IP>:8000` on the phone and allow the server through your local firewall if prompted.

## Put it on the internet

Publish this folder as a static site using a host such as GitHub Pages, Netlify, or Cloudflare Pages. No build command is needed; set the published directory to the project root. The host provides a public HTTPS address that can be opened from mobile devices over the internet.

## Demo behavior and limitations

- The specialty selector includes all 21 requested services, each with a description and three sample doctors.
- Patients can choose any of the next seven dates and an available time, then enter their name, age, and phone number.
- Patient details are validated in the browser. The demo stores submitted bookings only in that browser's `localStorage` under `carewell-demo-requests` and shows an on-page green-check success message.
- It does not send appointment details to a hospital, reserve a real slot, or provide a real appointment confirmation. Connect a secure backend and the hospital's scheduling system before using it for patient bookings. Do not collect real patient health information with this demo.
- The doctor photo and typefaces load from Unsplash and Google Fonts. The booking interface itself is static; no credentials or third-party API integration are required.
- Carewell, the phone number, and the listed doctors are demonstration content. Replace them with the hospital's approved branding, contact details, clinician roster, and real availability before publishing.