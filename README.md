# Label Check · فاحص المكونات

**[Open Label Check](https://bodz831.github.io/label-check-/)**

Label Check looks for your food allergies in a product's ingredients. Scan the barcode, photograph the ingredient list, or type it, in English or Arabic. It answers **Safe** or **Risky** and shows the words it found.

يبحث فاحص المكونات عن حساسياتك بين مكونات الطعام. امسح الباركود أو صوّر قائمة المكونات أو اكتبها، بالعربية أو الإنجليزية، وستظهر لك النتيجة: **آمن** أو **خطر**، مع الكلمات التي وجدها.

> Safe means that no chosen allergy was found in the list that was checked. It is not a guarantee. Always read the pack too.

## What it does

- **18 allergies, and your own.** Peanuts, tree nuts, milk, gluten, shellfish, soy, egg, fish, sesame, mustard, celery, sulphites, corn, coconut, fava beans, strawberry, kiwi and banana, plus any word you add.
- **Hidden names.** Casein is milk, tahini is sesame, and E223 is a sulphite. Cocoa butter isn't counted as milk.
- **Warnings and spelling.** It understands "may contain", "free from" and many spelling mistakes, in both languages.
- **An allergy card** in Arabic and English to show a waiter or a cook.
- **An assistant** that answers food questions and uses the site for you. It never says that a food is safe.
- **Works as an app.** It can be installed, and it checks typed ingredients without internet.

## Where the ingredients come from

1. Open Food Facts, USDA FoodData Central and the team's own product list, by barcode.
2. If none has a list, an AI helper looks for the product's list on the web.
3. A photo of the pack, read by AI or by your own device.

The checking itself is done by plain rules in the page. The AI only finds or reads lists.

## Privacy

Your allergies and history stay in your browser unless you choose to sign in. Your saved allergies are never sent to the AI. A photo is sent to be read only if you choose the AI reader.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole site: design, checking rules, camera and assistant |
| `service-worker.js`, `manifest.webmanifest`, `icons/` | Installing and offline use |
| `fonts/` | Geist and IBM Plex Sans Arabic |
| `helper/worker.js` | The Cloudflare Worker that keeps the keys private and talks to the AI services |

To try it on your computer, run `python3 -m http.server` in this folder and open `http://localhost:8000`. The AI helper only answers the published site.

## Credits

Food data: [Open Food Facts](https://world.openfoodfacts.org) (ODbL) and [USDA FoodData Central](https://fdc.nal.usda.gov) (CC0). Code: [ZXing for JS](https://github.com/zxing-js/library) (MIT), [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache-2.0) and [supabase-js](https://github.com/supabase/supabase-js) (MIT). Fonts: [Geist](https://github.com/vercel/geist-font) and [IBM Plex Sans Arabic](https://github.com/IBM/plex) (OFL). The AI models are listed on the site, under Profile.
