# NERV — editorial underground landing

Static one-page website. No build step or database required.

## Files
- index.html — page content and semantic structure
- styles.css — visual system, responsive layout, textures and motion
- script.js — navigation, scroll progress, cursor, parallax, reveal animations and form handling

## Before publishing
1. Confirm service descriptions and replace provisional price labels with the approved price list.
2. Add real contact details.
3. Connect the request form by setting FORM_ENDPOINT in script.js to a real form endpoint, or implement a secure backend. The form intentionally does not fake successful delivery.
4. Add a privacy policy and link it from the consent text.
5. Test mobile layout and form delivery.

## Database
A static landing page does not need a database. A form provider can deliver requests to email. Add Supabase/backend only if you need an admin panel, customer records, statuses or other persistent workflows.

## Local preview
Open index.html or run `python -m http.server 8000`.
