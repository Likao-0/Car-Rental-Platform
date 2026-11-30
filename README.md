# Car-Rental-Platform
გუნდური Git და CI/CD პროექტი

---

## 🛠️ Tech Stack & Tools
* **Markup & Styling:** HTML5, CSS3
* **Logic:** JavaScript (Vanilla)
* **Version Control:** Git & GitHub (Feature Branch Workflow, Branch Protection)
* **CI/CD Automation:** GitHub Actions
* **Code Quality & Testing:** 
  * [HTML-Validate](https://html-validate.org/) — HTML სინტაქსისა და სემანტიკის შემოწმება
  * [Stylelint](https://stylelint.io/) — CSS სტილისა და სინტაქსის კონტროლი
  * [Playwright](https://playwright.dev/) — ბრაუზერული ნავიგაციისა და რეგრესიული ტესტები

---

## 👥 Team Roles & Responsibilities
* **Lead Developer:** ინფრასტრუქტურის გამართვა, CI pipeline-ის კონფიგურაცია, Branch Protection წესები და Code Review.
* **Developer 1:** Home Page და მანქანის ძებნის ფორმა.
* **Developer 2:** Car Listing / Category და ფილტრები.
* **Developer 3:** Car Details გვერდი.
* **Developer 4:** Checkout / Payment გვერდი.

---

## 📂 Project Structure
```text
car-rental-platform/
├── index.html
├── listing.html          # (ან შესაბამისი გვერდები)
├── details.html
├── checkout.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── tests/
│   └── navigation.spec.js # Playwright ტესტები
├── .github/
│   ├── workflows/
│   │   └── ci.yml        # GitHub Actions CI Pipeline
│   └── PULL_REQUEST_TEMPLATE.md
├── .htmlvalidate.json
├── stylelint.config.js
└── package.json
