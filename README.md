# INAATH Static Site

Ένα απλό, σύγχρονο static website (HTML/CSS/JS) για γρήγορη εκκίνηση.

## Δομή

- `index.html` — Αρχική σελίδα
- `about.html` — Σελίδα σχετικά
- `contact.html` — Φόρμα επικοινωνίας (client-side demo)
- `assets/css/styles.css` — Στυλ
- `assets/js/main.js` — Βασική αλληλεπίδραση (nav toggle, μήνυμα φόρμας)
- `assets/img/` — Εικόνες (προσθέστε τις δικές σας)

## Τοπική προβολή

Μπορείτε να ανοίξετε τα `.html` απευθείας σε browser ή να τρέξετε έναν ελαφρύ server:

### Επιλογή A: Python http.server

1. Ανοίξτε το φάκελο στο terminal.
2. Τρέξτε:
   ```powershell
   Push-Location "d:\Apps\INAATH site"
   python -m http.server 8000
   ```
3. Ανοίξτε: http://localhost:8000

### Επιλογή B: Χωρίς server

Ανοίξτε απλά το `index.html` με διπλό κλικ, αλλά ορισμένες λειτουργίες (σχετικές διαδρομές) είναι καλύτερες μέσω server.

## Προσαρμογή

- Επεξεργαστείτε το περιεχόμενο στα `.html`.
- Τροποποιήστε χρώματα/μέτρα στο `assets/css/styles.css` (μεταβλητές CSS στο `:root`).
- Προσθέστε/αφαιρέστε συνδέσμους πλοήγησης στο header.

## Επόμενα βήματα

- Προσθήκη νέων ενοτήτων/σελίδων
- Ενσωμάτωση πραγματικής φόρμας (backend ή υπηρεσία φόρμας)
- Ανάπτυξη σε GitHub Pages, Netlify ή σε δικό σας server
