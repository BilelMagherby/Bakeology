import { Language } from '../context/LanguageContext';

export const COPY: Record<
  Language,
  {
    nav: {
      home: string;
      ourStory: string;
      bakery: string;
      collections: string;
      occasions: string;
      standard: string;
    };
    loader: {
      eyebrow: string;
      welcome: string;
      edition: string;
    };
    hero: {
      eyebrow: string;
      edition: string;
      ctaStory: string;
      ctaCollections: string;
    };
    footer: {
      tagline: string;
      editionNote: string;
    };
    home: {
      whoWeAre: string;
      ourStory: string;
      storyP1: string;
      storyP2: string;
      readOurStory: string;
      theBakery: string;
      theMenu: string;
      ourCollections: string;
      collectionsSub: string;
      viewCollections: string;
      occasions: string;
      cateringTitle: string;
      cateringDesc: string;
      exploreOccasions: string;
      gifting: string;
      giftingTitle: string;
      giftingDesc: string;
      signatureConcepts: string;
      ourStandard: string;
      ourBakingPromise: string;
      readStandard: string;
    };
    story: {
      eyebrow: string;
      title: string;
      p1: string;
      p2: string;
      p3: string;
      visionTitle: string;
      visionText: string;
      missionTitle: string;
      missionText: string;
    };
    bakery: {
      eyebrow: string;
      title: string;
      intro: string;
      whatWeBake: string;
      items: { title: string; description: string }[];
    };
    collectionsPage: {
      eyebrow: string;
      title: string;
      subtitle: string;
      note: string;
      items: Record<string, { title: string; description: string }>;
    };
    occasionsPage: {
      eyebrow: string;
      heroLines: [string, string, string];
      cateringBtn: string;
      giftingBtn: string;
      conceptsBtn: string;
      cateringEyebrow: string;
      cateringTitle: string;
      cateringText: string;
      giftingEyebrow: string;
      giftingTitle: string;
      giftingText: string;
      curatedEyebrow: string;
      conceptsTitle: string;
      concepts: { name: string; description: string }[];
    };
    standardPage: {
      eyebrow: string;
      heroLines: [string, string];
      promiseBtn: string;
      aheadBtn: string;
      visitBtn: string;
      promiseTitle: string;
      pillars: { title: string; description: string }[];
      lookingAhead: string;
      nextChapter: string;
      nextChapterText: string;
      memorableTitle: string;
      memorableText: string;
    };
    seasonalBlock: {
      eyebrow: string;
      title: string;
    };
    boutiqueBlock: {
      eyebrow: string;
      title: string;
      subtitle: string;
      basketLabel: string;
      emptyBasket: string;
      itemsLabel: string;
      spotlight: string;
      selectFormat: string;
      samplePrice: string;
      addToBasket: string;
      added: string;
      add: string;
      ingredients: string;
      allergens: string;
      confirmOrder: string;
      demoNote: string;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      ourStory: 'Our Story',
      bakery: 'The Bakery',
      collections: 'Our Collections',
      occasions: 'Occasions',
      standard: 'Our Standard',
    },
    loader: {
      eyebrow: 'ARTISAN BAKERY · BRUNCH · VIENNOISERIE',
      welcome: 'Welcome to our table.',
      edition: 'English Edition',
    },
    hero: {
      eyebrow: 'ARTISAN BAKERY · BRUNCH · VIENNOISERIE',
      edition: 'ENGLISH EDITION',
      ctaStory: 'Our Story',
      ctaCollections: 'Our Collections',
    },
    footer: {
      tagline: 'ARTISAN BAKERY · BRUNCH · VIENNOISERIE',
      editionNote: '© 2026 BAKEOLOGY · English Edition',
    },
    home: {
      whoWeAre: 'Who We Are',
      ourStory: 'Our Story',
      storyP1:
        'It began around a morning table, long before it had a name. A warm tray of golden pastries came out of the oven, the rich aroma of cultured butter and caramelized sugar filled the room, and everyone gathered around.',
      storyP2:
        'Bakeology was born from that devotion to classic French baking. Today, it is a modern croissanterie, bakery, and brunch house dedicated to the art of French viennoiserie.',
      readOurStory: 'Read Our Story',
      theBakery: 'The Bakery',
      theMenu: 'The Menu',
      ourCollections: 'Our Collections',
      collectionsSub: 'Our menu is arranged around the moments of the day.',
      viewCollections: 'View Our Collections',
      occasions: 'Occasions',
      cateringTitle: 'Brunch, Gatherings & Catering',
      cateringDesc:
        'From a quiet weekend brunch to a family gathering or an office meeting, Bakeology brings the table to you.',
      exploreOccasions: 'Explore Occasions',
      gifting: 'Gifting',
      giftingTitle: 'Personal & Corporate Gifting',
      giftingDesc:
        'A warm box of freshly baked croissants is one of the simplest ways to say thank you.',
      signatureConcepts: 'Signature Concepts',
      ourStandard: 'Our Standard',
      ourBakingPromise: 'Our Baking Promise',
      readStandard: 'Read Our Standard',
    },
    story: {
      eyebrow: 'Who We Are',
      title: 'Our Story',
      p1: 'It began around a morning table, long before it had a name. A warm tray of golden pastries came out of the oven, the rich aroma of cultured butter and caramelized sugar filled the room, and everyone gathered around.',
      p2: 'True craftsmanship lives in the hands of the baker—in the patience of slow fermentation, the precision of butter lamination, and the unmistakable shatter of a crisp, flaky crust.',
      p3: 'Bakeology was born from that devotion to classic French baking. Today, it is a modern croissanterie, bakery, and brunch house dedicated to the art of French viennoiserie. We bake fresh every day, with discipline and respect for the craft, so that every morning feels worth showing up for.',
      visionTitle: 'OUR VISION',
      visionText:
        'To become a leading French croissanterie and brunch destination in the Middle East, known for fresh daily baking, refined lamination, and a welcoming table for every hour of the day.',
      missionTitle: 'OUR MISSION',
      missionText:
        'To bake exceptional croissants, viennoiserie, and brunch dishes with quality ingredients, honest technique, and warm hospitality, turning everyday moments into small celebrations.',
    },
    bakery: {
      eyebrow: 'The Bakery',
      title: 'Where Classic French Technique Meets the Art of the Croissant.',
      intro:
        'Bakeology is a croissanterie and brunch house built on one belief: baking is a science worth studying and an art worth sharing. Every dough is made with care, laminated with precision, rested properly, and baked fresh in our kitchen.',
      whatWeBake: 'WHAT WE BAKE',
      items: [
        {
          title: 'Croissants & Viennoiserie',
          description:
            'Laminated butter croissants, pain au chocolat, almond croissants, pain suisse, danishes, and seasonal filled pastries.',
        },
        {
          title: 'Artisan Breads',
          description:
            'Country sourdough, crusty baguettes, brioche loaves, and specialty seeded breads baked fresh through the day.',
        },
        {
          title: 'Brunch',
          description:
            'French-inspired breakfast plates, artisanal egg dishes, savory stuffed croissants, tartines on fresh sourdough, and sweet brunch plates.',
        },
        {
          title: 'Pâtisserie & Sweet Baking',
          description:
            'Mille-feuille, choux pastries, fruit tarts, madeleines, cookies, and tea-time treats.',
        },
        {
          title: 'Drinks',
          description:
            'Specialty coffee, espresso classics, café au lait, hot chocolate, and artisanal teas served alongside the bakes.',
        },
      ],
    },
    collectionsPage: {
      eyebrow: 'The Menu',
      title: 'Our Collections',
      subtitle: 'Our menu is arranged around the moments of the day.',
      note: 'Available as dine-in, takeaway, and gift boxes. Menu details, prices, and availability are provided separately.',
      items: {
        'the-morning-bake': {
          title: 'The Morning Bake',
          description:
            'Warm butter croissants, pain au chocolat, and fresh baguettes, ready when the doors open.',
        },
        'the-viennoiserie-counter': {
          title: 'The Viennoiserie Counter',
          description:
            'Laminated pastries, danishes, and seasonal creations with crisp honeycomb layers and a soft, golden crumb.',
        },
        'the-brunch-table': {
          title: 'The Brunch Table',
          description:
            'Artisanal tartines, egg dishes, and brunch plates made for sharing, slow mornings, and long conversations.',
        },
        'the-savory-oven': {
          title: 'The Savory Oven',
          description:
            'Savory laminated bakes, filled croissants, quiches, and warm brioche sandwiches, served fresh from the oven.',
        },
        'the-sweet-finish': {
          title: 'The Sweet Finish',
          description:
            'Delicate tarts, choux, cakes, and cookies for coffee breaks and sweet endings.',
        },
        'seasonal-celebration-specials': {
          title: 'Seasonal & Celebration Specials',
          description:
            'Limited creations for Ramadan, Eid, Saudi National Day, and the seasons throughout the year.',
        },
      },
    },
    occasionsPage: {
      eyebrow: 'Occasions',
      heroLines: ['Brunch,', 'Gatherings', '& Catering'],
      cateringBtn: 'Gatherings & Catering',
      giftingBtn: 'Gifting',
      conceptsBtn: 'Signature Concepts',
      cateringEyebrow: '01 · Occasions',
      cateringTitle: 'Brunch, Gatherings & Catering',
      cateringText:
        'From a quiet weekend brunch to a family gathering or an office meeting, Bakeology brings the table to you. Our team prepares brunch platters, pastry boxes, and viennoiserie spreads that suit the size and style of each occasion, with the same fresh-baked care in every order.',
      giftingEyebrow: '02 · GIFTING',
      giftingTitle: 'Personal & Corporate Gifting',
      giftingText:
        'A warm box of freshly baked croissants is one of the simplest ways to say thank you. Choose from our ready gift boxes, or work with our team to create a box for a person, an occasion, or a brand. Whether one box or one hundred, each is baked fresh and packed with the same attention.',
      curatedEyebrow: 'Curated Formats',
      conceptsTitle: 'SIGNATURE CONCEPTS',
      concepts: [
        {
          name: 'The Brunch Board',
          description:
            'A generous sharing board of French breakfast favorites, fresh sourdough, artisanal spreads, and warm pastries, made for the whole table.',
        },
        {
          name: 'The Croissant Atelier',
          description:
            'A rotating selection of laminated pastries, with new seasonal fillings and glazes introduced throughout the year.',
        },
        {
          name: 'The Bakeology Box',
          description:
            'A curated box of savory and sweet viennoiserie, built for gifting, offices, and gatherings.',
        },
      ],
    },
    standardPage: {
      eyebrow: 'Our Standard',
      heroLines: ['Our Baking', 'Promise'],
      promiseBtn: '01–04 The Promise',
      aheadBtn: 'Looking Ahead',
      visitBtn: 'Visit & Gather',
      promiseTitle: 'Our Baking Promise',
      pillars: [
        { title: 'Fresh Daily', description: 'Everything is baked in-house, every day.' },
        {
          title: 'Honest Ingredients',
          description:
            'Cultured French-style butter, quality flour, and ingredients chosen with care.',
        },
        {
          title: 'Patient Craft',
          description:
            'Slow fermentation and careful lamination, because good dough takes time.',
        },
        {
          title: 'Warm Welcome',
          description: 'Every guest is treated like family at the table.',
        },
      ],
      lookingAhead: 'LOOKING AHEAD',
      nextChapter: 'The Next Chapter',
      nextChapterText:
        'Bakeology looks ahead to growing its presence across Saudi Arabia, expanding its brunch and catering services, and building partnerships with hotels, offices, and lifestyle brands, while continuing to refine its craft and consider more sustainable practices.',
      memorableTitle: 'LET’S BAKE SOMETHING MEMORABLE',
      memorableText:
        'Visit us for brunch, order a box for your next gathering, or share your idea with the Bakeology team.',
    },
    seasonalBlock: {
      eyebrow: 'Limited Editions Throughout the Year',
      title: 'Seasonal & Celebration Bakes and Treats',
    },
    boutiqueBlock: {
      eyebrow: 'L’Atelier du Jour · Order Fresh',
      title: 'From Our Daily Counter',
      subtitle:
        'Select your preferred box or format below to curate a fresh Bakeology order directly from today’s bake.',
      basketLabel: 'Atelier Basket',
      emptyBasket: 'Empty Basket',
      itemsLabel: 'Items',
      spotlight: 'Counter Spotlight',
      selectFormat: 'Select Format',
      samplePrice: 'Sample Price',
      addToBasket: 'Add to Basket',
      added: 'Added',
      add: 'Add',
      ingredients: 'Ingredients',
      allergens: 'Allergens',
      confirmOrder: 'Confirm Simulated Selection',
      demoNote: 'Frontend demonstration preview — saved locally in your browser.',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      ourStory: 'حكايتنا',
      bakery: 'المخبز',
      collections: 'تشكيلاتنا',
      occasions: 'المناسبات',
      standard: 'معيارنا',
    },
    loader: {
      eyebrow: 'مخبز حرفي · برانش · فيينوازري',
      welcome: 'الملف التعريفي للعلامة · بيكولوجي',
      edition: 'النسخة العربية',
    },
    hero: {
      eyebrow: 'مخبز حرفي · برانش · فيينوازري',
      edition: 'بيكولوجي · الملف التعريفي للعلامة · النسخة العربية',
      ctaStory: 'حكايتنا',
      ctaCollections: 'تشكيلاتنا',
    },
    footer: {
      tagline: 'مخبز حرفي · برانش · فيينوازري',
      editionNote: '© ٢٠٢٦ BAKEOLOGY · بيكولوجي · النسخة العربية',
    },
    home: {
      whoWeAre: 'مين نحن',
      ourStory: 'حكايتنا',
      storyP1:
        'بدأت على سفرة الصباح، قبل لا يكون لها اسم. صينية دافئة تطلع من الفرن، وريحة الزبدة الفاخرة والسكر المكرمل تعبّي المكان، والكل يتحلّق حولها.',
      storyP2:
        'من هذا الشغف بفن الخَبز الفرنسي الكلاسيكي وُلدت بيكولوجي. اليوم هي كرواسانيري ومخبز وبيت برانش عصري، يكرّس نفسه لدقّة وإتقان الفيينواسري الفرنسية.',
      readOurStory: 'حكايتنا',
      theBakery: 'المخبز',
      theMenu: 'القائمة',
      ourCollections: 'تشكيلاتنا',
      collectionsSub: 'قائمتنا مرتّبة على لحظات اليوم.',
      viewCollections: 'تشكيلاتنا',
      occasions: 'المناسبات',
      cateringTitle: 'برانش وجمعات وضيافة',
      cateringDesc:
        'من برانش هادي آخر الأسبوع، إلى جمعة العائلة، إلى اجتماع المكتب، بيكولوجي توصل لكم السفرة.',
      exploreOccasions: 'المناسبات',
      gifting: 'الهدايا',
      giftingTitle: 'الهدايا الشخصية وهدايا الشركات',
      giftingDesc: 'علبة كرواسان دافئة من أبسط الطرق اللي تقول بها شكرًا.',
      signatureConcepts: 'مفاهيمنا المميزة',
      ourStandard: 'معيارنا',
      ourBakingPromise: 'وعدنا في الخبز',
      readStandard: 'معيارنا',
    },
    story: {
      eyebrow: 'مين نحن',
      title: 'حكايتنا',
      p1: 'بدأت على سفرة الصباح، قبل لا يكون لها اسم. صينية دافئة تطلع من الفرن، وريحة الزبدة الفاخرة والسكر المكرمل تعبّي المكان، والكل يتحلّق حولها.',
      p2: 'الحرفية الحقيقية تعيش في أيدي الخبّاز؛ في صبر التخمير البطيء، ودقّة تطبيق الزبدة، وقرمشة الطبقات الذهبية الهشّة.',
      p3: 'من هذا الشغف بفن الخَبز الفرنسي الكلاسيكي وُلدت بيكولوجي. اليوم هي كرواسانيري ومخبز وبيت برانش عصري، يكرّس نفسه لدقّة وإتقان الفيينواسري الفرنسية. نخبز طازج كل يوم، بانضباط واحترام للصنعة، عشان يصير كل صباح يستاهل تقوم له.',
      visionTitle: 'رؤيتنا',
      visionText:
        'أن نكون وجهة الكرواسانيري والبرانش الأولى في الشرق الأوسط، معروفين بالخبز الطازج كل يوم، والتطبيق المتقن، وسفرة مفتوحة لكم في كل ساعة من اليوم.',
      missionTitle: 'رسالتنا',
      missionText:
        'أن نخبز كرواسان ومعجنات فيينواسري وأطباق برانش استثنائية، بمكونات أصيلة وتقنية صادقة وضيافة دافئة، نحوّل بها اللحظات اليومية إلى احتفالات صغيرة.',
    },
    bakery: {
      eyebrow: 'المخبز',
      title: 'حيث تلتقي التقنية الفرنسية الكلاسيكية بفنّ الكرواسان',
      intro:
        'بيكولوجي كرواسانيري وبيت برانش قام على إيمان واحد: الخبز علم يستحق الدراسة، وفنّ يستحق المشاركة. كل عجينة تُصنع بعناية، وتُطبّق بالزبدة بدقّة، وتُترك ترتاح كما يجب، وتُخبز طازجة في مطبخنا.',
      whatWeBake: 'وش نخبز',
      items: [
        {
          title: 'الكرواسان والفيينواسري',
          description:
            'كرواسان زبدة مطبّق، وبان أو شوكولا، وكرواسان باللوز، وبان سويس، ودانش، ومعجنات موسمية محشوّة.',
        },
        {
          title: 'الخبز الحرفي',
          description:
            'خبز الساوردو الريفي، وباغيت مقرمش، وبريوش طري، وأرغفة الحبوب المختصة تُخبز طازجة طوال اليوم.',
        },
        {
          title: 'البرانش',
          description:
            'أطباق فطور مستوحاة من المطبخ الفرنسي، وأطباق بيض حرفية، وكرواسان مالح محشو، وتارتين على ساوردو طازج، وأطباق برانش حلوة.',
        },
        {
          title: 'الباتيسري والحلويات',
          description:
            'ميل فوي، وشو، وتارت الفواكه، ومادلين، وكوكيز، وحلا لوقت الشاي والقهوة.',
        },
        {
          title: 'المشروبات',
          description:
            'قهوة مختصة، وكلاسيكيات الإسبريسو، وكافيه أو ليه، وشوكولاتة ساخنة، وشاي فاخر يجي مع المخبوزات.',
        },
      ],
    },
    collectionsPage: {
      eyebrow: 'القائمة',
      title: 'تشكيلاتنا',
      subtitle: 'قائمتنا مرتّبة على لحظات اليوم.',
      note: 'متوفرة للجلوس والسفري وعلب الهدايا. تفاصيل القائمة والأسعار والتوفر تُقدَّم بشكل منفصل.',
      items: {
        'the-morning-bake': {
          title: 'خبيز الصباح',
          description:
            'كرواسان زبدة دافئ، وبان أو شوكولا، وباغيت طازج، جاهز مع فتح الأبواب.',
        },
        'the-viennoiserie-counter': {
          title: 'ركن الفيينواسري',
          description:
            'معجنات مطبّقة، ودانش، وإبداعات موسمية بطبقات مقرمشة ولبّ طري بلون الذهب.',
        },
        'the-brunch-table': {
          title: 'سفرة البرانش',
          description:
            'تارتين حرفي، وأطباق بيض، وأطباق برانش للمشاركة، للصباحات الهادية والسوالف الطويلة.',
        },
        'the-savory-oven': {
          title: 'فرن المالح',
          description:
            'مخبوزات مطبّقة مالحة، وكرواسان محشو، وكيش، وسندويتشات بريوش دافئة، تطلع لكم سخنة من الفرن.',
        },
        'the-sweet-finish': {
          title: 'ختام حلو',
          description:
            'تارتات فاخرة، وشو، وكيك، وكوكيز، لاستراحات القهوة والنهايات الحلوة.',
        },
        'seasonal-celebration-specials': {
          title: 'مواسم ومناسبات',
          description:
            'إصدارات محدودة لرمضان والعيد واليوم الوطني السعودي ومواسم السنة.',
        },
      },
    },
    occasionsPage: {
      eyebrow: 'المناسبات',
      heroLines: ['برانش', 'وجمعات', 'وضيافة'],
      cateringBtn: 'برانش وجمعات وضيافة',
      giftingBtn: 'الهدايا الشخصية وهدايا الشركات',
      conceptsBtn: 'مفاهيمنا المميزة',
      cateringEyebrow: '٠١ · المناسبات',
      cateringTitle: 'برانش وجمعات وضيافة',
      cateringText:
        'من برانش هادي آخر الأسبوع، إلى جمعة العائلة، إلى اجتماع المكتب، بيكولوجي توصل لكم السفرة. فريقنا يجهّز صواني برانش وعلب فيينواسري وسفرات مخبوزات على قدّ المناسبة وذوقها، وبنفس عناية الطازج في كل طلب.',
      giftingEyebrow: '٠٢ · الهدايا',
      giftingTitle: 'الهدايا الشخصية وهدايا الشركات',
      giftingText:
        'علبة كرواسان دافئة من أبسط الطرق اللي تقول بها شكرًا. اختاروا من علب الهدايا الجاهزة، أو شاركوا فريقنا ونصمّم لكم علبة لشخص أو مناسبة أو علامة تجارية. علبة وحدة أو مئة، كلها تُخبز طازجة وتُغلّف بنفس الاهتمام.',
      curatedEyebrow: 'مفاهيمنا المميزة',
      conceptsTitle: 'مفاهيمنا المميزة',
      concepts: [
        {
          name: 'لوح البرانش',
          description:
            'لوح سخي للمشاركة من مفضّلات الفطور الفرنسي، مع خبز ساوردو طازج وسبريدات ومعجنات دافئة، لسفرة تلمّ الجميع.',
        },
        {
          name: 'أتيليه الكرواسان',
          description:
            'تشكيلة متجددة من المعجنات المطبّقة، بحشوات ونكهات جديدة كل موسم.',
        },
        {
          name: 'علبة بيكولوجي',
          description:
            'علبة منتقاة من الفيينواسري المالحة والحلوة، للهدايا والمكاتب والجمعات.',
        },
      ],
    },
    standardPage: {
      eyebrow: 'معيارنا',
      heroLines: ['وعدنا في', 'الخبز'],
      promiseBtn: '٠١–٠٤ وعدنا في الخبز',
      aheadBtn: 'نظرة للأمام',
      visitBtn: 'خلونا نخبز لكم شي ما يُنسى',
      promiseTitle: 'وعدنا في الخبز',
      pillars: [
        { title: 'طازج كل يوم', description: 'كل شي يُخبز عندنا، كل يوم.' },
        {
          title: 'مكونات صادقة',
          description: 'زبدة فرنسية فاخرة، ودقيق عالي الجودة، ومكونات مختارة بعناية.',
        },
        {
          title: 'صنعة صبورة',
          description: 'تخمير بطيء وتطبيق دقيق، لأن العجين الزين ياخذ وقته.',
        },
        { title: 'ترحيب دافئ', description: 'كل ضيف عندنا من أهل البيت.' },
      ],
      lookingAhead: 'نظرة للأمام',
      nextChapter: 'الفصل القادم',
      nextChapterText:
        'تتطلع بيكولوجي إلى توسيع حضورها في أرجاء المملكة العربية السعودية، وتنمية خدمات البرانش والضيافة، وبناء شراكات مع الفنادق والمكاتب والعلامات التجارية، مع مواصلة صقل صنعتها والتفكير في ممارسات أكثر استدامة.',
      memorableTitle: 'خلونا نخبز لكم شي ما يُنسى',
      memorableText:
        'حيّاكم الله على برانش معنا، أو اطلبوا علبة لجمعتكم الجاية، أو شاركوا فريق بيكولوجي فكرتكم.',
    },
    seasonalBlock: {
      eyebrow: 'إصدارات محدودة على مدار السنة',
      title: 'مواسم ومناسبات',
    },
    boutiqueBlock: {
      eyebrow: 'أتيليه اليوم · اطلب طازجاً',
      title: 'من ركننا اليومي',
      subtitle:
        'اختر الحجم أو العلبة المفضلة لديك أدناه لتنسيق طلب طازج من خبيز اليوم.',
      basketLabel: 'سلة الأتيليه',
      emptyBasket: 'السلة فارغة',
      itemsLabel: 'عناصر',
      spotlight: 'اختيار الركن',
      selectFormat: 'اختر الحجم',
      samplePrice: 'سعر تجريبي',
      addToBasket: 'أضف إلى السلة',
      added: 'تمت الإضافة',
      add: 'إضافة',
      ingredients: 'المكونات',
      allergens: 'مسببات الحساسية',
      confirmOrder: 'تأكيد الطلب التجريبي',
      demoNote: 'معاينة واجهة أمامية — محفوظة محلياً في متصفحك.',
    },
  },
};
