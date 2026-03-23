// ==================== MAP DATA ====================
var mapData = {
    cairo: { title: "القاهرة", projects: [
        { name: "العاصمة الإدارية الجديدة", desc: "مدينة ذكية حديثة تهدف إلى نقل مؤسسات الدولة وتقليل التكدس." },
        { name: "محور روض الفرج", desc: "محور مروري ضخم يساهم في تقليل الزحام وربط المناطق." },
        { name: "كوبري تحيا مصر", desc: "من أكبر الكباري في العالم ويساهم في تسهيل الحركة." },
        { name: "المونوريل", desc: "وسيلة نقل حديثة كهربائية تقلل الزحام." }
    ]},
    giza: { title: "الجيزة", projects: [{ name: "المتحف المصري الكبير", desc: "أكبر متحف آثار في العالم ويعرض الحضارة المصرية." }] },
    matrouh: { title: "مطروح", projects: [
        { name: "مدينة العلمين الجديدة", desc: "مدينة ساحلية حديثة تعمل طوال العام." },
        { name: "محطة الضبعة النووية", desc: "مشروع لإنتاج الطاقة النووية النظيفة." }
    ]},
    suez: { title: "السويس", projects: [
        { name: "المنطقة الاقتصادية لقناة السويس", desc: "مركز صناعي ولوجستي عالمي." },
        { name: "تطوير العين السخنة", desc: "تطوير سياحي وصناعي شامل." }
    ]},
    ismailia: { title: "الإسماعيلية", projects: [{ name: "مشروعات قناة السويس", desc: "تطوير المجرى الملاحي ودعم التجارة العالمية." }] },
    portsaid: { title: "بورسعيد", projects: [{ name: "ميناء شرق بورسعيد", desc: "ميناء حديث لدعم التجارة الدولية." }] },
    dakahlia: { title: "الدقهلية", projects: [{ name: "مدينة المنصورة الجديدة", desc: "مدينة حديثة على البحر المتوسط." }] },
    damietta: { title: "دمياط", projects: [{ name: "مدينة دمياط للأثاث", desc: "مشروع صناعي لتطوير صناعة الأثاث." }] },
    qalyubia: { title: "القليوبية", projects: [{ name: "تطوير الطرق", desc: "تحسين البنية التحتية المرورية." }] },
    redsea: { title: "البحر الأحمر", projects: [
        { name: "مزارع الرياح بجبل الزيت", desc: "إنتاج طاقة نظيفة من الرياح." },
        { name: "تطوير الغردقة", desc: "تنمية سياحية عالمية." }
    ]},
    aswan: { title: "أسوان", projects: [
        { name: "مجمع بنبان للطاقة الشمسية", desc: "أكبر مشروع طاقة شمسية في العالم." },
        { name: "مشروع توشكى", desc: "استصلاح الأراضي الزراعية." }
    ]},
    beheira: { title: "البحيرة", projects: [{ name: "مشروع الدلتا الجديدة", desc: "مشروع زراعي ضخم لتحقيق الأمن الغذائي." }] },
    sharqia: { title: "الشرقية", projects: [{ name: "المنطقة الصناعية بالعاشر من رمضان", desc: "مركز صناعي كبير." }] },
    kafr: { title: "كفر الشيخ", projects: [{ name: "بركة غليون", desc: "أكبر مشروع استزراع سمكي." }] },
    gharbia: { title: "الغربية", projects: [{ name: "تطوير غزل المحلة", desc: "تحديث صناعة النسيج." }] },
    menoufia: { title: "المنوفية", projects: [{ name: "مشروعات الري", desc: "تحسين الزراعة." }] },
    beni: { title: "بني سويف", projects: [{ name: "مجمع الأسمنت", desc: "دعم الصناعة الثقيلة." }] },
    minya: { title: "المنيا", projects: [{ name: "استصلاح الأراضي", desc: "زيادة الإنتاج الزراعي." }] },
    asyut: { title: "أسيوط", projects: [{ name: "محطات الكهرباء", desc: "تعزيز الطاقة." }] },
    sohag: { title: "سوهاج", projects: [{ name: "مدينة سوهاج الجديدة", desc: "مدينة عمرانية حديثة." }] },
    qena: { title: "قنا", projects: [{ name: "تطوير الطرق", desc: "ربط الصعيد." }] },
    luxor: { title: "الأقصر", projects: [{ name: "تطوير المناطق الأثرية", desc: "دعم السياحة العالمية." }] },
    northsinai: { title: "شمال سيناء", projects: [{ name: "مشروعات تنمية سيناء", desc: "زراعة وبنية تحتية." }] },
    southsinai: { title: "جنوب سيناء", projects: [{ name: "تطوير شرم الشيخ", desc: "مدينة سياحية عالمية." }] }
};

