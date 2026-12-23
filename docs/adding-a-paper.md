# নতুন paper যোগ করা

`frontend/src/data/research.js` ফাইলের `papers` list-এ একটা নতুন entry দিন। যেকোনো জায়গায় দিলেই হবে, `acceptedOn` আর `year` দেখে নতুনটা নিজে থেকেই উপরে যায়। Home পাতায় সবচেয়ে নতুন চারটা দেখায়, Research পাতায় সবগুলো।

কোনো জরুরি field বাদ পড়লে, key দুইবার হলে, ছবি বা case study না পাওয়া গেলে `npm run build` থেমে গিয়ে বলে দেবে কী ঠিক করতে হবে। তখন live সাইট আগের মতোই থাকে।

```js
{
  key: "abdullah2027topic",            // অনন্য নাম, BibTeX-এও যায়
  series: "IEEE XYZ 2027",             // ছোট নাম; filter আর badge এটা থেকে
  year: 2027,
  shortTitle: "Topic paper",           // "Latest" তালিকার লেখা
  acceptedOn: "2027-03-15",            // না দিলে "Latest"-এ আসবে না
  status: "Accepted (March 15, 2027)", // "Under review" হলে accepted সংখ্যায় গোনা হবে না
  title: "Full paper title",
  authors: "Sheikh Noor Abdullah, Second Author",  // paper-এর ক্রমে, comma দিয়ে
  venue: "IEEE XYZ 2027",
  booktitle: "Full conference name (XYZ 2027)",    // journal paper হলে এর বদলে journal: "..."
  type: "Full Research Paper",
  summary: "এক লাইনে কী করা হয়েছে।",

  // নিচেরগুলো ঐচ্ছিক, থাকলে তবেই দিন
  metric: { value: "0.900", label: "ROC-AUC" },
  image: "/images/case-studies/topic-site.webp",
  code: "https://github.com/...",
  demo: "https://...",                 // যে কেউ login ছাড়া চালাতে পারলে তবেই
  demoTitle: "Topic predictor",        // দিলে "Try My Work"-এ আসবে (image লাগবে)
  demoText: "Demo-তে কী করা যায়।",
  caseStudy: "topic",                  // caseStudies.js-এ একই নামের entry থাকলে
}
```

## Conference নাকি Journal

- **Conference paper:** `booktitle` দিন।
- **Journal paper:** `booktitle`-এর বদলে `journal` দিন, যেমন `journal: "IEEE Access"`। `series`-এ journal-এর ছোট নাম আর `venue`-তে পুরো নাম দিন।

দুই ধরনের paper থাকলেই Research পাতায় "Journal" আর "Conference" tab আসবে, আর CV-তে আলাদা দুটো তালিকা হবে।

তারপর `frontend` folder থেকে:

```bash
npm run cv
```

```bash
npm run build
```

CV এখন এক পাতার। আরও paper যোগ করলে কিছু কাটা যাবে না, দ্বিতীয় পাতায় চলে যাবে, আর `npm run cv` সেটা জানিয়ে দেবে। এক পাতায় রাখতে চাইলে `portfolioData.js`-এর `cv.maxProjects` কমান।

Case study পাতা চাইলে `frontend/src/data/caseStudies.js`-এ entry দিন। `project`-এর মান `portfolioData.js`-এর `featuredProjects`-এর কোনো title-এর সাথে হুবহু মিলতে হবে।
