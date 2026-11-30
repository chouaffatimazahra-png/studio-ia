/* =========================================================
   CONDITIONS GÉNÉRALES — FR / EN / AR
   ⚠️ Modèle de départ : à relire (et idéalement faire valider par un juriste)
   avant d'accepter des clients. Changez les chiffres (acompte, délais, retouches)
   selon votre façon de travailler.
   ========================================================= */
const TERMS = {
  fr: {
    title: "Conditions générales de prestation",
    updated: "Dernière mise à jour : novembre 2026",
    intro: "Ces conditions s'appliquent à toute commande passée auprès de STUDIO·IA (le « Studio ») par un client professionnel ou particulier (le « Client »). Toute commande, y compris par WhatsApp, vaut acceptation de ces conditions.",
    items: [
      ["1. Le service", "Le Studio crée des photos et des vidéos publicitaires à l'aide d'outils d'intelligence artificielle : mannequins virtuels, décors et mises en scène générés numériquement. Aucun shooting réel n'a lieu. Les mannequins sont des personnages créés par IA et ne représentent aucune personne réelle."],
      ["2. Commande, aperçu et devis", "Le Client choisit sur le site un mannequin, un lieu, un format et un pack, puis envoie sa demande. Le Studio lui envoie d'abord un aperçu gratuit (un visuel en basse définition, avec filigrane) pour valider le mannequin, le lieu et le rendu. Après validation, un devis écrit (WhatsApp ou e-mail) précise le contenu, le prix et le délai. La commande est confirmée à la réception de l'acompte."],
      ["3. Prix et paiement", "Les prix affichés sur le site sont en dollars américains (USD). Le paiement se fait par PayPal : une fois l'aperçu gratuit validé, nous vous envoyons une facture PayPal, payable avec un compte PayPal ou par carte bancaire, sans créer de compte. Un acompte de 50 % est demandé à la commande ; le solde est payé à la livraison des fichiers finaux, avant leur envoi en haute définition. Les packs mensuels sont payables d'avance."],
      ["4. Ce que le Client fournit", "Le Client envoie des photos claires de son produit (plusieurs angles, bonne lumière) et toutes les informations utiles (couleurs, tailles, logo). Il garantit être propriétaire du produit ou autorisé à le promouvoir, et détenir les droits sur les logos et marques fournis."],
      ["5. Délais", "Le délai indiqué dans le devis court à partir de la réception de l'acompte et de tous les éléments du Client. Un retard dans l'envoi des éléments ou dans les validations décale la livraison d'autant."],
      ["6. Retouches", "Chaque commande comprend 2 séries de retouches gratuites dans les 7 jours suivant la livraison de l'aperçu. Les demandes qui changent la commande (autre mannequin, autre lieu, autre format) sont facturées comme une nouvelle création."],
      ["7. Garantie fidélité", "Si un visuel livré n'est pas fidèle au produit réel (couleur, coupe, détails visibles sur les photos fournies), le Studio le refait gratuitement. La garantie s'applique quand le Client a fourni des photos nettes du produit (face, dos et détails) et signale l'écart dans les 7 jours suivant la livraison."],
      ["8. Égérie exclusive (option)", "Sur demande, le Client peut réserver un mannequin en exclusivité pendant 6 ou 12 mois à partir de la confirmation de la commande. Pendant cette période, le Studio ne propose pas ce mannequin à une autre marque de la même catégorie de produits. Le prix de l'option est indiqué dans le devis."],
      ["9. Droits d'utilisation", "Après paiement complet, le Client peut utiliser librement les visuels livrés pour promouvoir son produit (site, réseaux sociaux, publicité, impression), sans limite de durée. Le Studio peut montrer les réalisations dans son portfolio, sauf demande écrite contraire du Client."],
      ["10. Transparence IA", "Les visuels sont générés par intelligence artificielle. Certains pays et plateformes (par exemple le règlement européen sur l'IA, TikTok, Meta) demandent de le signaler dans la publicité : le Studio fournit sur demande une mention « Visuel créé par IA » prête à poser, et le Client reste responsable de respecter les règles du pays et des plateformes où il publie. Le rendu peut présenter de légères différences avec le produit réel ; le Studio s'efforce de rester fidèle aux couleurs et aux détails."],
      ["11. Contenus refusés", "Le Studio refuse toute demande illégale, trompeuse ou contraire aux bonnes mœurs, ainsi que toute imitation d'une personne réelle ou d'une marque dont le Client n'est pas titulaire."],
      ["12. Annulation et remboursement", "Avant le début de la création, le Client peut annuler et récupérer son acompte, moins les frais déjà engagés. Une fois la création commencée, l'acompte reste acquis au Studio. Aucun remboursement après la livraison des fichiers finaux."],
      ["13. Confidentialité", "Les photos et informations du Client servent uniquement à réaliser sa commande. Elles ne sont ni vendues ni partagées avec des tiers."],
      ["14. Litiges", "En cas de désaccord, les parties cherchent d'abord une solution à l'amiable. À défaut, le droit algérien s'applique et les tribunaux compétents sont ceux du siège du Studio."],
    ],
    accept: "En passant commande, vous acceptez ces conditions.",
    close: "Fermer",
  },

  en: {
    title: "Terms of service",
    updated: "Last updated: November 2026",
    intro: "These terms apply to every order placed with STUDIO·IA (the \"Studio\") by a business or individual client (the \"Client\"). Any order, including by WhatsApp, means you accept these terms.",
    items: [
      ["1. The service", "The Studio creates advertising photos and videos with artificial intelligence tools: virtual models, sets and scenes generated digitally. No real photoshoot takes place. The models are AI-created characters and do not depict any real person."],
      ["2. Orders, preview and quotes", "The Client picks a model, a location, a format and a package on the site, then sends the request. The Studio first sends a free preview (one low-resolution visual with a watermark) to approve the model, the location and the look. Once approved, a written quote (WhatsApp or email) sets out the content, price and delivery time. The order is confirmed when the deposit is received."],
      ["3. Prices and payment", "Prices shown on the site are in US dollars (USD). Payment is made through PayPal: once you approve the free preview, we send you a PayPal invoice, payable with a PayPal account or by bank card, without creating an account. A 50% deposit is due when ordering; the balance is paid on delivery of the final files, before they are sent in high definition. Monthly packages are paid in advance."],
      ["4. What the Client provides", "The Client sends clear photos of the product (several angles, good light) and all useful details (colors, sizes, logo). The Client confirms they own the product or are allowed to promote it, and hold the rights to any logos and brands provided."],
      ["5. Delivery time", "The delivery time in the quote starts once the deposit and all the Client's materials are received. Late materials or approvals delay delivery by the same amount of time."],
      ["6. Revisions", "Each order includes 2 free rounds of revisions within 7 days of the preview delivery. Requests that change the order (another model, location or format) are billed as new work."],
      ["7. Fidelity guarantee", "If a delivered visual does not match the real product (color, cut, details visible in the photos provided), the Studio redoes it free of charge. The guarantee applies when the Client has provided sharp photos of the product (front, back and details) and reports the difference within 7 days of delivery."],
      ["8. Exclusive model (option)", "On request, the Client can reserve a model exclusively for 6 or 12 months from the order confirmation. During that period, the Studio does not offer this model to another brand in the same product category. The price of the option is stated in the quote."],
      ["9. Usage rights", "Once paid in full, the Client may freely use the delivered visuals to promote their product (website, social media, ads, print), with no time limit. The Studio may show the work in its portfolio unless the Client asks otherwise in writing."],
      ["10. AI transparency", "The visuals are generated by artificial intelligence. Some countries and platforms (for example the EU AI Act, TikTok, Meta) require ads to disclose this: on request, the Studio provides a ready-to-use \"AI-generated\" label, and the Client remains responsible for following the rules of the countries and platforms where they publish. The result may differ slightly from the real product; the Studio does its best to stay true to colors and details."],
      ["11. Refused content", "The Studio refuses any illegal, misleading or offensive request, and any imitation of a real person or of a brand the Client does not own."],
      ["12. Cancellation and refunds", "Before work starts, the Client may cancel and get the deposit back, minus costs already incurred. Once work has started, the deposit is kept by the Studio. No refunds after the final files are delivered."],
      ["13. Privacy", "The Client's photos and information are used only to complete their order. They are never sold or shared with third parties."],
      ["14. Disputes", "In case of disagreement, both parties first look for an amicable solution. Failing that, Algerian law applies and the competent courts are those where the Studio is based."],
    ],
    accept: "By ordering, you accept these terms.",
    close: "Close",
  },

  ar: {
    title: "شروط التعامل",
    updated: "آخر تحديث: نوفمبر 2026",
    intro: "تسري هذه الشروط على كل طلب يُقدَّم إلى STUDIO·IA («الاستوديو») من قِبل أي عميل، شركةً كان أو فردًا («العميل»). ويُعدّ أي طلب، بما في ذلك الطلبات عبر واتساب، قبولًا لهذه الشروط.",
    items: [
      ["1. الخدمة", "يُنتج الاستوديو صورًا وفيديوهات إعلانية باستخدام أدوات الذكاء الاصطناعي: عارضون افتراضيون، وديكورات ومشاهد مُنشأة رقميًا. لا يجري أي تصوير حقيقي. العارضون شخصيات مُنشأة بالذكاء الاصطناعي ولا يمثّلون أي شخص حقيقي."],
      ["2. الطلب والمعاينة وعرض السعر", "يختار العميل في الموقع العارضة والمكان ونوع المحتوى والباقة، ثم يرسل طلبه. يرسل له الاستوديو أولًا معاينة مجانية (صورة واحدة بدقة منخفضة وعليها علامة مائية) للموافقة على العارضة والمكان والنتيجة. وبعد الموافقة، يُرسَل عرض سعر مكتوب (عبر واتساب أو البريد الإلكتروني) يحدد المحتوى والسعر ومدة التسليم. ويُؤكَّد الطلب عند استلام الدفعة المقدّمة."],
      ["3. الأسعار والدفع", "الأسعار المعروضة في الموقع بالدولار الأمريكي (USD). يتم الدفع عبر PayPal: بعد موافقتكم على المعاينة المجانية، نرسل لكم فاتورة PayPal يمكن دفعها بحساب PayPal أو بالبطاقة البنكية دون إنشاء حساب. تُطلب دفعة مقدّمة بنسبة 50% عند الطلب، ويُسدَّد الباقي عند تسليم الملفات النهائية وقبل إرسالها بالدقة العالية. تُدفع الباقات الشهرية مقدّمًا."],
      ["4. ما يقدّمه العميل", "يرسل العميل صورًا واضحة لمنتجه (من عدة زوايا وبإضاءة جيدة) وكل المعلومات اللازمة (الألوان، المقاسات، الشعار). ويضمن أنه مالك المنتج أو مخوَّل بالترويج له، وأنه يملك الحقوق على الشعارات والعلامات التي يقدّمها."],
      ["5. مدة التسليم", "تبدأ مدة التسليم المذكورة في عرض السعر من تاريخ استلام الدفعة المقدّمة وجميع مواد العميل. وأي تأخير في إرسال المواد أو في الموافقات يؤخّر التسليم بالمدة نفسها."],
      ["6. التعديلات", "يشمل كل طلب جولتين من التعديلات المجانية خلال 7 أيام من تسليم المعاينة. أما الطلبات التي تغيّر الطلب الأصلي (عارضة أخرى، مكان آخر، نوع محتوى آخر) فتُحتسب عملًا جديدًا."],
      ["7. ضمان المطابقة", "إذا لم تكن إحدى الصور المسلَّمة مطابقة للمنتج الحقيقي (اللون، القَصّة، التفاصيل الظاهرة في الصور المرسلة)، يعيد الاستوديو إنتاجها مجانًا. ويسري الضمان متى أرسل العميل صورًا واضحة للمنتج (من الأمام والخلف مع التفاصيل) وأبلغ عن الاختلاف خلال 7 أيام من التسليم."],
      ["8. العارضة الحصرية (خيار إضافي)", "يمكن للعميل، عند الطلب، حجز عارضة حصريًا لمدة 6 أو 12 شهرًا من تاريخ تأكيد الطلب. وخلال هذه المدة، لا يعرض الاستوديو هذه العارضة على أي علامة أخرى في فئة المنتجات نفسها. ويُذكر سعر هذا الخيار في عرض السعر."],
      ["9. حقوق الاستخدام", "بعد السداد الكامل، يحق للعميل استخدام الصور والفيديوهات المسلَّمة بحرية للترويج لمنتجه (الموقع، منصات التواصل، الإعلانات، الطباعة) دون حدّ زمني. ويجوز للاستوديو عرض الأعمال في معرض أعماله، ما لم يطلب العميل خلاف ذلك كتابيًا."],
      ["10. الشفافية بشأن الذكاء الاصطناعي", "الصور والفيديوهات مُنشأة بالذكاء الاصطناعي. وقد تشترط بعض الدول والمنصات (مثل قانون الذكاء الاصطناعي الأوروبي، وتيك توك، وميتا) الإشارة إلى ذلك في الإعلان: يوفّر الاستوديو عند الطلب عبارة «مُنشأ بالذكاء الاصطناعي» جاهزة للاستخدام، ويبقى العميل مسؤولًا عن احترام قواعد البلد والمنصات التي ينشر فيها. وقد تختلف النتيجة اختلافًا طفيفًا عن المنتج الحقيقي، ويحرص الاستوديو على الأمانة في الألوان والتفاصيل."],
      ["11. المحتوى المرفوض", "يرفض الاستوديو أي طلب غير قانوني أو مضلِّل أو منافٍ للآداب العامة، وأي تقليد لشخص حقيقي أو لعلامة تجارية لا يملكها العميل."],
      ["12. الإلغاء والاسترداد", "قبل بدء العمل، يمكن للعميل إلغاء طلبه واسترداد الدفعة المقدّمة، مخصومًا منها ما أُنفق من مصاريف. وبعد بدء العمل، تبقى الدفعة المقدّمة من حق الاستوديو. ولا استرداد بعد تسليم الملفات النهائية."],
      ["13. السرية", "تُستخدم صور العميل ومعلوماته حصرًا لتنفيذ طلبه، ولا تُباع ولا تُشارَك مع أي طرف ثالث."],
      ["14. النزاعات", "في حال حدوث خلاف، يسعى الطرفان أولًا إلى حلّ ودّي. وإن تعذّر ذلك، يُطبَّق القانون الجزائري وتختص بالنظر محاكم مقرّ الاستوديو."],
    ],
    accept: "بإرسال طلبك، فإنك توافق على هذه الشروط.",
    close: "إغلاق",
  },
};