// ==================== PROJECTS DATA ====================
var projectsData = [
    { id: 1, title: "العاصمة الإدارية الجديدة", category: "cities", emoji: "🏙️", location: "شرق القاهرة", sections: [
        { icon: "📍", title: "الموقع والتخطيط العام", content: "تقع العاصمة الإدارية الجديدة شرق القاهرة، وتم اختيار موقعها بعناية ليكون قريب من المحاور الرئيسية مثل طريق السويس وطريق العين السخنة، مما يسهل الوصول إليها من مختلف أنحاء الجمهورية. المدينة مخططة وفق أحدث معايير التخطيط العمراني العالمي، حيث تم تقسيمها إلى مناطق وظيفية واضحة تشمل مناطق إدارية، مالية، سكنية، ترفيهية، وتعليمية." },
        { icon: "🎯", title: "الرؤية والهدف الاستراتيجي", content: "المشروع يمثل تحولًا جذريًا في مفهوم إدارة الدولة، حيث يهدف إلى: نقل المؤسسات الحكومية إلى بيئة حديثة رقمية، تقليل التكدس السكاني في القاهرة، إنشاء مركز إداري ومالي عالمي، دعم التحول الرقمي في الخدمات الحكومية." },
        { icon: "🧱", title: "المكونات الرئيسية", content: "🏛️ الحي الحكومي: يضم جميع الوزارات والهيئات، يعتمد على أنظمة رقمية متقدمة، يهدف لتقليل البيروقراطية. 🏢 الحي المالي: مركز للبنوك والشركات، جذب استثمارات دولية، دعم الاقتصاد المصري. 🗼 البرج الأيقوني: ارتفاع يقارب 400 متر، أعلى برج في أفريقيا، رمز للتطور الاقتصادي. 🏘️ المناطق السكنية: مستويات مختلفة (فاخر – متوسط – اقتصادي)، خدمات متكاملة (تعليم – صحة – ترفيه)." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "جذب استثمارات ضخمة. تنشيط سوق العقارات. خلق فرص عمل في البناء والتشغيل." },
        { icon: "👥", title: "الأثر الاجتماعي", content: "تحسين جودة الحياة. تقليل الزحام. توفير بيئة حديثة للشباب." },
        { icon: "🌍", title: "الأثر البيئي", content: "استخدام تقنيات الطاقة النظيفة. تخطيط يقلل التلوث." },
        { icon: "🔮", title: "الرؤية المستقبلية", content: "من المتوقع أن تصبح العاصمة الإدارية واحدة من أهم المراكز الإدارية والاقتصادية في الشرق الأوسط." }
    ], tags: ["ذكي", "حكومي", "تكنولوجيا"] },
    { id: 2, title: "مدينه العلمين الجديدة", category: "cities", emoji: "🌆", location: "الساحل الشمالي", sections: [
        { icon: "📍", title: "الموقع", content: "تقع على الساحل الشمالي الغربي لمصر، وتمتد على مساحة كبيرة مطلة على البحر المتوسط." },
        { icon: "🎯", title: "الهدف الاستراتيجي", content: "تحويل الساحل الشمالي إلى منطقه مأهولة طوال العام. إنشاء مدينة ذكية مستدامة. دعم السياحة والاقتصاد." },
        { icon: "🧱", title: "المكونات", content: "🏢 الأبراج الساحلية: تصميمات معمارية حديثة وإطلالات مباشرة على البحر. 🎓 الجامعات: مؤسسات تعليمية حديثة وجذب الطلاب من الداخل والخارج. 🏝️ البنية السياحية: فنادق وممشى سياحي عالمي ومناطق ترفيه." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "زيادة الدخل السياحي. جذب الاستثمارات العقارية." },
        { icon: "👥", title: "الأثر الاجتماعي", content: "خلق فرص عمل. تطوير مستوى الخدمات." },
        { icon: "🔮", title: "المستقبل", content: "مدينه تنافس أهم المدن الساحلية العالمية." }
    ], tags: ["سياحة", "ساحلي", "ذكي"] },
    { id: 3, title: "مجمع بنبان للطاقة الشمسية", category: "energy", emoji: "☀️", location: "أسوان", sections: [
        { icon: "📍", title: "الموقع", content: "أسوان، جنوب مصر." },
        { icon: "🎯", title: "الهدف", content: "إنتاج طاقة نظيفة. دعم الاستدامة." },
        { icon: "⚡", title: "التفاصيل التقنية", content: "قدرة إنتاجية: 1.8 جيجاواط. مئات المحطات الشمسية. شبكة توزيع متطورة." },
        { icon: "🌍", title: "الأثر البيئي", content: "تقليل الانبعاثات. الحفاظ على البيئة." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "تقليل تكلفة الطاقة. جذب استثمارات في قطاع الطاقة." },
        { icon: "🔮", title: "المستقبل", content: "تحويل مصر إلى مركز إقليمي للطاقة النظيفة." }
    ], tags: ["طاقة متجددة", "شمسية", "استدامة"] },
    { id: 4, title: "محطة الضبعة النووية", category: "energy", emoji: "⚛️", location: "مطروح", sections: [
        { icon: "📍", title: "الموقع", content: "الضبعة – مطروح." },
        { icon: "🎯", title: "الهدف", content: "إنتاج كهرباء بكفاءة عالية. تنويع مصادر الطاقة." },
        { icon: "🧱", title: "المكونات", content: "4 مفاعلات نووية. أنظمة أمان متطورة. بنية تحتية حديثة." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "دعم الصناعة. استقرار الطاقة." },
        { icon: "👥", title: "الأثر الاجتماعي", content: "تدريب كوادر علمية. توفير وظائف." },
        { icon: "🔮", title: "المستقبل", content: "خطوة نحو التقدم العلمي والتكنولوجي." }
    ], tags: ["نووي", "تكنولوجيا", "بنية تحتية"] },
    { id: 5, title: "شبكة القطار السريع", category: "transport", emoji: "🚄", location: "جمهورية", sections: [
        { icon: "🎯", title: "الهدف", content: "تطوير النقل. ربط المدن." },
        { icon: "🛤️", title: "التفاصيل", content: "شبكة ضخمة. قطارات حديثة. سرعة عالية." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "تسهيل التجارة. دعم الاستثمار." },
        { icon: "👥", title: "الأثر الاجتماعي", content: "تقليل وقت السفر. تحسين جودة الحياة." },
        { icon: "🔮", title: "المستقبل", content: "نظام نقل عالمي داخل مصر." }
    ], tags: ["نقل", "بنية تحتية", "سكة حديد"] },
    { id: 6, title: "المونوريل", category: "transport", emoji: "🚝", location: "القاهرة الكبرى", sections: [
        { icon: "📍", title: "الموقع", content: "يمتد داخل القاهرة الكبرى ويربط بين العاصمة الإدارية ومدينة 6 أكتوبر بمناطق حيوية." },
        { icon: "🎯", title: "الهدف الاستراتيجي", content: "تقليل التكدس المروري. تطوير منظومة النقل الجماعي. إدخال وسائل نقل حديثة صديقة للبيئة." },
        { icon: "⚙️", title: "التفاصيل التقنية", content: "يعمل بالكهرباء بالكامل. بدون سائق (نظام آلي). سرعات عالية مع أمان متقدم." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "تقليل استهلاك الوقود. دعم البنية التحتية. جذب استثمارات." },
        { icon: "👥", title: "الأثر الاجتماعي", content: "راحة المواطنين. تقليل وقت التنقل." },
        { icon: "🔮", title: "المستقبل", content: "جزء من شبكة نقل ذكية متكاملة داخل القاهرة." }
    ], tags: ["نقل جماعي", "كهربائي", "حضري"] },
    { id: 7, title: "المنطقة الاقتصادية لقناة السويس", category: "industrial", emoji: "🌍", location: "قناة السويس", sections: [
        { icon: "📍", title: "الموقع", content: "تمتد حول قناة السويس، أحد أهم الممرات الملاحية في العالم." },
        { icon: "🎯", title: "الهدف", content: "تحويل مصر لمركز صناعي ولوجستي عالمي. استغلال الموقع الجغرافي المميز." },
        { icon: "🧱", title: "المكونات", content: "موانئ حديثة. مناطق صناعية. مراكز لوجستية." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "زيادة الصادرات. جذب الشركات العالمية. دعم الاقتصاد القومي." },
        { icon: "👥", title: "الأثر الاجتماعي", content: "خلق فرص عمل. تطوير المناطق المحيطة." },
        { icon: "🔮", title: "المستقبل", content: "واحدة من أهم المناطق الاقتصادية عالمياً." }
    ], tags: ["اقتصادي", "صناعي", "لوجستي"] },
    { id: 8, title: "مشروع الدلتا الجديدة", category: "industrial", emoji: "🌾", location: "غرب الدلتا", sections: [
        { icon: "📍", title: "الموقع", content: "غرب الدلتا." },
        { icon: "🎯", title: "الهدف", content: "زيادة الرقعة الزراعية. تحقيق الأمن الغذائي." },
        { icon: "🧱", title: "التفاصيل", content: "شبكات ري حديثة. محطات معالجة مياه." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "تقليل الاستيراد. دعم الاقتصاد الزراعي." },
        { icon: "👥", title: "الأثر الاجتماعي", content: "توفير فرص عمل. تنمية الريف." },
        { icon: "🔮", title: "المستقبل", content: "قاعدة أساسية للأمن الغذائي في مصر." }
    ], tags: ["زراعة", "أمن غذائي", "تنمية"] },
    { id: 9, title: "مشروع توشكى", category: "industrial", emoji: "🌱", location: "أسوان", sections: [
        { icon: "📍", title: "الموقع", content: "جنوب مصر – أسوان." },
        { icon: "🎯", title: "الهدف", content: "استصلاح الصحراء. التوسع الزراعي." },
        { icon: "🧱", title: "المكونات", content: "قنوات ري. أراضي زراعية ضخمة." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "زيادة الإنتاج. تقليل الاستيراد." },
        { icon: "👥", title: "الأثر الاجتماعي", content: "خلق فرص عمل. تنمية الصعيد." },
        { icon: "🔮", title: "المستقبل", content: "تحويل الصحراء إلى مناطق إنتاج." }
    ], tags: ["زراعة", "تنمية", "صعيد مصر"] },
    { id: 10, title: "المتحف المصري الكبير", category: "tourism", emoji: "🏛️", location: "الجيزة", sections: [
        { icon: "📍", title: "الموقع", content: "بالقرب من أهرامات الجيزة." },
        { icon: "🎯", title: "الهدف", content: "عرض الحضارة المصرية للعالم." },
        { icon: "🧱", title: "التفاصيل", content: "أكبر متحف آثار في العالم. عرض كامل لمجموعه توت عنخ آمون." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "جذب ملايين السياح. زيادة الدخل القومي." },
        { icon: "👥", title: "الأثر الثقافي", content: "نشر التراث المصري. تعزيز الهوية." },
        { icon: "🔮", title: "المستقبل", content: "واحد من أهم المزارات السياحية عالمياً." }
    ], tags: ["ثقافة", "سياحة", "تراث"] },
    { id: 11, title: "مدينه الجلالة", category: "tourism", emoji: "🏗️", location: "الجلالة", sections: [
        { icon: "📍", title: "الموقع", content: "هضبة الجلالة." },
        { icon: "🎯", title: "الهدف", content: "إنشاء مدينة متكاملة على الجبال." },
        { icon: "🧱", title: "المكونات", content: "جامعه الجلالة. منتجعات سياحية. تلفريك." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "دعم السياحة. جذب استثمارات." },
        { icon: "👥", title: "الأثر الاجتماعي", content: "فرص عمل. تطوير المنطقة." },
        { icon: "🔮", title: "المستقبل", content: "مدينه سياحية وتعليمية عالمية." }
    ], tags: ["سياحة", "تعليم", "منتجعات"] },
    { id: 12, title: "مدينه المنصورة الجديدة", category: "cities", emoji: "🏙️", location: "الدقهلية", sections: [
        { icon: "📍", title: "الموقع", content: "الدقهلية." },
        { icon: "🎯", title: "الهدف", content: "إنشاء مدينة حديثة." },
        { icon: "🧱", title: "المكونات", content: "كورنيش. مناطق سكنية. جامعات." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "جذب سكان واستثمارات." },
        { icon: "👥", title: "الأثر الاجتماعي", content: "تحسين المعيشة." },
        { icon: "🔮", title: "المستقبل", content: "مدينه ساحلية متطورة." }
    ], tags: ["ذكي", "دلتا", "حضري"] },
    { id: 13, title: "مدينه الروبيكي للجلود", category: "industrial", emoji: "🏭", location: "القاهرة", sections: [
        { icon: "📍", title: "الموقع", content: "القاهرة." },
        { icon: "🎯", title: "الهدف", content: "تطوير صناعة الجلود." },
        { icon: "🧱", title: "المكونات", content: "مصانع حديثة. مناطق إنتاج." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "زيادة الصادرات." },
        { icon: "👥", title: "الأثر الاجتماعي", content: "تحسين بيئة العمل." }
    ], tags: ["صناعي", "جلود", "تصدير"] },
    { id: 14, title: "مدينه دمياط للأثاث", category: "industrial", emoji: "🪑", location: "دمياط", sections: [
        { icon: "📍", title: "الموقع", content: "دمياط." },
        { icon: "🎯", title: "الهدف", content: "تطوير صناعة الأثاث." },
        { icon: "💰", title: "الأثر الاقتصادي", content: "دعم التصدير. تحسين الإنتاج." }
    ], tags: ["صناعي", "أثاث", "حرف"] },
    { id: 15, title: "محور روض الفرج", category: "transport", emoji: "🌉", location: "القاهرة", sections: [
        { icon: "📍", title: "الموقع", content: "القاهرة." },
        { icon: "🎯", title: "الهدف", content: "تقليل الزحام." },
        { icon: "🧱", title: "المميزات", content: "تصميم عالمي. من أعرض الكباري." },
        { icon: "💰", title: "الأثر", content: "تسهيل الحركة." }
    ], tags: ["بنية تحتية", "نقل", "حضري"] },
    { id: 16, title: "كوبري تحيا مصر", category: "transport", emoji: "🌉", location: "نهر النيل", sections: [
        { icon: "📍", title: "الموقع", content: "نهر النيل." },
        { icon: "🎯", title: "الهدف", content: "تطوير النقل." },
        { icon: "💰", title: "الأثر", content: "تقليل التكدس." }
    ], tags: ["بنية تحتية", "جسر", "هندسة"] },
    { id: 17, title: "مزارع الرياح بجبل الزيت", category: "energy", emoji: "🌬️", location: "البحر الأحمر", sections: [
        { icon: "📍", title: "الموقع", content: "البحر الأحمر." },
        { icon: "🎯", title: "الهدف", content: "إنتاج طاقة نظيفة." },
        { icon: "💰", title: "الأثر", content: "تقليل التلوث." }
    ], tags: ["طاقة متجددة", "رياح", "استدامة"] },
    { id: 18, title: "تطوير العين السخنة", category: "tourism", emoji: "🏖️", location: "البحر الأحمر", sections: [
        { icon: "📍", title: "الموقع", content: "البحر الأحمر." },
        { icon: "🎯", title: "الهدف", content: "تطوير سياحي وصناعي." },
        { icon: "💰", title: "الأثر", content: "جذب استثمارات." }
    ], tags: ["سياحة", "صناعي", "ساحلي"] },
    { id: 19, title: "مدينه حدائق العاصمة", category: "cities", emoji: "🏙️", location: "قرب العاصمة الإدارية", sections: [
        { icon: "📍", title: "الموقع", content: "قرب العاصمة الإدارية." },
        { icon: "🎯", title: "الهدف", content: "سكن متوسط." },
        { icon: "💰", title: "الأثر", content: "حل أزمة الإسكان." }
    ], tags: ["إسكان", "أخضر", "حضري"] }
];

