# 🤝 გუნდური მუშაობის წესები (Contributing Guidelines)

ამ პროექტში ვიყენებთ **Feature Branch Workflow**-ს. ყველა დეველოპერი ვალდებულია დაიცვას ქვემოთ მოცემული წესები.

---

## 1. Branch Naming Convention
მთავარ `main` ბრენჩზე პირდაპირი ცვლილებების შეტანა (Push) აკრძალულია. ყოველი ახალი დავალებისთვის იქმნება ცალკე ბრენჩი `main`-იდან:

* ახალი ფუნქციონალი: `feature/<ფუნქციონალის-სახელი>` (მაგ: `feature/home-search`, `feature/car-listing`)
* ხარვეზის გასწორება: `fix/<ხარვეზის-აღწერა>` (მაგ: `fix/navbar-link`)
* ტესტების დამატება: `test/<ტესტის-აღწერა>` (მაგ: `test/checkout-flow`)

---

## 2. Commit Message Convention
Commit შეტყობინებები უნდა იყოს მოკლე, ინგლისურ ენაზე და აღწერდეს კონკრეტულ ცვლილებას:

* `feat: ...` — ახალი ფუნქციონალის დამატება (მაგ: `feat: add car filter sidebar`)
* `fix: ...` — შეცდომის გასწორება (მაგ: `fix: resolve broken link in footer`)
* `style: ...` — CSS/დიზაინის ცვლილება (მაგ: `style: update card responsive grid`)
* `test: ...` — ტესტების დამატება/განახლება (მაგ: `test: add navigation tests for details page`)
* `docs: ...` — დოკუმენტაციის განახლება (მაგ: `docs: update README instructions`)

---

## 3. სამუშაო პროცესი (Workflow)
1. აიღეთ დავალება **GitHub Issues**-იდან.
2. განაახლეთ ლოკალური `main` ბრენჩი (`git pull origin main`) და შექმენით ახალი `feature/...` ბრენჩი.
3. დაწერეთ კოდი და ლოკალურად შეამოწმეთ ლინტერები (`npm run lint:html`, `npm run lint:css`) და ტესტები (`npm test`).
4. გააკეთეთ Commit და Push თქვენს ბრენჩზე (`git push origin feature/...`).
5. გახსენით **Pull Request (PR)** `main` ბრენჩის მიმართულებით და შეავსეთ PR შაბლონი.

---

## 4. Code Review და Merge-ის პირობები
* Pull Request-ის გაერთიანება (`Merge`) დასაშვებია მხოლოდ მაშინ, თუ:
  1. **GitHub Actions CI Pipeline**-ის ყველა შემოწმება (HTML Validation, CSS Lint, Links Check, Playwright Tests) წარმატებით (მწვანედ) დასრულდა.
  2. **Lead Developer**-მა ჩაატარა Code Review და დაადასტურა (Approve) ცვლილებები.
* Merge-ის შემდეგ გამოყენებული Feature Branch იშლება.
