# পোর্টফোলিওকে আলাদা করে তোলার plan

মূল ভাবনা: বেশিরভাগ পোর্টফোলিও **বলে** "আমি ML পারি"। আপনারটা **করে দেখাবে**।

## ধাপ ১: ব্রাউজারেই আপনার model চালানো (সবচেয়ে বড় পার্থক্য)
- BreastMNIST model-কে ONNX-এ export করে `onnxruntime-web` দিয়ে visitor-এর ব্রাউজারে চালানো।
- Visitor একটা sample ultrasound ছবি বেছে নেবে, prediction আর confidence দেখবে, পরে Grad-CAM heatmap।
- কোনো server খরচ নেই। পাশে পরিষ্কার লেখা থাকবে: research demo, রোগ নির্ণয়ের জন্য নয়।
- আপনার কাছ থেকে লাগবে: trained weights আর preprocessing code।

## ধাপ ২: প্রতিটা বড় project-এর case study পাতা
- সমস্যা → পদ্ধতি → ফলাফল → কী শিখলেন, সাথে একটা architecture diagram।
- শুরু করুন ৩টা দিয়ে: Noor Drive, BreastMNIST, XAI-MedCrossNet++।
- লাগবে: আসল ফলাফলের সংখ্যা আর ছবি। বানানো কিছু বসবে না।

## ধাপ ৩: Research পাতা
- প্রতিটা paper-এর status, এক লাইনের সারাংশ, code link, আর publish হলে DOI ও "Copy BibTeX"।

## ধাপ ৪: ছোট কিন্তু মনে থাকার মতো জিনিস
- `Ctrl+K` command menu: যেকোনো section, CV বা project-এ এক ধাপে যাওয়া।
- AI chat উত্তর দেওয়ার সাথে সংশ্লিষ্ট project-এ নিয়ে যাবে।

## ধাপ ৫: গতি আর প্রমাণ
- 3D অংশের JavaScript বড় (প্রায় 242 KB gzip)। ওটা পাতা load হওয়ার পরে আনা, বা হালকা করা।
- Live site-এ Lighthouse চালিয়ে আগে-পরে মাপা।

## ক্রম
১ → ২ → ৩, এরপর ৪ আর ৫। শুধু একটা করলে ধাপ ১ করুন।
