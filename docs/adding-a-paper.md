# নতুন paper যোগ করা

`frontend/src/data/research.js` ফাইলের `research` list-এ একটা নতুন entry দিন। সবচেয়ে নতুন বা সবচেয়ে গুরুত্বপূর্ণটা উপরে রাখুন।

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
  booktitle: "Full conference name (XYZ 2027)",    // BibTeX-এর জন্য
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

তারপর `frontend` folder থেকে:

```bash
npm run cv
```

```bash
npm run build
```

CV এক পাতার। অনেক paper হলে দ্বিতীয় পাতায় চলে যেতে পারে, তাই `npm run cv`-এর পর পাতার সংখ্যা দেখে নিন।

Case study পাতা চাইলে `frontend/src/data/caseStudies.js`-এ entry দিন। `project`-এর মান `portfolioData.js`-এর `featuredProjects`-এর কোনো title-এর সাথে হুবহু মিলতে হবে।
