import type { Lang } from "./lang";
const labels: Record<Lang, string> = {
  es: "Automático|Comparar|Lote|Mismos ajustes para todas las imágenes. El modo automático calcula los tonos por foto.|Términos de uso|Usa imágenes que tengas derecho a transformar. Comprueba el resultado en tu lector. La compatibilidad puede variar según el firmware.|Compartir|Volver al editor|Selecciona varias imágenes para crear un ZIP.",
  en: "Auto|Compare|Batch|Shared settings for all images. Auto calculates tones per photo.|Terms of use|Only use images you have permission to edit. Check the result on your reader. Compatibility may vary by firmware.|Share|Back to editor|Select multiple images to create a ZIP.",
  fr: "Auto|Comparer|Lot|Réglages communs, tons automatiques par photo.|Conditions|Utilisez des images que vous avez le droit de modifier. Vérifiez le résultat selon votre firmware.|Partager|Éditeur|Sélectionnez plusieurs images pour créer un ZIP.",
  pt: "Auto|Comparar|Lote|Ajustes comuns, tons automáticos por foto.|Termos de uso|Use imagens que possa editar legalmente. Confira o resultado conforme o firmware.|Compartilhar|Editor|Selecione várias imagens para criar um ZIP.",
  id: "Otomatis|Bandingkan|Kumpulan|Pengaturan bersama, rona otomatis per foto.|Ketentuan|Gunakan gambar yang boleh Anda edit. Periksa hasil sesuai firmware.|Bagikan|Editor|Pilih beberapa gambar untuk membuat ZIP.",
  zh: "自动|对比|批量|共用设置，自动模式逐张调整灰度。|使用条款|请仅编辑有权使用的图片。请在阅读器上检查效果，兼容性因固件而异。|分享|返回编辑器|选择多张图片以创建 ZIP。",
  ar: "تلقائي|مقارنة|دفعة|إعدادات مشتركة ودرجات تلقائية لكل صورة.|شروط الاستخدام|استخدم صوراً يحق لك تعديلها. تحقق من النتيجة حسب البرنامج الثابت.|مشاركة|المحرر|اختر عدة صور لإنشاء ZIP.",
  ur: "خودکار|موازنہ|گروپ|مشترکہ ترتیبات، ہر تصویر کے خودکار شیڈ۔|شرائط|صرف مجاز تصاویر استعمال کریں۔ فرم ویئر کے مطابق نتیجہ دیکھیں۔|شیئر|ایڈیٹر|ZIP بنانے کے لیے کئی تصاویر چنیں۔",
  hi: "ऑटो|तुलना|समूह|साझा सेटिंग, हर चित्र के लिए स्वचालित शेड।|शर्तें|केवल अनुमति वाले चित्र बदलें। फ़र्मवेयर के अनुसार परिणाम जाँचें।|साझा करें|एडिटर|ZIP बनाने के लिए कई चित्र चुनें।",
  bn: "স্বয়ংক্রিয়|তুলনা|গুচ্ছ|একই সেটিংস, প্রতি ছবিতে স্বয়ংক্রিয় শেড।|শর্তাবলি|অনুমতি থাকা ছবি ব্যবহার করুন। ফার্মওয়্যার অনুযায়ী ফল দেখুন।|শেয়ার|এডিটর|ZIP তৈরি করতে একাধিক ছবি বাছুন।",
};
export const extra = (lang: Lang) => labels[lang].split("|");
