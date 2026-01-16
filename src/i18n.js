import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      // Navbar
      nav: {
        home: "Home",
        about: "About Us",
        products: "Products",
        contact: "Contact Us",
      },

      // Home Page
      home: {
        bannerTitle: "OUR NATURAL SPRING WATER",
        bannerSubtitle: "Pure Water from Bhairab Kunda",
        findSource: "FIND OUR SOURCE",
        learnMore: "Learn More",

        whoWeAre: "WHO WE ARE",
        whoWeAreText:
          "Bhairabkunda Spring Water Pvt. Ltd. sources pure natural spring water from the pristine Himalayan region of Sindhupalchowk, Nepal. We are committed to providing the highest quality natural spring water while supporting local communities and protecting our environment.",

        waterSpecial: "WHAT MAKES OUR WATER SO SPECIAL",
        protectedSource: "Protected Source",
        protectedSourceText:
          "Sourced from natural springs in Sindhupalchowk, surrounded by pristine Himalayan nature",
        bpaFree: "BPA-FREE Bottles",
        bpaFreeText:
          "Our bottles are made from 100% recyclable materials with no harmful chemicals",
        bottledAtSource: "Bottled at the Source",
        bottledAtSourceText:
          "Water is bottled directly at the natural spring, preserving its purity",
        naturalWater: "Natural Spring Water",
        naturalWaterText: "Naturally filtered, rich in essential minerals",
        ourPeople: "Our People",
        ourPeopleText:
          "Supporting local communities while preserving their heritage",
        microFiltered: "Quality Filtered",
        microFilteredText:
          "Advanced filtration while maintaining natural mineral balance",

        sustainability: "SUSTAINABILITY IN ACTION",
        sustainabilityText:
          "At Bhairabkunda Spring Water, we are committed to environmental protection and community support. We use sustainable practices in our operations and work closely with local communities to ensure the long-term preservation of our water source.",

        commitment: "OUR COMMITMENT",
        commitmentText:
          "We are dedicated to bringing you pure, natural spring water while protecting the environment and supporting the communities that make our work possible. Every bottle represents our commitment to quality, sustainability, and social responsibility.",

        seeStories: "SEE MORE STORIES",
        viewAll: "VIEW ALL",

        recruitment: "WANT TO JOIN OUR TEAM? WE'RE RECRUITING",
        recruitmentText:
          "Join our growing team! We offer competitive compensation and benefits while working to bring pure spring water to communities across Nepal.",

        findProducts: "FIND BHAIRABKUNDA PRODUCTS NEAR YOU",

        // Footer
        footer: {
          company: "Company",
          aboutUs: "About Us",
          sustainability: "Sustainability",
          contact: "Contact",
          products: "Products",
          springWater: "Natural Spring Water",
          findStore: "Find a Store",
          connect: "Connect",
          facebook: "Facebook",
          instagram: "Instagram",
          copyright:
            "© 2026 Bhairabkunda Spring Water Pvt. Ltd. All Rights Reserved.",
        },
      },

      // About Page
      about: {
        title: "ABOUT US",
        subtitle:
          "Learn about our journey and commitment to bringing you the purest spring water",

        ourStory: "Our Story",
        ourStoryText1:
          "Bhairabkunda Spring Water Pvt. Ltd. is sourced from natural springs in the pristine Himalayan region of Sindhupalchowk, Nepal. Our water source has been known for its exceptional purity and quality for generations.",
        ourStoryText2:
          "Our company was founded with a mission to share this exceptional natural spring water with communities across Nepal while protecting its source and supporting the local communities that have been its guardians.",

        commitment: "Our Commitment",
        commitmentText1:
          "We are committed to sustainable practices that protect both the environment and our natural water source. Every bottle is produced with minimal environmental impact, using 100% recyclable materials.",
        commitmentText2:
          "As a locally-owned company, we prioritize the protection of our water source and the well-being of local communities.",

        community: "Community Support",
        communityText:
          "We work closely with local communities in Sindhupalchowk, providing employment opportunities and supporting local development initiatives. A portion of our proceeds goes directly to preserving the natural habitat and improving the lives of those who call this region home.",

        promise: "Our Promise",
        promiseText:
          "We promise to deliver water that is pure and natural—bottled at the source and naturally filtered. Every bottle connects you to one of Nepal's pristine water sources.",

        values: "Our Core Values",
        purity: "Purity",
        purityText:
          "We never compromise on the quality and purity of our water",
        sustainability: "Sustainability",
        sustainabilityText:
          "Environmental protection is at the heart of everything we do",
        communityValue: "Community",
        communityValueText:
          "We support and empower the local communities we work with",
        integrity: "Integrity",
        integrityText:
          "We operate with transparency and honesty in all our practices",
      },

      // Products Page
      products: {
        title: "OUR PRODUCTS",
        subtitle: "Premium Natural Spring Water from the Himalayas",

        intro: "Pure Water, Multiple Formats",
        introText:
          "Bhairabkunda Spring Water is available in various sizes to suit your needs, whether you're at home, at the office, or on the go. Every bottle contains the same pure, naturally filtered water from our source.",

        bottle500ml: "500ml Bottles",
        bottle500mlDesc: "Perfect for on-the-go hydration",
        bottle1L: "1 Liter Bottles",
        bottle1LDesc: "Ideal for daily consumption",
        bottle5L: "5 Liter Jugs",
        bottle5LDesc: "Great for families and offices",

        single: "Single bottles",
        pack12: "12-pack cases",
        pack24: "24-pack cases",
        pack6: "6-pack cases",
        individual: "Individual jugs",
        handles: "Convenient handles",
        resealable: "Resealable caps",

        features: "All Our Products Feature",
        bpaFree: "BPA-Free Bottles",
        bpaFreeText: "100% recyclable and safe",
        availability: "Easy Availability",
        availabilityText: "Available at stores nationwide",
        sealedAtSource: "Sealed at Source",
        sealedAtSourceText: "Bottled directly at the spring source",

        bulkOrders: "Bulk Orders & Corporate Solutions",
        bulkText:
          "Looking to provide premium water for your business, event, or organization? We offer special pricing for bulk orders and can create custom solutions for your needs.",
        contactBulk: "Contact Us for Bulk Orders",
      },

      // Contact Page
      contact: {
        title: "CONTACT US",
        subtitle: "We'd love to hear from you. Get in touch with us today!",

        getInTouch: "Get In Touch",
        getInTouchText:
          "Have questions about our products, bulk orders, or want to learn more about Bhairabkunda Spring Water? We're here to help!",

        location: "Our Location",
        locationText: "Sindhupalchowk District\nNepal",

        phone: "Phone",
        phoneText: "+977-XXX-XXXXXX\nMon-Fri, 9AM-5PM NPT",

        email: "Email",
        emailText: "info@bhairabkunda.com\nsupport@bhairabkunda.com",

        sendMessage: "Send Us A Message",
        fullName: "Full Name",
        fullNamePlaceholder: "Enter your name",
        emailAddress: "Email Address",
        emailPlaceholder: "Enter your email",
        subject: "Subject",
        subjectPlaceholder: "What is this regarding?",
        message: "Message",
        messagePlaceholder: "Tell us more about your inquiry...",
        sendButton: "Send Message",

        findUs: "Find Us",
        mapLocation: "Sindhupalchowk, Nepal",
        mapNote: "Natural spring water source",
      },
    },
  },
  ne: {
    translation: {
      // Navbar
      nav: {
        home: "गृह पृष्ठ",
        about: "हाम्रो बारेमा",
        products: "उत्पादनहरू",
        contact: "सम्पर्क",
      },

      // Home Page
      home: {
        bannerTitle: "हाम्रो प्राकृतिक पानी",
        bannerSubtitle: "भैरबकुण्डको शुद्ध पानी",
        findSource: "स्रोत खोज्नुहोस्",
        learnMore: "थप जान्नुहोस्",

        whoWeAre: "हामी को हौं",
        whoWeAreText:
          "भैरबकुण्ड स्प्रिङ वाटर प्रा.लि. नेपालको सिन्धुपाल्चोक जिल्लाको प्राकृतिक हिमालय क्षेत्रबाट शुद्ध प्राकृतिक पानी प्राप्त गर्दछ। हामी स्थानीय समुदायलाई समर्थन गर्दै र हाम्रो वातावरणको संरक्षण गर्दै उच्चतम गुणस्तरको प्राकृतिक पानी प्रदान गर्न प्रतिबद्ध छौं।",

        waterSpecial: "हाम्रो पानी किन विशेष छ",
        protectedSource: "संरक्षित स्रोत",
        protectedSourceText:
          "सिन्धुपाल्चोकको प्राकृतिक मूलबाट, हिमालयको शुद्ध प्रकृतिले घेरिएको",
        bpaFree: "BPA-रहित बोतल",
        bpaFreeText:
          "हाम्रो बोतलहरू हानिकारक रसायनहरू बिना १००% पुनर्चक्रण योग्य सामग्रीबाट बनेका छन्",
        bottledAtSource: "स्रोतमा बोतल",
        bottledAtSourceText:
          "पानी सीधै प्राकृतिक मूलमा बोतल गरिन्छ, यसको शुद्धता जोगाउँदै",
        naturalWater: "प्राकृतिक पानी",
        naturalWaterText:
          "प्राकृतिक रूपमा फिल्टर गरिएको, आवश्यक खनिजहरूले भरिपूर्ण",
        ourPeople: "हाम्रा मानिसहरू",
        ourPeopleText:
          "स्थानीय समुदायलाई समर्थन गर्दै उनीहरूको सम्पदा संरक्षण गर्दै",
        microFiltered: "गुणस्तर फिल्टर",
        microFilteredText:
          "प्राकृतिक खनिज सन्तुलन कायम राख्दै उन्नत फिल्ट्रेसन",

        sustainability: "दिगोपनमा कार्य",
        sustainabilityText:
          "भैरबकुण्ड स्प्रिङ वाटरमा, हामी वातावरण संरक्षण र समुदाय समर्थनमा प्रतिबद्ध छौं। हामी हाम्रो सञ्चालनमा दिगो अभ्यासहरू प्रयोग गर्छौं र हाम्रो पानी स्रोतको दीर्घकालीन संरक्षण सुनिश्चित गर्न स्थानीय समुदायसँग नजिकबाट काम गर्छौं।",

        commitment: "हाम्रो प्रतिबद्धता",
        commitmentText:
          "हामी वातावरण संरक्षण गर्दै र हाम्रो कामलाई सम्भव बनाउने समुदायहरूलाई समर्थन गर्दै तपाईंलाई शुद्ध, प्राकृतिक पानी ल्याउन समर्पित छौं। प्रत्येक बोतलले गुणस्तर, दिगोपन र सामाजिक उत्तरदायित्वप्रति हाम्रो प्रतिबद्धता प्रतिनिधित्व गर्दछ।",

        seeStories: "थप कथाहरू हेर्नुहोस्",
        viewAll: "सबै हेर्नुहोस्",

        recruitment: "हाम्रो टोलीमा सामेल हुन चाहनुहुन्छ? हामी भर्ती गर्दैछौं",
        recruitmentText:
          "हाम्रो बढ्दो टोलीमा सामेल हुनुहोस्! हामी नेपालभरका समुदायहरूमा शुद्ध पानी ल्याउने काम गर्दै प्रतिस्पर्धात्मक क्षतिपूर्ति र लाभहरू प्रदान गर्छौं।",

        findProducts: "नजिकैको भैरबकुण्ड उत्पादनहरू फेला पार्नुहोस्",

        // Footer
        footer: {
          company: "कम्पनी",
          aboutUs: "हाम्रो बारेमा",
          sustainability: "दिगोपन",
          contact: "सम्पर्क",
          products: "उत्पादनहरू",
          springWater: "प्राकृतिक पानी",
          findStore: "पसल खोज्नुहोस्",
          connect: "जडान",
          facebook: "फेसबुक",
          instagram: "इन्स्टाग्राम",
          copyright:
            "© २०२६ भैरबकुण्ड स्प्रिङ वाटर प्रा.लि. सर्वाधिकार सुरक्षित।",
        },
      },

      // About Page
      about: {
        title: "हाम्रो बारेमा",
        subtitle:
          "तपाईंलाई सबैभन्दा शुद्ध पानी ल्याउने हाम्रो यात्रा र प्रतिबद्धताको बारेमा जान्नुहोस्",

        ourStory: "हाम्रो कथा",
        ourStoryText1:
          "भैरबकुण्ड स्प्रिङ वाटर प्रा.लि. नेपालको सिन्धुपाल्चोक जिल्लाको प्राकृतिक हिमालय क्षेत्रको प्राकृतिक मूलबाट प्राप्त गरिन्छ। हाम्रो पानीको स्रोत पुस्तौंदेखि यसको असाधारण शुद्धता र गुणस्तरका लागि परिचित छ।",
        ourStoryText2:
          "हाम्रो कम्पनी यो असाधारण प्राकृतिक पानीलाई नेपालभरका समुदायहरूसँग साझेदारी गर्ने मिशनका साथ स्थापना भएको थियो, यसको स्रोतको संरक्षण गर्दै र यसको संरक्षक भएका स्थानीय समुदायहरूलाई समर्थन गर्दै।",

        commitment: "हाम्रो प्रतिबद्धता",
        commitmentText1:
          "हामी वातावरण र हाम्रो प्राकृतिक पानी स्रोत दुवैको संरक्षण गर्ने दिगो अभ्यासहरूप्रति प्रतिबद्ध छौं। प्रत्येक बोतल न्यूनतम वातावरणीय प्रभावका साथ, १००% पुनर्चक्रण योग्य सामग्री प्रयोग गरेर उत्पादन गरिन्छ।",
        commitmentText2:
          "स्थानीय स्वामित्वको कम्पनीको रूपमा, हामी हाम्रो पानी स्रोतको संरक्षण र स्थानीय समुदायहरूको कल्याणलाई प्राथमिकता दिन्छौं।",

        community: "समुदाय समर्थन",
        communityText:
          "हामी सिन्धुपाल्चोकका स्थानीय समुदायहरूसँग नजिकबाट काम गर्छौं, रोजगारीका अवसरहरू प्रदान गर्दै र स्थानीय विकास पहलहरूलाई समर्थन गर्दै। हाम्रो आम्दानीको एक अंश प्राकृतिक बासस्थान संरक्षण र यस क्षेत्रलाई घर भनेर बोलाउनेहरूको जीवन सुधार गर्न प्रत्यक्ष रूपमा जान्छ।",

        promise: "हाम्रो प्रतिज्ञा",
        promiseText:
          "हामी शुद्ध र प्राकृतिक पानी प्रदान गर्ने प्रतिज्ञा गर्दछौं—स्रोतमा बोतल गरिएको र प्राकृतिक रूपमा फिल्टर गरिएको। प्रत्येक बोतलले तपाईंलाई नेपालको सबैभन्दा शुद्ध पानी स्रोतहरू मध्ये एकसँग जोड्दछ।",

        values: "हाम्रा मूल मूल्यहरू",
        purity: "शुद्धता",
        purityText:
          "हामी हाम्रो पानीको गुणस्तर र शुद्धतामा कहिल्यै सम्झौता गर्दैनौं",
        sustainability: "दिगोपन",
        sustainabilityText:
          "वातावरण संरक्षण हामीले गर्ने सबै कुराको केन्द्रमा छ",
        communityValue: "समुदाय",
        communityValueText:
          "हामी काम गर्ने स्थानीय समुदायहरूलाई समर्थन र सशक्तिकरण गर्छौं",
        integrity: "इमानदारी",
        integrityText:
          "हामी हाम्रा सबै अभ्यासहरूमा पारदर्शिता र इमानदारीका साथ सञ्चालन गर्छौं",
      },

      // Products Page
      products: {
        title: "हाम्रा उत्पादनहरू",
        subtitle: "हिमालयबाट प्रिमियम प्राकृतिक पानी",

        intro: "शुद्ध पानी, धेरै ढाँचाहरू",
        introText:
          "भैरबकुण्ड स्प्रिङ वाटर तपाईंको आवश्यकता अनुरूप विभिन्न आकारहरूमा उपलब्ध छ, चाहे तपाईं घरमा होस्, कार्यालयमा होस्, वा यात्रामा होस्। प्रत्येक बोतलमा हाम्रो स्रोतबाट समान शुद्ध, प्राकृतिक रूपमा फिल्टर गरिएको पानी छ।",

        bottle500ml: "५००एमएल बोतल",
        bottle500mlDesc: "यात्रामा हाइड्रेसनको लागि उत्तम",
        bottle1L: "१ लिटर बोतल",
        bottle1LDesc: "दैनिक उपभोगको लागि उपयुक्त",
        bottle5L: "५ लिटर जग",
        bottle5LDesc: "परिवार र कार्यालयहरूको लागि उत्तम",

        single: "एकल बोतलहरू",
        pack12: "१२-प्याक केसहरू",
        pack24: "२४-प्याक केसहरू",
        pack6: "६-प्याक केसहरू",
        individual: "व्यक्तिगत जगहरू",
        handles: "सुविधाजनक ह्यान्डलहरू",
        resealable: "पुन: बन्द गर्न मिल्ने क्यापहरू",

        features: "हाम्रा सबै उत्पादन सुविधाहरू",
        bpaFree: "BPA-रहित बोतलहरू",
        bpaFreeText: "१००% पुनर्चक्रण योग्य र सुरक्षित",
        availability: "सजिलो उपलब्धता",
        availabilityText: "देशभरका पसलहरूमा उपलब्ध",
        sealedAtSource: "स्रोतमा सील गरिएको",
        sealedAtSourceText: "सीधै स्रोतमा बोतल गरिएको",

        bulkOrders: "थोक अर्डर र कर्पोरेट समाधान",
        bulkText:
          "तपाईंको व्यवसाय, कार्यक्रम, वा संस्थाको लागि प्रिमियम पानी प्रदान गर्न खोज्दै हुनुहुन्छ? हामी थोक अर्डरहरूको लागि विशेष मूल्य निर्धारण प्रस्ताव गर्छौं र तपाईंको आवश्यकताहरूको लागि अनुकूलन समाधानहरू सिर्जना गर्न सक्छौं।",
        contactBulk: "थोक अर्डरहरूको लागि हामीलाई सम्पर्क गर्नुहोस्",
      },

      // Contact Page
      contact: {
        title: "हामीलाई सम्पर्क गर्नुहोस्",
        subtitle:
          "हामी तपाईंबाट सुन्न मन पराउँछौं। आज नै हामीसँग सम्पर्कमा रहनुहोस्!",

        getInTouch: "सम्पर्कमा रहनुहोस्",
        getInTouchText:
          "हाम्रा उत्पादनहरू, थोक अर्डरहरू, वा भैरबकुण्ड स्प्रिङ वाटरको बारेमा थप जान्न चाहनुहुन्छ? हामी मद्दत गर्न यहाँ छौं!",

        location: "हाम्रो स्थान",
        locationText: "सिन्धुपाल्चोक जिल्ला\nनेपाल",

        phone: "फोन",
        phoneText: "+९७७-XXX-XXXXXX\nसोम-शुक्र, बिहान ९-साँझ ५",

        email: "इमेल",
        emailText: "info@bhairabkunda.com\nsupport@bhairabkunda.com",

        sendMessage: "हामीलाई सन्देश पठाउनुहोस्",
        fullName: "पूरा नाम",
        fullNamePlaceholder: "तपाईंको नाम प्रविष्ट गर्नुहोस्",
        emailAddress: "इमेल ठेगाना",
        emailPlaceholder: "तपाईंको इमेल प्रविष्ट गर्नुहोस्",
        subject: "विषय",
        subjectPlaceholder: "यो के बारेमा हो?",
        message: "सन्देश",
        messagePlaceholder: "तपाईंको सोधपुछको बारेमा थप बताउनुहोस्...",
        sendButton: "सन्देश पठाउनुहोस्",

        findUs: "हामीलाई फेला पार्नुहोस्",
        mapLocation: "सिन्धुपाल्चोक, नेपाल",
        mapNote: "प्राकृतिक पानी स्रोत",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
