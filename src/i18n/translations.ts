import type { Language } from '../types/restaurant';

export const copy: Record<
  Language,
  {
    brandName: string;
    nav: {
      home: string;
      menu: string;
      about: string;
      gallery: string;
      contact: string;
      orderBag: string;
      admin: string;
    };
    hero: {
      eyebrow: string;
      headline: string;
      khmerSubtitle: string;
      description: string;
      exploreMenu: string;
      contactUs: string;
      locationLine: string;
      hoursLine: string;
    };
    menu: {
      eyebrow: string;
      title: string;
      subtitle: string;
      allCategories: string;
      searchPlaceholder: string;
      popularLabel: string;
      recommendedLabel: string;
      addToOrder: string;
      addedToast: string;
      emptyTitle: string;
      emptySubtitle: string;
      viewDetails: string;
      prepTime: string;
      spice: {
        mild: string;
        medium: string;
        hot: string;
      };
    };
    cart: {
      title: string;
      empty: string;
      browseMenu: string;
      subtotal: string;
      orderType: string;
      dineIn: string;
      pickup: string;
      delivery: string;
      nameLabel: string;
      phoneLabel: string;
      tableOrAddressLabel: string;
      tablePlaceholder: string;
      addressPlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      placeOrder: string;
      submitting: string;
      confirmedTitle: string;
      confirmedSubtitle: string;
      orderNumberLabel: string;
      newOrder: string;
    };
    about: {
      eyebrow: string;
      headline: string;
      lead: string;
      bodyOne: string;
      bodyTwo: string;
      pillars: Array<{ title: string; detail: string }>;
    };
    gallery: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      addressLabel: string;
      addressValue: string;
      hoursLabel: string;
      hoursValue: string;
      phoneLabel: string;
      phoneValue: string;
      telegramLabel: string;
      facebookLabel: string;
      directionsBtn: string;
      mapCardTitle: string;
      mapCardSubtitle: string;
    };
    footer: {
      tagline: string;
      rights: string;
      ownerPortal: string;
    };
  }
