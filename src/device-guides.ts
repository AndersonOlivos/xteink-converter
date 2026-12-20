import type { Lang } from "./lang";
import { devices } from "./image";
const tips: Record<Lang, string> = {
  es: "¿Qué tamaño y formato necesita el fondo?|Una foto vertical de 1200 × 2000 píxeles tiene la misma proporción que el X4. Para una foto de móvil de 9:16, Rellenar recorta un poco arriba y abajo. Baja el zoom si se pierde parte de la cabeza.|Una foto de 1200 × 1800 encaja en el X3 sin recorte. Si reutilizas un fondo del X4, tendrás que recortar parte de la altura o dejar márgenes laterales. Vuelve a la imagen original para conservar el detalle.|Prueba un BMP con un marco fino antes de convertir una colección. Si no ves las cuatro esquinas al bloquear el Pro, revisa la escala y el manual de tu versión. Sal del modo USB antes de buscar la imagen en el lector.|El Classic también se conoce como X4 V2. Descomprime el ZIP en el ordenador y copia primero un solo BMP a la microSD. Si no aparece como opción de fondo, consulta el manual del Classic en la app XTEINK antes de preparar el resto.|¿Cómo evitar que se corte la imagen?|¿Qué tramado funciona mejor?|Usar este modelo",
  en: "What size and format should my wallpaper be?|A 1200 × 2000 portrait matches the X4 screen shape. Fill trims a little from the top and bottom of a 9:16 phone photo. Zoom out if the crop cuts off the top of a face.|A 1200 × 1800 portrait fits the X3 without cropping. Reusing an X4 wallpaper means trimming its height or leaving space on the sides. Start with the original photo to keep fine details.|Try a BMP with a thin border before converting a collection. If any corner disappears on the Pro sleep screen, check scaling and your firmware manual. Exit USB mode before looking for the file on the reader.|The Classic is also called the X4 V2. Unzip the batch on your computer and copy one BMP to the microSD first. If you cannot select it as wallpaper, check the Classic manual in the XTEINK app before processing the rest.|How do I keep the whole picture?|Which dithering method should I use?|Use this model",
  fr: "Quel format et quelle taille choisir ?|Une photo de 1200 × 2000 convient au X4. Sur une photo 9:16, le remplissage rogne le haut et le bas.|Une photo de 1200 × 1800 convient au X3. Un fond X4 ajusté laisse des marges latérales. Repartez de la photo originale.|Testez un BMP avec une bordure pour contrôler les quatre coins sur le Pro. Quittez le mode USB avant de chercher le fichier.|Le Classic est aussi appelé X4 V2. Décompressez le ZIP et testez un BMP sur microSD avant de copier le reste.|Comment garder toute la photo ?|Quel tramage choisir ?|Utiliser ce modèle",
  pt: "Qual o tamanho e o formato do fundo?|Uma foto de 1200 × 2000 cabe no X4. Preencher corta as extremidades superior e inferior de fotos 9:16.|Uma foto de 1200 × 1800 cabe no X3. Ajustar um fundo do X4 deixa margens laterais. Use a foto original.|Teste um BMP com borda para verificar os quatro cantos no Pro. Saia do modo USB antes de procurar o arquivo.|O Classic também se chama X4 V2. Extraia o ZIP e teste um BMP no microSD antes de copiar o restante.|Como preservar a foto inteira?|Qual pontilhado usar?|Usar este modelo",
  zh: "壁纸需要什么尺寸和格式？|1200 × 2000 的竖图适合 X4。填充 9:16 手机照片时会裁去少量上下边缘。|1200 × 1800 的照片适合 X3。适应模式下，X4 壁纸两侧会留白。建议用原图重新转换。|先在 Pro 上用带边框的 BMP 检查四角，退出 USB 模式再查找文件。|Classic 也称为 X4 V2。先解压 ZIP 并将一张 BMP 复制到 microSD 测试，再复制其他图片。|如何保留完整照片？|选择哪种抖动算法？|使用此型号",
  id: "Ukuran dan format wallpaper?|Foto 1200 × 2000 pas untuk X4. Mode Isi memotong bagian atas dan bawah foto 9:16.|Foto 1200 × 1800 pas untuk X3. Wallpaper X4 menyisakan tepi samping saat disesuaikan. Pakai foto asli.|Uji BMP berbingkai untuk memeriksa sudut Pro. Keluar dari mode USB sebelum mencari berkas.|Classic juga disebut X4 V2. Ekstrak ZIP dan uji satu BMP di microSD lebih dulu.|Bagaimana menjaga foto utuh?|Pilih dithering apa?|Pakai model ini",
  ar: "ما حجم الخلفية وصيغتها؟|صورة 1200 × 2000 تناسب X4. يقتطع الملء أعلى وأسفل صورة 9:16.|صورة 1200 × 1800 تناسب X3. احتواء خلفية X4 يترك هوامش جانبية. استخدم الأصل.|اختبر الزوايا في Pro بصورة BMP بإطار. اخرج من وضع USB قبل البحث عن الملف.|يسمى Classic أيضاً X4 V2. فك ضغط ZIP وجرّب ملف BMP واحداً على microSD أولاً.|كيف أحافظ على كامل الصورة؟|أي تنقيط أختار؟|اختر هذا الطراز",
  ur: "وال پیپر کا سائز اور فارمیٹ کیا ہو؟|1200 × 2000 کی تصویر X4 پر پوری آتی ہے۔ بھرنے سے 9:16 تصویر اوپر اور نیچے کٹتی ہے۔|1200 × 1800 تصویر X3 پر درست ہے۔ X4 وال پیپر فٹ کرنے پر اطراف خالی رہتے ہیں۔ اصل تصویر لیں۔|Pro پر فریم والی BMP سے کونے دیکھیں۔ فائل تلاش کرنے سے پہلے USB موڈ بند کریں۔|Classic کو X4 V2 بھی کہتے ہیں۔ ZIP کھول کر پہلے ایک BMP کو microSD پر آزمائیں۔|پوری تصویر کیسے رکھیں؟|کون سی ڈتھرنگ؟|یہ ماڈل چنیں",
  hi: "वॉलपेपर का आकार और फ़ॉर्मैट क्या हो?|1200 × 2000 की फ़ोटो X4 पर फ़िट है। भरने पर 9:16 फ़ोटो ऊपर और नीचे कटती है।|1200 × 1800 फ़ोटो X3 पर फ़िट है। X4 का वॉलपेपर फ़िट करने पर किनारे खाली रहेंगे। मूल फ़ोटो लें।|Pro पर बॉर्डर वाली BMP से चारों कोने जाँचें। फ़ाइल खोजने से पहले USB मोड बंद करें।|Classic को X4 V2 भी कहते हैं। ZIP खोलें और पहले microSD पर एक BMP आज़माएँ।|पूरी फ़ोटो कैसे रखें?|कौन सी डिथरिंग चुनें?|यह मॉडल चुनें",
  bn: "ওয়ালপেপারের মাপ ও ফরম্যাট কী?|1200 × 2000 ছবি X4 এ মানায়। ভরলে 9:16 ছবির উপর ও নিচ কাটা যায়।|1200 × 1800 ছবি X3 এ মানায়। X4 এর ছবি মানালে পাশে ফাঁকা থাকবে। মূল ছবি নিন।|Pro তে বর্ডারসহ BMP দিয়ে চার কোণ দেখুন। ফাইল খোঁজার আগে USB মোড বন্ধ করুন।|Classic এর অন্য নাম X4 V2। ZIP খুলে আগে microSD তে একটি BMP পরীক্ষা করুন।|পুরো ছবি কীভাবে রাখব?|কোন ডিথারিং নেব?|এই মডেল নিন",
};
export function deviceGuide(lang: Lang, i: number, t: string[]) {
  const d = devices[i - 1],
    model = "Xteink " + d.name,
    dim = d.w + " × " + d.h,
    ratio = i === 2 ? "2:3" : "3:5";
  const labels = tips[lang].split("|");
  const title =
    lang === "en"
      ? model + " Wallpaper Converter"
      : lang === "es"
        ? "Conversor de fondos para " + model
        : t[38] + " " + d.name;
  const size = dim + " px · " + ratio + " · BMP 24 bit · " + t[34];
  const spec = d.cross ? "" : t[37] + " ";
  const lead =
    lang === "en"
      ? "Convert JPG, PNG or WebP to a " +
        dim +
        " BMP sleep screen for " +
        model +
        ". " +
        (d.cross
          ? "Includes stock and CrossPoint setup."
          : "Estimated dimensions. Test one file first.")
      : lang === "es"
        ? "Convierte JPG, PNG o WebP en un fondo de bloqueo BMP de " +
          dim +
          " píxeles para " +
          model +
          ". " +
          (d.cross
            ? "Guía para firmware original y CrossPoint."
            : "Medidas estimadas. Prueba primero una imagen.")
        : model + " · " + size + ". " + spec + t[39];
  const src = d.cross
    ? "https://github.com/crosspoint-reader/crosspoint-reader/blob/develop/USER_GUIDE.md"
    : "https://www.xteink.com/products/xteink-x4-" +
      (i === 3 ? "pro" : "classic") +
      "-pocket-ereader";
  const guide = `<h3>${labels[0]}</h3><p>${spec}<bdi>${size}</bdi></p><p>${labels[i]}</p><a href="#root" data-model="${i - 1}">${labels[7]} · ${model}</a><h3>${labels[5]}</h3><p>${t[46]}</p><h3>${labels[6]}</h3><p>${t[45]}</p><h3>${t[0]} · ${model} · ${t[41]}</h3><p>${t[i === 3 ? 30 : 31]}</p>${d.cross ? "<h3>CrossPoint · sleep.bmp</h3><p>" + t[29] + "</p>" : ""}<p><a rel="noreferrer" target="_blank" href="${src}">${d.cross ? "CrossPoint" : model} ↗</a></p>`;
  return { title, lead, guide };
}
