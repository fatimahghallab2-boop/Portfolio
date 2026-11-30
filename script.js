const translations = {
    en:{
        name:"Fatimah",home:"Home",about:"About",skills:"Skills",projects:"Projects",
        contact:"Contact",lang_btn: "العربية",
        heroName:"Fatimah ALGhallab", work:"Front-End Developer", words:"Designing. Coding. Creating.", myCv:"Download CV", contactSection:"Contact Me", aboutSection:"About me",
        aboutMe:"About Me",aboutText: `I'm a Junior Front-End Developer and a Programming and Smart Devices graduate.
            I enjoy turning ideas into interactive and user-friendly web experiences.
            I'm passionate about web development, constantly learning new technologies,
            and improving my skills to build creative and meaningful digital experiences.`,
        education: "Education", uniName: "Imam Abdulrahman Bin Faisal University", major:"Diploma in Programming and Smart Devices", aboutYear: "2023 - 2025",
        skillsTitle: "Skills",projectsTitle:"Projects", frontendGroup: "Front-End", toolsGroup: "Tools", learningGroup: "Currently Learning",
        fgType: "Social Media Web Application",
        fgDesc: "A responsive social media web application that allows users to register, log in, create and manage posts, upload images, and interact through comments. Built with JavaScript and integrated with REST APIs using Axios.",
        menuType: "Restaurant Menu Website",
        menuDesc: "A responsive restaurant menu website featuring dynamic menu cards and category-based filtering. Designed with a custom visual identity to create an elegant and user-friendly browsing experience.",
        trackerType: "Expense Management App",
        trackerDesc: "A responsive expense tracking application that allows users to add and manage expenses, calculate totals, and organize spending. Built using JavaScript with LocalStorage to save data.",
        contactTitle: "Let's Create Something Together",
        contactDesc: "Every great idea starts with a conversation. Let's turn yours into something meaningful!",
        fullName: "Full Name",
        emailAddress: "Email Address",
        yourMessage: "Your Message",
        sendMessage: "Let's Talk!",
        successMessage: "Your message has been sent successfully! ✨",
        errorMessage: "Something went wrong. Please try again.",
        hello:"Hello I'm",
        footerText: "© 2026 Fatimah Alghallab"
    },
    ar:{
        name:"فاطمة",home:"الرئيسية",about:"عني",skills:"المهارات",projects:"المشاريع",
        contact:"التواصل",lang_btn: "English",
        heroName:"فاطمة آل غلاب", work:"مطورة واجهات أمامية", words:"أصمم. أبرمج. أبدع.", myCv:"تحميل السيرة الذاتية", contactSection:"تواصل معي",aboutSection:"نبذة عني",
        aboutMe:"نبذة عني",aboutText: `أنا مطوّرة واجهات أمامية، وخريجة تخصص البرمجة وتطبيقات الأجهزة الذكية. أستمتع بتحويل الأفكار إلى تجارب رقمية تفاعلية وسهلة الاستخدام، وأهتم ببناء مواقع تجمع بين التصميم الجذاب والوظائف العملية. أسعى باستمرار إلى تطوير مهاراتي واستكشاف تقنيات جديدة، وتحويل ما أتعلمه إلى مشاريع وتجارب واقعية.`,
        education: "التعليم", uniName: "جامعة الإمام عبدالرحمن بن فيصل", major:"دبلوم البرمجة وتطبيقات الأجهزة الذكية", aboutYear: "2023 - 2025",
        skillsTitle: "المهارات",projectsTitle:"المشاريع", frontendGroup: "تطوير الواجهات الأمامية", toolsGroup: "الأدوات والتقنيات", learningGroup: "أتعلم حالياً",
        fgType: "تطبيق تواصل اجتماعي",
        fgDesc: "تطبيق تواصل اجتماعي متجاوب يتيح للمستخدمين إنشاء الحسابات وتسجيل الدخول، ونشر المنشورات وإدارتها مع إمكانية رفع الصور والتفاعل عبر التعليقات. تم تطويره باستخدام JavaScript وربطه بواجهات REST API باستخدام Axios.",
        menuType: "موقع قائمة مطعم",
        menuDesc: "موقع إلكتروني متجاوب لقائمة مطعم، يتميز ببطاقات أطباق تُنشأ ديناميكيًا وإمكانية تصفية الأصناف حسب الفئات. صُمم بهوية بصرية مخصصة لتوفير تجربة تصفح أنيقة وسهلة الاستخدام.",
        trackerType: "تطبيق إدارة المصروفات",
        trackerDesc: "تطبيق متجاوب لتتبع المصروفات وإدارتها، يتيح للمستخدم إضافة المصروفات وحساب إجمالي الإنفاق وتنظيم النفقات. تم تطويره باستخدام JavaScript مع LocalStorage لحفظ البيانات.",
        contactTitle: "لنصنع شيئًا مميزًا معًا",
        contactDesc: "كل فكرة رائعة تبدأ بمحادثة. لنجعل فكرتك واقعًا مميزًا!",
        fullName: "الاسم الكامل",
        emailAddress: "البريد الإلكتروني",
        yourMessage: "رسالتك",
        sendMessage: "لنتحدث!",
        successMessage: "تم إرسال رسالتك بنجاح! ✨",
        errorMessage: "حدث خطأ، يرجى المحاولة مرة أخرى.",
        hello:"أهلًا أنا",
        footerText: "© فاطمة آل غلاب 2026"
    }
}
function setLanguage(lang){
    const elements = document.querySelectorAll("[data-lang]");
    elements.forEach(function(el){
        const key = el.dataset.lang;
        el.textContent = translations[lang][key];
    });
    document.documentElement.lang = lang;
    document.documentElement.dir = lang =="ar" ? "rtl" : "ltr";
    localStorage.setItem("lang",lang);
}
document.getElementById("btn-lang").addEventListener("click",function(){
    const current = document.documentElement.lang;
    setLanguage(current === "en" ? "ar" : "en");
})
setLanguage(localStorage.getItem("lang") || "en" );
const serviceID = "service_7zjq8w7";
const templateID = "template_8xdhrqr";
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function(e){
    e.preventDefault();

    emailjs.sendForm(serviceID, templateID, contactForm)
    .then((response) => {
        formMessage.textContent = translations[document.documentElement.lang].successMessage;
        setTimeout(function(){
            formMessage.textContent = "";
        }, 4000);
        contactForm.reset();
    })
    .catch((error) => {
    console.log("ERROR!");
    formMessage.textContent = translations[document.documentElement.lang].errorMessage;
    console.log(error);

    setTimeout(function(){
        formMessage.textContent = "";
    }, 4000);
});
});
