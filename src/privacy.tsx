import { legal, Owner } from "./legal";
import { banner } from "./banner";
import { useChoice } from "./choice";
import { useRef, useLayoutEffect } from "react";
import { live } from "./analytics";
import { type Lang, translations } from "./lang";
const copy: Record<Lang, string> = {
  es: "Permitir estadísticas opcionales|Solo con tu consentimiento usamos Umami Cloud para mejorar el conversor. Mide páginas, origen de las visitas, idioma, navegador, pantalla, modelo, firmware, ajustes, importaciones, descargas y clics en Ko-fi. La IP se procesa para estimar la ubicación. No enviamos fotos ni nombres de archivo. Sin cookies de analítica. En el plan Hobby los datos se conservan seis meses.|IONOS puede registrar datos técnicos de acceso para prestar y proteger el servicio. Ko-fi y las redes sociales aplican sus políticas al abrir sus enlaces. Para ejercer tus derechos de acceso, rectificación, supresión, limitación, oposición o portabilidad, contacta con el responsable. Puedes reclamar ante la AEPD.|Vista local sin envío de estadísticas.",
  en: "Allow optional analytics|With your consent Umami Cloud helps improve the converter by measuring pages, referral sites, language, browser, screen, model, firmware, settings, imports, downloads and Ko-fi clicks. IP addresses are processed for approximate location. No photos, filenames or analytics cookies. Hobby retention is six months.|IONOS may log technical access data to operate and secure the site. Ko-fi and social sites apply their own policies when opened. Contact the controller for access, correction, deletion, restriction, objection or portability. You can complain to the AEPD.|Local preview. No analytics sent.",
  fr: "Autoriser les statistiques|Avec votre accord, Umami Cloud mesure pages, provenance, langue, navigateur, écran, modèle, firmware, réglages, imports, téléchargements et clics Ko-fi pour améliorer le service. IP utilisée pour la localisation approximative. Sans photos, noms de fichiers ni cookies de mesure. Conservation Hobby de six mois.|IONOS peut journaliser les accès techniques pour la sécurité. Les sites externes ont leurs propres règles. Pour vos droits, contactez le responsable. Réclamation possible auprès de l’AEPD.|Aucune statistique en local.",
  pt: "Permitir estatísticas|Com consentimento, o Umami Cloud mede páginas, origem, idioma, navegador, tela, modelo, firmware, ajustes, importações, downloads e cliques no Ko-fi para melhorar o serviço. IP usado para localização aproximada. Sem fotos, nomes de arquivos ou cookies analíticos. Retenção Hobby de seis meses.|A IONOS pode registrar acessos técnicos por segurança. Sites externos têm políticas próprias. Para exercer direitos, contate o responsável. Pode reclamar à AEPD.|Sem estatísticas locais.",
  id: "Izinkan statistik|Dengan persetujuan Anda, Umami Cloud mengukur halaman, sumber, bahasa, peramban, layar, model, firmware, pengaturan, impor, unduhan dan klik Ko-fi untuk meningkatkan layanan. IP untuk perkiraan lokasi. Tanpa foto, nama berkas atau kuki analitik. Hobby menyimpan enam bulan.|IONOS dapat mencatat akses teknis demi keamanan. Situs lain memiliki kebijakan sendiri. Hubungi pengelola untuk hak Anda atau ajukan keluhan ke AEPD.|Statistik lokal nonaktif.",
  zh: "允许可选统计|经同意后，Umami Cloud 会统计页面、来源、语言、浏览器、屏幕、型号、固件、设置、导入、下载及 Ko-fi 点击，以改善服务。IP 用于估算位置。不发送图片或文件名，不用统计 Cookie。Hobby 保留六个月。|IONOS 可能为安全记录技术访问数据。外部网站有各自政策。请联系负责人行使权利，也可向 AEPD 投诉。|本地预览不发送统计数据。",
  ar: "السماح بالإحصاءات|بموافقتك يقيس Umami Cloud الصفحات والمصدر واللغة والمتصفح والشاشة والطراز والبرنامج والإعدادات والاستيراد والتنزيل ونقرات Ko-fi لتحسين الخدمة. يستخدم IP لتقدير الموقع. دون صور أو أسماء ملفات أو ملفات تعريف ارتباط تحليلية. الاحتفاظ ستة أشهر في Hobby.|قد تسجل IONOS بيانات الوصول التقنية للأمان. للمواقع الخارجية سياساتها. تواصل مع المسؤول لممارسة حقوقك أو قدم شكوى إلى AEPD.|لا إحصاءات محلية.",
  ur: "اعداد و شمار کی اجازت|رضامندی سے Umami Cloud بہتری کے لیے صفحات، ذریعہ، زبان، براؤزر، سکرین، ماڈل، فرم ویئر، ترتیبات، درآمد، ڈاؤن لوڈ اور Ko-fi کلک گنتا ہے۔ IP سے مقام کا اندازہ ہوتا ہے۔ تصاویر، فائل نام اور تجزیاتی کوکیز شامل نہیں۔ Hobby میں چھ ماہ۔|IONOS حفاظت کے لیے رسائی کا ریکارڈ رکھ سکتا ہے۔ بیرونی ویب سائٹس کی اپنی پالیسیاں ہیں۔ حقوق کے لیے منتظم سے رابطہ یا AEPD کو شکایت کریں۔|مقامی اعداد نہیں بھیجے جاتے۔",
  hi: "वैकल्पिक आँकड़ों की अनुमति|सहमति पर Umami Cloud सुधार के लिए पेज, स्रोत, भाषा, ब्राउज़र, स्क्रीन, मॉडल, फ़र्मवेयर, सेटिंग, आयात, डाउनलोड और Ko-fi क्लिक मापता है। IP से अनुमानित स्थान मिलता है। फ़ोटो, फ़ाइल नाम या विश्लेषण कुकी नहीं। Hobby में छह महीने।|सुरक्षा हेतु IONOS तकनीकी लॉग रख सकता है। बाहरी साइटों की अपनी नीतियाँ हैं। अधिकारों के लिए संचालक से संपर्क या AEPD से शिकायत करें।|स्थानीय आँकड़े नहीं भेजे जाते।",
  bn: "ঐচ্ছিক পরিসংখ্যান অনুমোদন|সম্মতিতে Umami Cloud উন্নতির জন্য পৃষ্ঠা, উৎস, ভাষা, ব্রাউজার, পর্দা, মডেল, ফার্মওয়্যার, সেটিংস, আমদানি, ডাউনলোড ও Ko-fi ক্লিক মাপে। IP দিয়ে আনুমানিক অবস্থান জানা যায়। ছবি, ফাইলের নাম বা বিশ্লেষণ কুকি নেই। Hobby তে ছয় মাস।|নিরাপত্তার জন্য IONOS প্রবেশের তথ্য রাখতে পারে। বাহ্যিক সাইটের নিজস্ব নীতি আছে। অধিকার নিয়ে পরিচালকের সঙ্গে যোগাযোগ বা AEPD তে অভিযোগ করুন।|স্থানীয় পরিসংখ্যান পাঠানো হয় না।",
};
export function Privacy({ lang }: { lang: Lang }) {
  const { choice, choose } = useChoice();
  const dialog = useRef<HTMLDialogElement>(null),
    bar = useRef<HTMLDivElement>(null);
  const [title, message, no, yes, remember] = banner[lang].split("|");
  const open = () => dialog.current?.showModal();
  useLayoutEffect(() => {
    if (!bar.current) return;
    const observer = new ResizeObserver(([entry]) =>
      document.documentElement.style.setProperty(
        "--consent-space",
        entry.target.getBoundingClientRect().height + 32 + "px",
      ),
    );
    observer.observe(bar.current);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--consent-space");
    };
  }, [choice]);
  const [label, info, rights, local] = copy[lang].split("|");
  return (
    <>
      <button className="policyLink" onClick={open}>
        {translations[lang][47]}
      </button>
      {!choice && (
        <div ref={bar} id="consent" role="region" aria-label={title}>
          <div>
            <strong>{title}</strong>
            <p>
              {message} {remember}
            </p>
            <button className="policyLink" onClick={open}>
              {translations[lang][47]}
            </button>
          </div>
          <div className="decisions">
            <button onClick={() => choose(false)}>{no}</button>
            <button onClick={() => choose(true)}>{yes}</button>
          </div>
        </div>
      )}
      <dialog id="privacy" ref={dialog} aria-labelledby="policyTitle">
        <button
          className="float-right"
          aria-label={translations[lang][26]}
          onClick={() => dialog.current?.close()}
        >
          ✕
        </button>
        <h2 id="policyTitle">{translations[lang][47]}</h2>
        <div>
          <p>{translations[lang][20]}</p>
          <Owner />
          <p>{info}</p>
          <label>
            <input
              type="checkbox"
              checked={choice?.allowed ?? false}

              onChange={(e) => {
                choose(e.target.checked);
              }}
            />{" "}
            {label}
          </label>
          <p>{remember}</p>
          {!live && <p>{local}</p>}
          <p>{legal(lang)[4]}</p>
          <p>{legal(lang)[5]}</p>
          <p>{legal(lang)[6]}</p>
          <p>{rights}</p>
          <a href="https://umami.is/dpa" rel="noreferrer" target="_blank">
            Umami DPA
          </a>{" "}
          ·{" "}
          <a
            href="https://www.ionos.es/ayuda/proteccion-de-datos/tratamiento-de-datos-por-su-producto-ionos/hosting/"
            target="_blank"
            rel="noreferrer"
          >
            IONOS Hosting
          </a>
          <p>
            <a href="https://umami.is/privacy" rel="noreferrer" target="_blank">
              Umami Cloud
            </a>{" "}
            ·{" "}
            <a href="https://www.aepd.es/" rel="noreferrer" target="_blank">
              AEPD
            </a>
          </p>
        </div>
      </dialog>
    </>
  );
}