// ==================== FUTURE PROJECTS ====================
var futureProjects = [
    { num: "1", title: "وادي السيليكون المصري لرقائق أشباه الموصلات", blocks: [
        { title: "الهدف", content: "تحويل الرمال البيضاء المصرية إلى رقائق إلكترونية." },
        { title: "لماذا هذا المشروع؟", content: "تمتلك مصر في سيناء والشرقية أنقى أنواع الرمال البيضاء في العالم (نسبة سيليكون تصل لـ 99%). بدلاً من تصديرها كمادة خام بـ 20 دولاراً للطن، يمكن معالجتها لتصبح رقائق تدخل في صناعة الموبايلات والسيارات." },
        { title: "العائد الاقتصادي", content: "توطين صناعة هي الأغلى عالمياً حالياً. خلق جيل جديد من مهندسي تصميم الدوائر المتكاملة. جذب شركات التكنولوجيا العملاقة لفتح مصانعها في مصر." }
    ]},
    { num: "2", title: "البطارية الخضراء للقارة العجوز (Green Hydrogen)", blocks: [
        { title: "الهدف", content: "أن تصبح مصر المورد الأول للهيدروجين الأخضر لأوروبا." },
        { title: "تفاصيل المشروع", content: "استغلال طاقة الرياح في خليج السويس والطاقة الشمسية في أسوان لتشغيل محطات تحليل مياه البحر واستخراج الهيدروجين الأخضر كوقود نظيف." },
        { title: "الميزة التنافسية", content: "الموقع: القرب الشديد من الأسواق الأوروبية. قناة السويس: تحويل المجرى الملاحي لأكبر مركز لتموين السفن بالوقود الأخضر في العالم." }
    ]},
    { num: "3", title: "ممر البيانات العالمي (Digital Suez Canal)", blocks: [
        { title: "الهدف", content: "تحويل مصر من مجرد ممر لكابلات الإنترنت إلى مركز تخزين ومعالجة للبيانات." },
        { title: "الفكرة", content: "يمر عبر مصر حوالي 17 كابل إنترنت بحري يربط الشرق بالغرب. المشروع يهدف لإنشاء مزارع بيانات عملاقة في المنطقة الاقتصادية لقناة السويس." },
        { title: "الفوائد", content: "استضافة خوادم شركات مثل Google, Amazon, Meta داخل مصر. تحسين سرعة الإنترنت المحلي بشكل ثوري." }
    ]},
    { num: "4", title: "ناطحات السحاب الزراعية (Vertical Farming)", blocks: [
        { title: "الهدف", content: "تحقيق الاكتفاء الذاتي الغذائي بأقل استهلاك للمياه." },
        { title: "آلية العمل", content: "إنشاء مجمعات زراعية رأسية داخل المدن الكبرى تعتمد على تكنولوجيا الهيدروبونيك." },
        { title: "المميزات", content: "توفير 95% من مياه الري. إنتاج محاصيل أورجانيك طوال العام. توفير تكاليف النقل." }
    ]},
    { num: "5", title: "عاصمة صناعة النقل الكهربائي في أفريقيا", blocks: [
        { title: "الهدف", content: "تصنيع البطارية الليثيوم والسيارة الكهربائية بالكامل محلياً." },
        { title: "خطة المشروع", content: "إنشاء مجمع صناعي متكامل لإنتاج الحافلات والسيارات الكهربائية، مع التركيز على صناعة البطاريات." },
        { title: "لماذا الآن؟", content: "أفريقيا سوق واعد جداً للنقل الرخيص والمستدام، ومصر تمتلك اتفاقيات تجارة حرة." }
    ]}
];

