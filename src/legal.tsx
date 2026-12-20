import type { Lang } from "./lang";
import { extra } from "./extra";
import { useRef } from "react";
import { translations } from "./lang";
const texts: Record<Lang, string> = {
  es: "Aviso legal|Cookies y almacenamiento local|Proyecto personal gratuito de Anderson Olivos Gamarra. Se rige por la legislación española sin limitar las normas imperativas aplicables. Las marcas pertenecen a sus titulares. Proyecto independiente de Xteink y CrossPoint.|Conservas tus derechos sobre las fotos. La conversión no concede derechos sobre obras ajenas. Ko-fi es opcional, sin ventajas ni compras. Los sitios enlazados tienen sus propias condiciones. No se garantiza el funcionamiento con cada firmware ni se excluyen responsabilidades legales.|El conversor no instala cookies publicitarias. localStorage guarda solo tu decisión y su caducidad durante seis meses para respetar tu elección. Puedes borrar los datos del sitio o cambiar la decisión en Privacidad. Retirar el consentimiento detiene la medición futura sin afectar a la licitud del tratamiento anterior. Todas las funciones siguen disponibles.|Por interés legítimo en la seguridad, IONOS Hosting registra accesos técnicos (fecha, recurso, origen, navegador y dirección IP anonimizada según el proveedor) durante ocho semanas. Umami Cloud puede tratar datos en EE. UU. Su acuerdo contempla cláusulas contractuales tipo de la UE cuando procedan. Puedes consultar las garantías en el enlace inferior o solicitarlas por correo. Los registros operativos tienen plazos propios según su finalidad.|Por interés legítimo en responder y gestionar aportaciones, el titular trata tu correo y mensaje hasta resolver tu consulta. Si colaboras, Ko-fi y PayPal pueden comunicar nombre, correo, importe y mensaje. Se conservan para gestionar el pago y posibles reclamaciones y, por obligación legal, durante los plazos fiscales aplicables. El conversor no recibe datos de tarjeta.",
  en: "Legal notice|Cookies and local storage|Free personal project by Anderson Olivos Gamarra. Spanish law applies subject to mandatory protections. Trademarks belong to their owners. Independent of Xteink and CrossPoint.|You retain your rights to your images. Conversion grants no third-party rights. Ko-fi support is optional and buys no benefits. External sites have their own terms. Compatibility varies. Statutory liability remains unaffected.|No advertising cookies. localStorage stores only your choice and expiry for six months to respect your preference. Clear site data or change Privacy settings. Withdrawal stops future measurement without affecting prior lawful processing or tool access.|For our legitimate security interest, IONOS Hosting logs access (date, resource, source, browser and anonymized IP according to IONOS) for eight weeks. Umami Cloud may process data in the US under EU standard contractual clauses where applicable. See the agreement below or email us for safeguards. Operational log retention depends on purpose.|For the legitimate interests of answering inquiries and handling tips, the owner uses your email and message until resolved. Ko-fi and PayPal may share your name, email, amount and message for payment, claims and legally required tax retention. The converter receives no card details.",
  fr: "Mentions légales|Cookies et stockage local|Projet personnel gratuit soumis au droit espagnol sous réserve des règles impératives. Marques de leurs propriétaires. Indépendant de Xteink et CrossPoint.|Vos droits restent inchangés. Aucun droit sur les œuvres de tiers. Soutien Ko-fi facultatif sans contrepartie. Les sites externes ont leurs conditions. Responsabilités légales préservées.|Sans cookies publicitaires. localStorage garde votre choix et son échéance six mois. Effacez les données ou modifiez Confidentialité. Le retrait arrête les mesures futures sans effet sur la licéité passée ni sur les fonctions.|Intérêt légitime de sécurité. IONOS Hosting conserve les accès (date, ressource, origine, navigateur, IP anonymisée) huit semaines. Umami Cloud peut traiter aux États-Unis avec les clauses types de l’UE si nécessaire. Garanties ci-dessous ou par courriel. Durée des journaux selon leur finalité.|Intérêt légitime de réponse et de gestion des dons. Courriel et message gardés jusqu’à résolution. Ko-fi et PayPal peuvent transmettre nom, courriel, montant et message pour le paiement, les litiges et les délais fiscaux obligatoires. Aucune donnée de carte reçue.",
  pt: "Aviso legal|Cookies e armazenamento local|Projeto pessoal gratuito sujeito à lei espanhola e às normas obrigatórias. Marcas dos seus titulares. Independente da Xteink e do CrossPoint.|Você mantém seus direitos sem adquirir direitos de terceiros. Apoio no Ko-fi opcional sem benefícios. Sites externos têm termos próprios. Responsabilidade legal preservada.|Sem cookies publicitários. localStorage guarda escolha e validade por seis meses. Limpe os dados ou altere em Privacidade. Revogar interrompe medições futuras sem afetar a legalidade anterior nem as funções.|Interesse legítimo de segurança. IONOS Hosting guarda acessos (data, recurso, origem, navegador, IP anonimizado) por oito semanas. Umami Cloud pode tratar dados nos EUA com cláusulas padrão da UE quando aplicáveis. Garantias abaixo ou por email. Registros operacionais conforme a finalidade.|Interesse legítimo em responder e gerir apoios. Email e mensagem até resolver a consulta. Ko-fi e PayPal podem enviar nome, email, valor e mensagem para pagamento, reclamações e prazos fiscais obrigatórios. Sem dados de cartão.",
  id: "Informasi hukum|Kuki dan penyimpanan lokal|Proyek pribadi gratis berdasarkan hukum Spanyol dan ketentuan wajib. Merek milik pemegangnya. Independen dari Xteink dan CrossPoint.|Hak Anda tetap ada tanpa hak baru atas karya orang lain. Dukungan Ko-fi sukarela tanpa imbalan. Situs luar memiliki ketentuan sendiri. Tanggung jawab hukum tetap berlaku.|Tanpa kuki iklan. localStorage menyimpan pilihan dan masa berlaku enam bulan. Hapus data atau ubah di Privasi. Pencabutan menghentikan pengukuran berikutnya tanpa memengaruhi legalitas sebelumnya atau fungsi.|Kepentingan sah untuk keamanan. IONOS Hosting menyimpan akses (tanggal, sumber, berkas, peramban, IP anonim) delapan minggu. Umami Cloud dapat memproses di AS dengan klausul standar UE jika perlu. Jaminan di bawah atau via email. Masa log sesuai tujuan.|Kepentingan sah untuk menjawab dan mengelola dukungan. Email dan pesan sampai selesai. Ko-fi dan PayPal dapat meneruskan nama, email, jumlah dan pesan untuk pembayaran, klaim dan masa pajak wajib. Tanpa data kartu.",
  zh: "法律声明|Cookie 和本地存储|免费个人项目，适用西班牙法律及强制性规定。商标归各自所有者所有。与 Xteink 和 CrossPoint 无隶属关系。|您保留自己的权利，转换不会授予第三方作品的权利。Ko-fi 支持自愿且无回报。外部网站有各自条款。法定责任不受影响。|无广告 Cookie。localStorage 将您的选择和到期时间保存六个月。可清除网站数据或在隐私设置中修改。撤回仅停止后续统计，不影响此前处理的合法性或功能。|基于安全的合法利益，IONOS Hosting 保留访问记录（日期、资源、来源、浏览器、匿名 IP）八周。Umami Cloud 可能在美国处理数据，必要时采用欧盟标准合同条款。保障措施见下方或邮件索取。运行日志期限取决于用途。|基于回复和管理支持款的合法利益，邮件和消息保留至问题解决。Ko-fi 和 PayPal 可能提供姓名、邮箱、金额及留言，用于支付、争议处理及法定税务保存期。转换器不接收卡信息。",
  ar: "إشعار قانوني|ملفات الارتباط والتخزين المحلي|مشروع شخصي مجاني يخضع للقانون الإسباني والقواعد الإلزامية. العلامات لأصحابها. مستقل عن Xteink وCrossPoint.|تحتفظ بحقوقك دون اكتساب حقوق الغير. دعم Ko-fi اختياري بلا مقابل. للمواقع الأخرى شروطها. تبقى المسؤولية القانونية.|لا ملفات إعلانية. يحفظ localStorage الاختيار وانتهاءه ستة أشهر. امسح البيانات أو غيّر الخصوصية. السحب يوقف القياس مستقبلاً دون المساس بمشروعية السابق أو الوظائف.|لمصلحة الأمن المشروعة تحفظ IONOS Hosting سجلات الدخول (التاريخ والمورد والمصدر والمتصفح وIP مجهول) ثمانية أسابيع. قد تعالج Umami Cloud البيانات في أمريكا ببنود الاتحاد الأوروبي القياسية عند اللزوم. الضمانات أدناه أو بالبريد. مدة السجلات حسب الهدف.|لمصلحة الرد وإدارة الدعم يحفظ البريد والرسالة حتى الحل. قد يرسل Ko-fi وPayPal الاسم والبريد والمبلغ والرسالة للدفع والنزاعات والمدد الضريبية الملزمة. لا بيانات بطاقات.",
  ur: "قانونی اطلاع|کوکیز اور مقامی ذخیرہ|مفت ذاتی منصوبہ ہسپانوی قانون اور لازمی ضوابط کے تابع ہے۔ نشان مالکان کے ہیں۔ Xteink اور CrossPoint سے آزاد۔|آپ کے حقوق برقرار ہیں، دوسروں کے حقوق نہیں ملتے۔ Ko-fi اختیاری ہے، کوئی مراعات نہیں۔ بیرونی شرائط الگ ہیں۔ قانونی ذمہ داری برقرار ہے۔|اشتہاری کوکیز نہیں۔ localStorage انتخاب اور اختتام چھ ماہ رکھتا ہے۔ ڈیٹا مٹائیں یا رازداری میں بدلیں۔ واپسی آئندہ پیمائش روکتی ہے، پچھلی قانونی حیثیت یا سہولتیں متاثر نہیں ہوتیں۔|سلامتی کے جائز مفاد میں IONOS Hosting تاریخ، وسیلہ، ذریعہ، براؤزر اور گمنام IP آٹھ ہفتے رکھتا ہے۔ Umami Cloud امریکہ میں ضرورت پر یورپی معیاری شرائط کے تحت کام کر سکتا ہے۔ ضمانتیں نیچے یا ای میل سے۔ لاگ مدت مقصد کے مطابق۔|جواب اور مدد کے جائز مفاد میں ای میل اور پیغام حل تک رکھے جاتے ہیں۔ Ko-fi اور PayPal نام، ای میل، رقم اور پیغام ادائیگی، تنازع اور قانونی ٹیکس مدت کے لیے دے سکتے ہیں۔ کارڈ کی معلومات نہیں ملتیں۔",
  hi: "कानूनी सूचना|कुकी और स्थानीय संग्रह|निःशुल्क निजी परियोजना पर स्पेनिश कानून और अनिवार्य नियम लागू हैं। चिह्न उनके मालिकों के हैं। Xteink और CrossPoint से स्वतंत्र।|आपके अधिकार रहते हैं, दूसरों के अधिकार नहीं मिलते। Ko-fi वैकल्पिक है, बदले में लाभ नहीं। बाहरी शर्तें अलग हैं। कानूनी दायित्व बने रहते हैं।|विज्ञापन कुकी नहीं। localStorage चुनाव और समाप्ति छह महीने रखता है। डेटा हटाएँ या गोपनीयता में बदलें। वापसी से आगे मापन रुकता है, पहले की वैधता या सुविधा प्रभावित नहीं होती।|सुरक्षा के वैध हित में IONOS Hosting तारीख, संसाधन, स्रोत, ब्राउज़र और अनाम IP आठ सप्ताह रखता है। Umami Cloud अमेरिका में ज़रूरत अनुसार यूरोपीय मानक धाराओं के तहत डेटा संसाधित कर सकता है। सुरक्षा विवरण नीचे या ईमेल पर। लॉग अवधि उद्देश्य अनुसार।|उत्तर और सहयोग प्रबंधन के वैध हित में ईमेल और संदेश समाधान तक रखे जाते हैं। Ko-fi और PayPal नाम, ईमेल, राशि और संदेश भुगतान, विवाद और कर की कानूनी अवधि के लिए दे सकते हैं। कार्ड डेटा नहीं मिलता।",
  bn: "আইনি বিজ্ঞপ্তি|কুকি ও স্থানীয় সংরক্ষণ|বিনামূল্যের ব্যক্তিগত প্রকল্পে স্পেনের আইন ও বাধ্যতামূলক নিয়ম প্রযোজ্য। চিহ্ন মালিকদের। Xteink ও CrossPoint থেকে স্বাধীন।|আপনার অধিকার থাকবে, অন্যের অধিকার পাবেন না। Ko-fi ঐচ্ছিক, বিনিময়ে সুবিধা নেই। বাইরের শর্ত আলাদা। আইনি দায় বহাল।|বিজ্ঞাপন কুকি নেই। localStorage পছন্দ ও মেয়াদ ছয় মাস রাখে। তথ্য মুছুন বা গোপনীয়তায় বদলান। প্রত্যাহার ভবিষ্যৎ পরিমাপ থামায়, আগের বৈধতা বা সুবিধা বদলায় না।|নিরাপত্তার বৈধ স্বার্থে IONOS Hosting তারিখ, ফাইল, উৎস, ব্রাউজার ও বেনামি IP আট সপ্তাহ রাখে। Umami Cloud যুক্তরাষ্ট্রে প্রয়োজনে ইউরোপীয় মানক শর্তে তথ্য প্রক্রিয়া করতে পারে। সুরক্ষা নিচে বা ইমেলে। লগের মেয়াদ উদ্দেশ্য অনুযায়ী।|উত্তর ও সহায়তা ব্যবস্থাপনার বৈধ স্বার্থে সমাধান পর্যন্ত ইমেল ও বার্তা থাকে। Ko-fi ও PayPal নাম, ইমেল, অঙ্ক ও বার্তা অর্থপ্রদান, বিরোধ ও বাধ্যতামূলক কর মেয়াদের জন্য দিতে পারে। কার্ডের তথ্য আসে না।",
};
export const legal = (lang: Lang) => texts[lang].split("|");
export function Owner() {
  return (
    <p>
      Anderson Olivos Gamarra · Sevilla, España
      <br />
      <a href="mailto:contact@anderolivos.es">contact@anderolivos.es</a>
    </p>
  );
}
function Panel({
  title,
  body,
  lang,
}: {
  title: string;
  body: string;
  lang: Lang;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <div>
      <button className="policyLink" onClick={() => ref.current?.showModal()}>
        {title}
      </button>
      <dialog className="legal" aria-label={title} ref={ref}>
        <button
          className="float-right"
          aria-label={translations[lang][26]}
          onClick={() => ref.current?.close()}
        >
          ✕
        </button>
        <h2>{title}</h2>
        <Owner />
        <p>{body}</p>
      </dialog>
    </div>
  );
}
export function Legal({ lang }: { lang: Lang }) {
  const [notice, cookies, about, terms, storage] = legal(lang),
    u = extra(lang);
  return (
    <>
      <Panel title={notice} lang={lang} body={about} />
      <Panel title={cookies} lang={lang} body={storage} />
      <Panel title={u[4]} lang={lang} body={u[5] + " " + terms} />
    </>
  );
}