> = {
  en: {
    brandName: 'Sovannaphum',
    nav: {
      home: 'Home',
      menu: 'Our Menu',
      about: 'About Us',
      gallery: 'Gallery',
      contact: 'Contact',
      orderBag: 'Order',
      admin: 'Owner Portal',
    },
    hero: {
      eyebrow: 'Phnom Penh · Royal & Heritage Khmer Kitchen',
      headline: 'THE TASTE OF CAMBODIA',
      khmerSubtitle: 'រសជាតិម្ហូបខ្មែរ ពិតប្រាកដ',
      description:
        'Handcrafted Khmer cuisine rooted in centuries-old Angkor culinary craft—where freshly pounded lemongrass kroeung, wild kaffir lime, and single-origin Kampot pepper meet warm Cambodian hospitality.',
      exploreMenu: 'EXPLORE OUR MENU',
      contactUs: 'CONTACT US',
      locationLine: '#28 Street 240, Daun Penh, Phnom Penh',
      hoursLine: 'Open Daily · 11:00 AM – 10:30 PM',
    },
    menu: {
      eyebrow: 'Seasonal & Signature Selections',
      title: 'Our Khmer Menu',
      subtitle:
        'Prepared daily with stone-mortared herbs, Mekong river catch, and palm sugar from Kampong Speu.',
      allCategories: 'All Dishes',
      searchPlaceholder: 'Search dishes in English or Khmer...',
      popularLabel: 'House Favorite',
      recommendedLabel: 'Chef Recommended',
      addToOrder: 'Add to Order',
      addedToast: 'Added to your order',
      emptyTitle: 'No matching dishes found',
      emptySubtitle: 'Try clearing your search or selecting another category.',
      viewDetails: 'Details',
      prepTime: 'Prep',
      spice: {
        mild: 'Gentle Spice',
        medium: 'Medium Spice',
        hot: 'Fiery Khmer Chili',
      },
    },
    cart: {
      title: 'Your Table & Takeaway Order',
      empty: 'Your order bag is empty. Select dishes from the menu to begin.',
      browseMenu: 'Browse Our Menu',
      subtotal: 'Total',
      orderType: 'Dining Option',
      dineIn: 'Dine-In',
      pickup: 'Pickup',
      delivery: 'Delivery',
      nameLabel: 'Full Name',
      phoneLabel: 'Phone / Telegram',
      tableOrAddressLabel: 'Table Number or Address',
      tablePlaceholder: 'e.g. Table 6 or Courtyard',
      addressPlaceholder: 'Street, Sangkat, Khan in Phnom Penh',
      notesLabel: 'Dietary Notes (Optional)',
      notesPlaceholder: 'Less chili, extra herbs, allergies...',
      placeOrder: 'Confirm Order',
      submitting: 'Sending to Kitchen...',
      confirmedTitle: 'Order Confirmed',
      confirmedSubtitle:
        'Our kitchen has received your order and begun fresh preparation.',
      orderNumberLabel: 'Order Reference',
      newOrder: 'Start Another Order',
    },
    about: {
      eyebrow: 'Our Culinary Heritage',
      headline: 'Authentic Cambodian Flavors, Made with Love.',
      lead: 'Every dish at Sovannaphum begins at dawn in our mortar-and-pestle kitchen, where fresh lemongrass, galangal, fingerroot, and turmeric are pounded by hand into fragrant golden kroeung.',
      bodyOne:
        'Guided by family recipes passed down through generations in Siem Reap and Phnom Penh, our chefs honor the quiet balance of Cambodian gastronomy—delicate, aromatic, and deeply comforting rather than overwhelmingly fiery.',
      bodyTwo:
        'From hand-folded banana leaf Fish Amok to charcoal-seared Kampot peppercorn Beef Lok Lak, dining with us is an invitation into timeless Khmer warmth, carved teak surroundings, and unhurried hospitality.',
      pillars: [
        {
          title: 'Daily Mortar Kroeung',
          detail: 'Whole roots and wild citrus leaves ground fresh every morning—never pre-packaged pastes.',
        },
        {
          title: 'Single-Origin Produce',
          detail: 'GI-certified Kampot peppercorns, Kep crab, Mekong river fish, and organic palm sugar.',
        },
        {
          title: 'Royal Khmer Hospitality',
          detail: 'Serene candlelit teak interiors designed for intimate dinners and celebratory gatherings.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Inside Sovannaphum',
      title: 'The Table & Atmosphere',
      subtitle:
        'A visual glimpse into our plated heritage dishes, teakwood dining room, and live charcoal kitchen.',
    },
    contact: {
      eyebrow: 'Visit & Reservations',
      title: 'Find Us in Phnom Penh',
      subtitle:
        'Nestled along tree-lined Street 240 near the Royal Palace, welcoming walk-ins and private table reservations daily.',
      addressLabel: 'Address',
      addressValue: '#28 Street 240, Sangkat Chaktomuk, Khan Daun Penh, Phnom Penh',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Monday – Sunday · 11:00 AM – 10:30 PM',
      phoneLabel: 'Phone',
      phoneValue: '+855 23 998 420',
      telegramLabel: 'Telegram',
      facebookLabel: 'Facebook',
      directionsBtn: 'Open in Google Maps',
      mapCardTitle: 'Sovannaphum Khmer Kitchen',
      mapCardSubtitle: '#28 Street 240 · Near Royal Palace',
    },
    footer: {
      tagline: 'Preserving the grace and depth of traditional Cambodian cuisine.',
      rights: 'Sovannaphum Khmer Kitchen. All rights reserved.',
      ownerPortal: 'Owner Dashboard',
    },
  },
  km: {
    brandName: 'សុវណ្ណភូមិ',
    nav: {
      home: 'ទំព័រដើម',
      menu: 'មុខម្ហូប',
      about: 'អំពីយើង',
      gallery: 'វិចិត្រសាល',
      contact: 'ទំនាក់ទំនង',
      orderBag: 'កន្ត្រក',
      admin: 'គ្រប់គ្រងហាង',
    },
    hero: {
      eyebrow: 'រាជធានីភ្នំពេញ · ភោជនីយដ្ឋានម្ហូបខ្មែរប្រណីត',
      headline: 'THE TASTE OF CAMBODIA',
      khmerSubtitle: 'រសជាតិម្ហូបខ្មែរ ពិតប្រាកដ',
      description:
        'ម្ហូបខ្មែរប្រពៃណីដែលចម្អិនដោយដៃផ្ទាល់ ជាមួយគ្រឿងបុកស្រស់ៗប្រចាំថ្ងៃ ស្លឹកក្រូចសើច ម្រេចកំពត និងបដិសណ្ឋារកិច្ចដ៏កក់ក្តៅតាមបែបខ្មែរ។',
      exploreMenu: 'មើលមុខម្ហូប',
      contactUs: 'ទំនាក់ទំនងយើង',
      locationLine: 'ផ្ទះលេខ ២៨ ផ្លូវ ២៤០ សង្កាត់ចតុមុខ ខណ្ឌដូនពេញ',
      hoursLine: 'បើករៀងរាល់ថ្ងៃ · ម៉ោង ១១:០០ ព្រឹក – ១០:៣០ យប់',
    },
    menu: {
      eyebrow: 'ជម្រើសម្ហូបប្រចាំថ្ងៃ និងពិសេស',
      title: 'បញ្ជីមុខម្ហូបខ្មែរ',
      subtitle:
        'ចម្អិនថ្មីៗរៀងរាល់ថ្ងៃដោយប្រើគ្រឿងខ្មែរបុកដោយដៃ ត្រីទន្លេមេគង្គ និងស្ករត្នោតកំពង់ស្ពឺ។',
      allCategories: 'មុខម្ហូបទាំងអស់',
      searchPlaceholder: 'ស្វែងរកឈ្មោះមុខម្ហូប (ខ្មែរ ឬ អង់គ្លេស)...',
      popularLabel: 'ពេញនិយម',
      recommendedLabel: 'ចុងភៅណែនាំ',
      addToOrder: 'បញ្ជាទិញ',
      addedToast: 'បានបន្ថែមទៅក្នុងកន្ត្រក',
      emptyTitle: 'រកមិនឃើញមុខម្ហូបដែលត្រូវគ្នាទេ',
      emptySubtitle: 'សូមសាកល្បងស្វែងរកពាក្យផ្សេង ឬជ្រើសរើសប្រភេទមុខម្ហូបផ្សេងទៀត។',
      viewDetails: 'ព័ត៌មានលម្អិត',
      prepTime: 'រយៈពេល',
      spice: {
        mild: 'ហឹរតិច',
        medium: 'ហឹរល្មម',
        hot: 'ហឹរខ្លាំង',
      },
    },
    cart: {
      title: 'ការបញ្ជាទិញរបស់លោកអ្នក',
      empty: 'កន្ត្រករបស់លោកអ្នកនៅទំនេរ។ សូមជ្រើសរើសមុខម្ហូបពីបញ្ជី។',
      browseMenu: 'មើលមុខម្ហូប',
      subtotal: 'សរុប',
      orderType: 'ប្រភេទនៃការទទួលទាន',
      dineIn: 'ញ៉ាំក្នុងហាង',
      pickup: 'មកយកផ្ទាល់',
      delivery: 'ដឹកជញ្ជូន',
      nameLabel: 'ឈ្មោះពេញ',
      phoneLabel: 'លេខទូរស័ព្ទ / Telegram',
      tableOrAddressLabel: 'លេខតុ ឬ អាសយដ្ឋាន',
      tablePlaceholder: 'ឧទាហរណ៍៖ តុលេខ ៦',
      addressPlaceholder: 'ផ្ទះលេខ ផ្លូវ សង្កាត់ ខណ្ឌ ក្នុងរាជធានីភ្នំពេញ',
      notesLabel: 'កំណត់សម្គាល់បន្ថែម',
      notesPlaceholder: 'មិនដាក់ម្ទេស បន្ថែមបន្លែ...',
      placeOrder: 'បញ្ជាក់ការកម្ម៉ង់',
      submitting: 'កំពុងបញ្ជូនទៅផ្ទះបាយ...',
      confirmedTitle: 'ការកម្ម៉ង់ត្រូវបានបញ្ជាក់',
      confirmedSubtitle: 'ផ្ទះបាយរបស់យើងបានទទួលការកម្ម៉ង់ និងកំពុងរៀបចំជូនលោកអ្នក។',
      orderNumberLabel: 'លេខសម្គាល់ការកម្ម៉ង់',
      newOrder: 'កម្ម៉ង់បន្ថែមទៀត',
    },
    about: {
      eyebrow: 'មរតកសិល្បៈចម្អិនម្ហូបខ្មែរ',
      headline: 'Authentic Cambodian Flavors, Made with Love.',
      lead: 'រាល់មុខម្ហូបនៅភោជនីយដ្ឋាន សុវណ្ណភូមិ ចាប់ផ្តើមតាំងពីព្រឹកព្រលឹមជាមួយត្បាល់បុកគ្រឿងបុរាណ ដែលបុកគល់ស្លឹកគ្រៃ រំដេង ខ្ជាយ និងរមៀតស្រស់ៗជារៀងរាល់ថ្ងៃ។',
      bodyOne:
        'ផ្អែកលើរូបមន្តគ្រួសារពីខេត្តសៀមរាប និងភ្នំពេញ ចុងភៅរបស់យើងថែរក្សាតុល្យភាពរសជាតិដើមរបស់ខ្មែរ—ឈ្ងុយឆ្ងាញ់ ក្រអូបប្រហើរ និងកក់ក្តៅ។',
      bodyTwo:
        'ចាប់ពីអាម៉ុកត្រីចំហុយក្នុងកន្ទោងស្លឹកចេក រហូតដល់ឡុកឡាក់សាច់គោម្រេចកំពត យើងស្វាគមន៍លោកអ្នកក្នុងបរិយាកាសឈើប្រណីត និងសេវាកម្មដ៏គួរជាទីពេញចិត្ត។',
      pillars: [
        {
          title: 'គ្រឿងបុកស្រស់រៀងរាល់ថ្ងៃ',
          detail: 'បុកគ្រឿងខ្មែរស្រស់ៗរាល់ព្រឹកដោយប្រើគ្រឿងផ្សំធម្មជាតិ ១០០%។',
        },
        {
          title: 'គ្រឿងទេសក្នុងស្រុកល្អឯក',
          detail: 'ម្រេចកំពត ក្តាមកែប ត្រីទន្លេមេគង្គ និងស្ករត្នោតធម្មជាតិកំពង់ស្ពឺ។',
        },
        {
          title: 'បដិសណ្ឋារកិច្ចខ្មែរប្រណីត',
          detail: 'បរិយាកាសស្ងប់ស្ងាត់ កក់ក្តៅ ស័ក្តិសមសម្រាប់គ្រួសារ និងភ្ញៀវពិសេស។',
        },
      ],
    },
    gallery: {
      eyebrow: 'បរិយាកាសក្នុងភោជនីយដ្ឋាន',
      title: 'មុខម្ហូប និងទីកន្លែងទទួលទាន',
      subtitle: 'រូបភាពនៃការតុបតែងមុខម្ហូបខ្មែរ បន្ទប់ទទួលទានឈើប្រណីត និងសិល្បៈចម្អិនម្ហូប។',
    },
    contact: {
      eyebrow: 'ទីតាំង និងការកក់តុ',
      title: 'ស្វែងរកទីតាំងរបស់យើង',
      subtitle: 'ស្ថិតនៅតាមបណ្តោយផ្លូវ ២៤០ ក្បែរព្រះបរមរាជវាំង បើកបម្រើជូនជារៀងរាល់ថ្ងៃ។',
      addressLabel: 'អាសយដ្ឋាន',
      addressValue: 'ផ្ទះលេខ ២៨ ផ្លូវ ២៤០ សង្កាត់ចតុមុខ ខណ្ឌដូនពេញ រាជធានីភ្នំពេញ',
      hoursLabel: 'ម៉ោងបើកបម្រើ',
      hoursValue: 'ច័ន្ទ – អាទិត្យ · ម៉ោង ១១:០០ ព្រឹក – ១០:៣០ យប់',
      phoneLabel: 'ទូរស័ព្ទ',
      phoneValue: '+855 23 998 420',
      telegramLabel: 'តេឡេក្រាម',
      facebookLabel: 'ហ្វេសប៊ុក',
      directionsBtn: 'បើកផែនទី Google Maps',
      mapCardTitle: 'ភោជនីយដ្ឋាន សុវណ្ណភូមិ',
      mapCardSubtitle: 'ផ្ទះលេខ ២៨ ផ្លូវ ២៤០ · ក្បែរព្រះបរមរាជវាំង',
    },
    footer: {
      tagline: 'ថែរក្សាតម្លៃ និងរសជាតិដ៏វិសេសវិសាលនៃម្ហូបប្រពៃណីខ្មែរ។',
      rights: 'ភោជនីយដ្ឋាន សុវណ្ណភូមិ។ រក្សាសិទ្ធិគ្រប់យ៉ាង។',
      ownerPortal: 'ផ្ទាំងគ្រប់គ្រងម្ចាស់ហាង',
    },
  },
};