// ==================== UTILITIES ====================
function $(id) { return document.getElementById(id); }
function $all(sel) { return document.querySelectorAll(sel); }

// ==================== NAVIGATION ====================
function goTo(pageId) {
    $all('.page').forEach(p => p.classList.remove('active'));
    $all('.nav-link').forEach(l => l.classList.remove('active'));
    var page = $('page-' + pageId);
    if (page) {
        page.classList.add('active');
        var link = $('navLinks').querySelector('[onclick*="' + pageId + '"]');
        if (link) link.classList.add('active');
    }
    $('navLinks').classList.remove('active');
    $('mobileToggle').classList.remove('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== MOBILE ====================
 $('mobileToggle').addEventListener('click', function() {
    this.classList.toggle('active');
    $('navLinks').classList.toggle('active');
});

// ==================== SCROLL ====================
window.addEventListener('scroll', () => $('navbar').classList.toggle('scrolled', scrollY > 40));

// ==================== PARTICLES ====================
function initParticles() {
    var c = $('particlesContainer');
    for (var i = 0; i < 25; i++) {
        var p = document.createElement('div');
        p.className = 'particle ' + (i % 3 === 0 ? 'particle-large' : i % 2 === 0 ? 'particle-medium' : 'particle-small');
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 20 + 's';
        c.appendChild(p);
    }
}

// ==================== PROJECTS ====================
function renderProjects(filter = 'all') {
    var f = filter === 'all' ? projectsData : projectsData.filter(p => p.category === filter);
    $('projectsGrid').innerHTML = f.map(p => {
        var secs = p.sections.map(s => 
            '<div class="project-section"><div class="project-section-header"><span class="project-section-icon">' + s.icon + '</span><h4 class="project-section-title">' + s.title + '</h4></div><p class="project-section-content">' + s.content + '</p></div>'
        ).join('');
        var tags = p.tags.map(t => '<span class="project-tag">' + t + '</span>').join('');
        return '<article class="project-card" onclick="showAI(' + p.id + ')"><div class="project-header"><span class="project-emoji">' + p.emoji + '</span><h3 class="project-title">' + p.title + '</h3><div class="project-location"><svg viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>' + p.location + '</div></div><div class="project-body">' + secs + '<div class="project-tags">' + tags + '</div></div></article>';
    }).join('');
}

 $all('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        $all('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        renderProjects(this.dataset.filter);
    });
});

function showAI(id) {
    var p = projectsData.find(x => x.id === id);
    if (p) { $('aiInput').value = p.title; processAI(); goTo('ai'); }
}

// ==================== MAP ====================
function initMap() {
    var list = $('governoratesList');
    list.innerHTML = Object.keys(mapData).map(id => {
        var g = mapData[id];
        return '<div class="governorate-item" data-id="' + id + '"><span class="governorate-name">' + g.title + '</span><span class="governorate-count">' + g.projects.length + '</span></div>';
    }).join('');
    
    $all('.governorate-item').forEach(item => {
        item.addEventListener('click', function() {
            $all('.governorate-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            var d = mapData[this.dataset.id];
            if (d) {
                $('detailsTitle').textContent = d.title;
                $('detailsSubtitle').textContent = '';
                $('detailsProjects').innerHTML = d.projects.map(p => 
                    '<div class="map-project-card" onclick="goToProject(\'' + p.name + '\')"><h4>' + p.name + '</h4><p>' + p.desc + '</p></div>'
                ).join('');
                $('mapEmpty').classList.add('hidden');
                $('mapDetails').classList.remove('hidden');
            }
        });
    });
}

function goToProject(name) { $('aiInput').value = name; processAI(); goTo('ai'); }

// ==================== FUTURE ====================
function renderFuture() {
    $('futureGrid').innerHTML = futureProjects.map(p => {
        var blocks = p.blocks.map(b => 
            '<div class="future-block"><div class="future-block-title">' + b.title + '</div><div class="future-block-content">' + b.content + '</div></div>'
        ).join('');
        return '<div class="future-card"><div class="future-header"><div class="future-number">' + p.num + '</div><h3 class="future-title">' + p.title + '</h3></div><div class="future-body">' + blocks + '</div></div>';
    }).join('');
}

// ==================== AI ====================
function processAI() {
    var q = $('aiInput').value.toLowerCase().trim();
    if (!q) { $('aiResult').classList.add('hidden'); return; }
    
    var found = projectsData.find(p => 
        p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q) || 
        p.tags.some(t => t.includes(q)) || p.sections.some(s => s.content.toLowerCase().includes(q))
    );
    
    if (found) {
        var secs = found.sections.map(s => 
            '<div class="ai-section-block"><div class="ai-section-header"><span class="ai-section-icon">' + s.icon + '</span><h4 class="ai-section-title">' + s.title + '</h4></div><p class="ai-section-content">' + s.content + '</p></div>'
        ).join('');
        $('aiResult').innerHTML = '<div class="ai-result-header"><div class="ai-result-icon"><svg viewBox="0 0 24 24"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg></div><h3 class="ai-result-title">' + found.emoji + ' ' + found.title + '</h3></div><div class="ai-result-body">' + secs + '</div>';
        $('aiResult').classList.remove('hidden');
    } else {
        $('aiResult').innerHTML = '<div style="padding:1.5rem;text-align:center;color:var(--text-muted);">لم يتم العثور على نتائج</div>';
        $('aiResult').classList.remove('hidden');
    }
}

 $('aiSendBtn').addEventListener('click', processAI);
 $('aiInput').addEventListener('keypress', e => { if (e.key === 'Enter') processAI(); });
 $all('.suggestion-btn').forEach(btn => {
    btn.addEventListener('click', function() { $('aiInput').value = this.dataset.query; processAI(); });
});

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    renderProjects('all');
    initMap();
    renderFuture();
});