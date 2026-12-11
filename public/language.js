(() => {
  const translations = {
    'Rólam': 'About me', 'Munkáim': 'My work', 'Elérhetőség': 'Contact', 'Menü': 'Menu',
    'Vizuális alkotó · UX/UI tervező': 'Visual artist · UX/UI designer',
    'Művészi szem. MI-jártasság. Egyetlen vízió.': 'An artistic eye. AI expertise. One vision.',
    'A klasszikus vizuális gondolkodást digitális tapasztalattal kapcsolom össze, hogy karakteres képi világokat és átgondolt felhasználói élményeket alkossak.': 'I combine classical visual thinking with digital expertise to create distinctive visual worlds and thoughtful user experiences.',
    'Dolgozzunk együtt': 'Let’s work together',
    'Ötletből kép. Képből élmény. Élményből emlék.': 'From idea to image. From image to experience. From experience to memory.',
    'Ahol a klasszikus művészi vízió találkozik a digitális dizájnnal.': 'Where classical artistic vision meets digital design.',
    'A látomásom': 'My vision', 'A küldetésem': 'My mission', 'Filozófiám': 'My philosophy',
    'Képzőművészként kezdtem, ma pedig UX/UI tervezőként dolgozom – a klasszikus vizuális gondolkodást a digitális design logikájával ötvözve. Célom olyan vizuális élmények létrehozása, amelyek nemcsak szépek, hanem maradandó benyomást is hagynak. Számomra a mesterséges intelligencia nem helyettesíti a művészi víziót – hanem kiterjeszti azt. Bármilyen eszközt is használok, a szívem mélyén mindig művész maradok.': 'I started out as a fine artist and today I work as a UX/UI designer – blending classical visual thinking with the logic of digital design. My goal is to create visual experiences that are not only beautiful but also leave a lasting impression. For me, artificial intelligence does not replace artistic vision – it extends it. Whatever tools I use, at heart I will always remain an artist.',
    'Olyan vizuális kampányokat és felhasználói felületeket készítek, amelyek a klasszikus művészi víziót ötvözik a legújabb mesterséges intelligencia eszközökkel – mesterséges intelligencia által generált képeket, márkaidentitást és UX/UI designt egyaránt felölelve. Célom olyan vizuális élmények létrehozása, amelyek hitelesek, prémium minőségűek és könnyedén használhatóak.': 'I create visual campaigns and user interfaces that combine classical artistic vision with the latest artificial intelligence tools – spanning AI-generated imagery, brand identity and UX/UI design alike. My goal is to create visual experiences that are authentic, premium in quality and effortless to use.',
    'A technológia nem helyettesíti a művészi víziót – új eszközöket ad a kezébe, így a szépség és a funkcionalitás végre egymás mellett virágozhat.': 'Technology does not replace artistic vision – it puts new tools in its hands, so beauty and functionality can finally flourish side by side.',
    'Minden vonás egy döntés. Minden döntés egy vita. Nem hiszek a szerencsés véletlenekben – csak a több ezer órás munka során finomodott ösztönökben. A szakértelem az első. A koncepció következik. Az őszinteség tartja össze az egészet.': 'Every mark is a decision. Every decision is an argument. I don’t believe in happy accidents – only in instincts refined over thousands of hours of work. Craft comes first. Concept follows. Honesty holds it all together.',
    'Nem számít, milyen eszközökkel dolgozom, szívem mélyén mindig művész maradok – ez az alapja és hitelessége mindennek, amit alkotok.': 'No matter what tools I work with, deep down I will always remain an artist – it is the foundation and the authenticity of everything I create.',
    'Válogatott munkák': 'Selected work', '„Digitális tisztaság.': '“Digital clarity.', 'Kézzel alkotott lélek.”': 'A handcrafted soul.”',
    '01 · Vizuális kommunikáció': '01 · Visual communication', '02 · Kézzel készült': '02 · Handmade',
    'Digitális munkák': 'Digital work', 'Hagyományos technikák': 'Traditional techniques',
    'A képernyő előtt a kéz volt az első eszközöm – és ma is az maradt. A gyöngyszövésben és a tojásdíszítésben nincs gyorsítás és nincs visszavonás: gyöngyszemenként, viaszcseppenként születik a forma, és minden mozdulat számít. Apró elemekből lesz egész, viaszból és színből pedig olyan minta, amelyet nemzedékek adtak kézről kézre, mielőtt hozzám ért. Ezek a munkák tanítottak meg arra, amit ma minden felületre magammal viszek: hogy minden vonás döntés, és hogy a legszebb formák a legtürelmesebb kezek alatt születnek.': 'Before the screen, my hands were my first tool – and they still are. In bead weaving and egg decorating there is no rushing and no undo: the form is born bead by bead, drop of wax by drop of wax, and every movement counts. Small elements become a whole, and wax and colour become a pattern that generations passed from hand to hand before it reached me. These works taught me what I now carry into every surface I design: that every stroke is a decision, and that the most beautiful forms are born under the most patient hands.',
    'Vizuális kampányok, digitális illusztrációk és felületek, ahol az ötlet élménnyé válik.': 'Visual campaigns, digital illustrations and interfaces where ideas become experiences.',
    'Hagyományos technikák, amelyek türelemből, részletekből és személyes történetekből születnek.': 'Traditional techniques born from patience, details and personal stories.',
    'Belépés a kategóriákhoz ↗': 'Explore categories ↗', 'Kategória megnyitása ↗': 'Explore category ↗',
    'Van egy ötleted?': 'Have an idea?', 'Alkossuk meg együtt.': 'Let’s bring it to life.',
    'Legyen szó karakteres hirdetésről, átgondolt felületről vagy egyedi műalkotásról, minden jó projekt egy beszélgetéssel kezdődik.': 'Whether it is a striking advertisement, a thoughtful interface or a unique artwork, every great project starts with a conversation.',
    'Teljes név': 'Full name', 'E-mail cím': 'Email address', 'Üzenet': 'Message', 'Írj nekem': 'Get in touch',
    'Az üzenetet a FormSubmit továbbítja nekem. A küldéshez biztonsági ellenőrzésre lehet szükség.': 'FormSubmit delivers your message to me. A security check may be required before sending.',
    'Digitális és hagyományos alkotások egy személyes portfólióban.': 'Digital and traditional creations in a personal portfolio.',
    'Oldalak': 'Explore', 'Főoldal': 'Home', 'Lépj kapcsolatba velem': 'Get in touch', 'Kövess engem': 'Follow me',
    '© 2026 Szikszai Zsu. Minden jog fenntartva.': '© 2026 Szikszai Zsu. All rights reserved.',
    'Vissza a főoldalra ↑': 'Back to home ↑', 'Vissza a főoldalra': 'Back to home', '← Vissza a főoldalra': '← Back to home',
    '← Vissza a két fő területhez': '← Back to the main categories', '← Vissza a hagyományos kategóriákhoz': '← Back to traditional categories', '← Vissza a munkákhoz': '← Back to my work',
    'Digitális': 'Digital', 'Hagyományos': 'Traditional', 'munkák': 'work', 'technikák': 'techniques',
    'Digitális alkotások, ahol a vizuális ötlet, a történet és a felhasználói élmény találkozik.': 'Digital creations where visual ideas, storytelling and user experience meet.',
    'Közösségi média és hirdetések': 'Social media and advertising',
    'Kampányképek, digitális illusztráció és vizuális kommunikáció.': 'Campaign imagery, digital illustration and visual communication.',
    'Felhasználói élmény, felülettervezés és vizuális rendszerek.': 'User experience, interface design and visual systems.',
    'Gyöngyszövés': 'Bead weaving', 'Tojásírás': 'Wax-resist egg decorating', 'Tojásírás viasztechnikával': 'Wax-resist egg decorating', 'Tojásdíszítés': 'Wax-resist egg decorating', 'Nemezelés': 'Felting',
    'Amikor a gyapjú életre kel.': 'When wool comes to life.',
    'Hamarosan': 'Coming soon', 'Wellness és jóga stúdió landing page sablon': 'Wellness and yoga studio landing page template', 'Mobil-első, meleg krémes-barna oldal wellness és jóga stúdióknak. Figma fájl.': 'Mobile-first warm cream-and-brown page for wellness and yoga studios. Figma file.', '6 szekció: hero, foglalkozások, bérlet, vélemények, űrlap, lábléc': '6 sections: hero, classes, membership, testimonials, form, footer', 'Inter, Cormorant Garamond': 'Inter, Cormorant Garamond', 'A wellness és jóga stúdió landing page sablon teljes oldala': 'Full page of the wellness and yoga studio landing page template', 'Szoftver és SaaS landing page sablon': 'Software and SaaS landing page template', 'Mobil-első, sötét üveg-kártyás oldal szoftvereknek és startupoknak. Figma fájl.': 'Mobile-first dark glass-card page for software products and startups. Figma file.', '4 szekció: hero, funkciókártyák, partnerek, záró felhívás': '4 sections: hero, feature cards, partners, closing call to action', 'Inter, Playfair Display': 'Inter, Playfair Display', 'A szoftver és SaaS landing page sablon teljes oldala': 'Full page of the software and SaaS landing page template', 'Túra és utazás landing page sablon': 'Hiking and travel landing page template', 'Mobil-első oldal túraszervezőknek és utazási irodáknak. Figma fájl.': 'Mobile-first page for tour organisers and travel agencies. Figma file.', 'Szerkeszthető szöveg, ikonok és színek': 'Editable text, icons and colours', '5 szekció: hero, csomagok, helyszínek, hírek, záró felhívás': '5 sections: hero, packages, locations, news, closing call to action', 'Figma': 'Figma', 'Poppins, Dancing Script': 'Poppins, Dancing Script', 'Nem. A szöveget és a képeket a Figma fájlban átírhatod.': 'No. You can edit the text and images in the Figma file.', 'A túra és utazás landing page sablon teljes oldala': 'Full page of the hiking and travel landing page template', 'Írj WhatsApp-on': 'Message me on WhatsApp', 'Bizalommal keress.': 'Feel free to get in touch.', 'Kész weboldalak fogászatoknak, építőipari cégnek és előadóművésznek.': 'Ready-made websites for dental clinics, a construction company and a performing artist.', 'Videók': 'Videos', 'A cégeknek készített rövid videóimat a TikTokon találod.': 'You can find the short videos I make for companies on TikTok.', 'Partnerek': 'Partners', 'Hívj': 'Call me', 'Hívj: 0743 068-652': 'Call: 0743 068-652', 'Hamarosan: megnézhető sablonok': 'Coming soon: templates you can preview', 'Új oldalsablonok készülnek. Ha kell egy, hívj, és megbeszéljük.': 'New page templates are on the way. If you need one, call me and we will talk it through.', 'Logó 1': 'Logo 1', 'Félelem nélküli fogászat': 'Fear-free dentistry', 'Tihna Dental, Kolozsvár. Vonalas fog lélegzet-hullámmal, olíva és neonlime.': 'Tihna Dental, Cluj-Napoca. A line-drawn tooth with a breathing wave, olive and neon lime.', 'Bemutató megnyitása': 'Open presentation',
    'Amit kínálok': 'What I offer',
    'Miben segíthetek?': 'How can I help?',
    'Kampányvizuálok': 'Campaign visuals',
    'Közösségi média posztok és hirdetési képek, amelyek megállítják a görgetést – a márkád stílusában.': 'Social media posts and ad visuals that stop the scroll – in your brand’s style.',
    'Logó, színvilág és tipográfia, hogy a márkád első ránézésre felismerhető legyen.': 'Logo, colour palette and typography that make your brand recognisable at first glance.',
    'Weboldalak és alkalmazások felülete, amelyet könnyű és jó érzés használni.': 'Website and app interfaces that are easy and pleasant to use.',
    'Egyedi kézműves darabok': 'Handmade pieces to order',
    'Gyöngyszövött ékszer vagy viaszos technikával díszített tojás – egyedi kérésre, ajándékba is.': 'Bead-woven jewellery or wax-resist decorated eggs – made to order, perfect as gifts too.',
    'Kérj ajánlatot': 'Request a quote',
    'Koncepció és': 'Concepts and', 'AI-kísérletek': 'AI experiments',
    'Digitális munkák · Illusztráció': 'Digital work · Illustration',
    'Digitális festészet': 'Digital painting',
    'Sorozatok': 'Series',
    'Képek, amelyek történetet mesélnek. A digitális illusztrációimban a klasszikus festészet textúrái és színei találkoznak a modern eszközökkel: nagy formák, apró alakok, csend és feszültség. Minden sorozat egy gondolat körül forog, és minden kép egy újabb nézőpont ugyanarra a kérdésre.': 'Images that tell stories. In my digital illustrations the textures and colours of classical painting meet modern tools: large forms, tiny figures, silence and tension. Each series revolves around one thought, and every image is a new point of view on the same question.',
    'Szikszai Zsu digitális illusztrációi.': 'Digital illustrations by Szikszai Zsu.',
    'Digitális munkák · Koncepció': 'Digital work · Concept',
    'Ötletelés': 'Ideation',
    'Prompttervezés': 'Prompt design',
    'Pixelek': 'Pixels', 'Négyzetek': 'Squares', 'Rács': 'Grid', 'Felbontás': 'Resolution',
    '← Vissza a koncepciókhoz': '← Back to concepts',
    'Minden digitális kép négyzetekből áll, csak általában olyan aprók, hogy nem látjuk őket.': 'Every digital image is made of squares, they’re just usually too small to see.',
    'Minden digitális kép négyzetekből áll, csak általában olyan aprók, hogy nem látjuk őket. Itt nagyra húztam őket. Mozgasd a csúszkát, és nézd meg, mikor lesz a foltokból táj.': 'Every digital image is made of squares, they\'re just usually too small to see. Here I blew them up. Move the slider and watch when the blotches turn into a landscape.',
    'Pixelméret': 'Pixel size',
    'Balra a négyzetek nagyok, jobbra egyre kisebbek, a végén már a kép marad.': 'On the left the squares are big, to the right they get smaller, until only the picture is left.',
    'Kísérletek': 'Experiments',
    'Itt a folyamat a főszereplő: hogyan lesz egy gondolatból kép. Vázlatok, hangulatképek, változatok és kísérletek – az ötlettől a promptig, és a prompttól a kész vizuálig. A mesterséges intelligencia nálam eszköz, a döntéseket a szemem hozza meg.': 'Here the process takes centre stage: how a thought becomes an image. Sketches, mood boards, variations and experiments – from idea to prompt, and from prompt to finished visual. For me, artificial intelligence is a tool; my eye makes the decisions.',
    'Szikszai Zsu koncepciói és AI-kísérletei.': 'Concepts and AI experiments by Szikszai Zsu.',
    'Digitális munkák · Arculat': 'Digital work · Brand identity',
    'Logó': 'Logo',
    'Arculat': 'Brand identity',
    'Egy márka akkor erős, ha első ránézésre felismerhető. Logókat, színvilágot, tipográfiát és kampányvizuálokat tervezek, amelyek egységes, karakteres képet adnak – a névjegytől a közösségimédia-posztig.': 'A brand is strong when it is recognisable at first glance. I design logos, colour palettes, typography and campaign visuals that create a consistent, distinctive image – from the business card to the social media post.',
    'Szikszai Zsu grafikai és arculati munkái.': 'Graphic design and brand identity work by Szikszai Zsu.',
    '„Az élet ott kezdődik, ahol a komfortzónád véget ér.”': '“Life begins where your comfort zone ends.”',
    'Ez az oldal Szikszai Zsu személyes portfóliója. Röviden és érthetően leírom, milyen adatokat kezel az oldal, miért, és milyen jogaid vannak.': 'This site is Szikszai Zsu’s personal portfolio. Here I explain, briefly and clearly, what data the site handles, why, and what your rights are.',
    'Ki kezeli az adatokat?': 'Who handles the data?',
    'Az adatkezelő Szikszai Zsu. Adatvédelmi kérdéseiddel a szikszaizsu86@gmail.com címen kereshetsz.': 'The data controller is Szikszai Zsu. You can reach me with privacy questions at szikszaizsu86@gmail.com.',
    'Kapcsolatfelvételi űrlap': 'Contact form',
    'Ha üzenetet küldesz, a megadott neved, e-mail-címed és üzeneted a FormSubmit (formsubmit.co) külső szolgáltatón keresztül e-mailben jut el hozzám. Ezeket az adatokat kizárólag arra használom, hogy válaszoljak neked: nem adom tovább, és nem küldök hírlevelet. Addig őrzöm meg őket, amíg a kapcsolattartáshoz szükséges, kérésedre pedig törlöm őket.': 'If you send a message, the name, email address and message you enter reach me by email through FormSubmit (formsubmit.co), an external service. I use this data only to reply to you: I do not share it and I do not send newsletters. I keep it only as long as needed for our correspondence, and I delete it on request.',
    'Látogatásszámláló': 'Visit counter',
    'Az oldal egy egyszerű számlálóval méri, hányszor látogatták meg. Ehhez egy 30 percig érvényes sütit (portfolio_visit) használ, amely nem tartalmaz személyes adatot, csak azt jelzi, hogy az adott látogatást már megszámolta. Nem használok elemző, követő vagy hirdetési sütiket.': 'The site counts its visits with a simple counter. To do this it uses a cookie (portfolio_visit) that lasts 30 minutes and contains no personal data; it only marks that the current visit has already been counted. I do not use analytics, tracking or advertising cookies.',
    'A böngésződben tárolt beállítások': 'Settings stored in your browser',
    'A választott nyelvet a böngésződ helyi tárolója (localStorage) jegyzi meg, hogy legközelebb is azon a nyelven lásd az oldalt. Ez az adat a saját eszközödön marad, nem jut el hozzám.': 'Your chosen language is remembered in your browser’s local storage (localStorage), so you see the site in the same language next time. This stays on your own device and never reaches me.',
    'Tárhely': 'Hosting',
    'Az oldal a Cloudflare szerverein fut. A Cloudflare a működéshez és a biztonsághoz technikai adatokat, például IP-címet naplózhat. A betűtípusok és a képek az oldal saját tárhelyéről töltődnek be, így külső szolgáltatóhoz nem jut adat. A Facebook- és Instagram-linkek csak akkor visznek át ezekre az oldalakra, ha rájuk kattintasz.': 'The site runs on Cloudflare’s servers. Cloudflare may log technical data such as IP addresses for operation and security. Fonts and images load from the site’s own hosting, so no data goes to other providers. The Facebook and Instagram links only take you to those sites if you click them.',
    'A jogaid': 'Your rights',
    'Kérheted a rólad tárolt adatokhoz való hozzáférést, azok helyesbítését vagy törlését, és tiltakozhatsz a kezelésük ellen. Ha úgy érzed, hogy megsértettem a jogaidat, panaszt tehetsz az adatvédelmi hatóságnál (Romániában: ANSPDCP, Magyarországon: NAIH).': 'You can ask for access to the data stored about you, have it corrected or deleted, and object to its processing. If you feel your rights have been violated, you can complain to the data protection authority (in Romania: ANSPDCP, in Hungary: NAIH).',
    'Utolsó frissítés: 2026. szeptember 23.': 'Last updated: 23 September 2026',
    'Adatvédelem': 'Privacy',
    'Adatvédelmi tájékoztató': 'Privacy notice',
    'Szikszai Zsu portfóliójának adatvédelmi tájékoztatója.': 'Privacy notice for Szikszai Zsu’s portfolio.',
    'Az élet ott kezdődik, ahol a komfortzónád véget ér.': 'Life begins where your comfort zone ends.',
    'Fekete, áttetsző és piros mintás gyöngykarkötő': 'Beaded bracelet with a black, clear and red pattern',
    'Fekete, fehér és piros gyöngyszövött karkötő készítés közben a szövőkereten': 'Black, white and red bead-woven bracelet being made on the loom',
    'Digitális illusztráció': 'Digital illustration',
    'Történetek pixelekből': 'Stories made of pixels',
    'Koncepció és AI-kísérletek': 'Concepts and AI experiments',
    'Ötlettől a promptig': 'From idea to prompt',
    'Grafika és arculat': 'Graphics and brand identity',
    'Vizuális identitások': 'Visual identities',
    'Webdesign és digitális felületek': 'Web design and digital interfaces',
    'Élmények a képernyőn': 'Experiences on screen',
    'Virágokkal körülölelt kezek digitális illusztrációja': 'Digital illustration of hands surrounded by flowers',
    'Piros, fekete és fehér gyöngykarkötő': 'Red, black and white beaded bracelet',
    'Fekete és lila mintás gyöngykarkötő': 'Beaded bracelet with a black and purple pattern',
    'Fekete és piros mintás gyöngykarkötő': 'Beaded bracelet with a black and red pattern',
    'Piros és fekete mintás gyöngykarkötő': 'Beaded bracelet with a red and black pattern',
    'Fekete és áttetsző mintás gyöngykarkötő': 'Beaded bracelet with a black and clear pattern',
    '← Vissza a hagyományos technikákhoz': '← Back to traditional techniques',
    '← Vissza a digitális kategóriákhoz': '← Back to digital categories',
    'UX/UI tervezés': 'UX/UI design',
    'Amikor a gyapjú életre kel. Laza, puha szálakkal kezdődik minden – és a kezem munkája alatt lassan összekapaszkodnak, tömörödnek, formát öltenek. A nemezelés az egyik legősibb textilkészítő technika: nincs benne szövés, nincs öltés, csak türelem, mozdulat és idő.': 'When wool comes to life. It all begins with loose, soft fibres – and under the work of my hands they slowly cling together, tighten and take shape. Felting is one of the oldest textile techniques: no weaving, no stitching, only patience, movement and time.',
    'Ahogy a gyöngyszövésben és a tojásdíszítésben, itt sem lehet siettetni semmit. A gyapjú a maga tempójában enged – és ami a végén a kezemben marad, meleg, puha és egyszeri: pontosan ugyanúgy soha többé nem készülhet el.': 'As with bead weaving and egg decorating, nothing here can be rushed. Wool yields at its own pace – and what remains in my hands at the end is warm, soft and one of a kind: it can never be made exactly the same way again.',
    'A nemezeléshez tartozó munkák hamarosan itt kapnak helyet.': 'Felting work will soon have its place here.',
    'Viselhető művészet, türelem és apró elemekből épülő minták.': 'Wearable art, patience and patterns built from tiny beads.',
    'Viasztechnika, örökség és generációkon át őrzött motívumok.': 'Wax-resist techniques, heritage and motifs preserved through generations.',
    'Kézművesség · Hagyomány': 'Craft · Tradition', 'Hagyományos mesterség': 'Traditional craft', 'Viselhető művészet': 'Wearable art', 'Kézzel készült': 'Handmade',
    'Apró gyöngyök, végtelen türelem. Minden darab egy gondolattal kezdődik – egy színnel, egy mintával, egy érzéssel, amihez ragaszkodni szeretnék. Itt kezdődik a munka: gyöngyről gyöngyre, sorról sorra, órákon, néha napokon át, amíg az elmémben lévő minta valósággá nem válik a kezem alatt.': 'Tiny beads, endless patience. Every piece begins with a thought – a colour, a pattern, a feeling I want to hold on to. This is where the work begins: bead by bead, row by row, for hours, sometimes days, until the pattern in my mind becomes real under my hands.',
    'Ez nem dekoráció – ez meditáció. Itt nincs helye a sietségnek, csak a jelenlétnek. Minden darab magában hordozza azt az állapotot, amelyben született: a türelmet, a figyelmet, a csendet. Bárki megtanulhatja a technikát – de a mögötte rejlő látás nem tanítható.': 'This is not decoration – it is meditation. There is no room for haste here, only for presence. Every piece carries the state in which it was born: patience, attention, silence. Anyone can learn the technique – but the vision behind it cannot be taught.',
    'Válogatás': 'A selection', 'További gyöngyszövött munkák': 'More beadwork', 'További tojásírásos munkák': 'More decorated eggs',
    'Hagyomány · Viasztechnika': 'Tradition · Wax-resist technique', 'Örökség': 'Heritage', 'Viaszírás': 'Wax-resist decorating',
    'Egy üres felület, egy kesice, egy csepp viasz – és lassan egy évszázados minta kel életre. A viasztechnikával végzett tojásdíszítés nem pusztán dekoráció – ez egy hagyomány, amelyet a saját kezemmel viszek tovább. Minden vonal egy döntés, minden minta egy történet – generációkon át ismétlődő, időkön át öröklődő formák.': 'An empty surface, a kistka, a drop of wax – and slowly a centuries-old pattern comes to life. Wax-resist egg decorating is not mere decoration – it is a tradition I carry on with my own hands. Every line is a decision, every pattern a story – forms repeated across generations and inherited through the ages.',
    'Ez nem gyors munka: a viasz felvitele ugyanolyan türelmet igényel, mint a gyöngyszövés – sorról sorra, formáról formára. Az eredmény törékeny, mégis tartós: egy tárgy, amely magában hordozza azt a csendet és figyelmet, amelyből született.': 'This is not quick work: applying the wax takes the same patience as bead weaving – row by row, shape by shape. The result is fragile, yet lasting: an object that carries within it the silence and attention it was born from.',
    'Digitális design · Felhasználói élmény': 'Digital design · User experience', 'Felhasználói élmény': 'User experience', 'Felülettervezés': 'Interface design', 'Vizuális rendszerek': 'Visual systems',
    'Design, amely az első kattintástól az utolsó lépésig működik. A vizuális ritmust, a világos hierarchiát és az emberközpontú gondolkodást ötvözöm, hogy a felületek természetesek és megkülönböztethetők legyenek.': 'Design that works from the first click to the final step. I combine visual rhythm, clear hierarchy and human-centred thinking to create interfaces that feel natural and distinctive.',
    'Digitális illusztráció · Kampány': 'Digital illustration · Campaign', 'Művészeti irány': 'Art direction', 'Kampányvizuál': 'Campaign visuals', 'Digitális alkotás': 'Digital creation',
    'A merész ötletekből világos vizuális üzenetek születnek. A művészi kompozíciót, a digitális illusztrációt és a célzott kommunikációt kapcsolom össze emlékezetes közösségimédia- és hirdetési megjelenésekké.': 'Bold ideas become clear visual messages. I bring artistic composition, digital illustration and focused communication together to create memorable social media and advertising visuals.',
    'Ez az oldal elkalandozott.': 'This page has wandered off.', 'A cím megváltozhatott, de az alkotások továbbra is itt vannak.': 'The address may have changed, but the artwork is still here.',
    'Ugrás az oldal tetejére': 'Back to top', 'Fő navigáció': 'Main navigation', 'Alkotói hitvallás': 'Creative philosophy', 'Digitális kategóriák': 'Digital categories', 'Hagyományos kategóriák': 'Traditional categories',
    'Szikszai Zsu a Facebookon': 'Szikszai Zsu on Facebook', 'Szikszai Zsu az Instagramon': 'Szikszai Zsu on Instagram',
    'Szikszai Zsu portréja': 'Portrait of Szikszai Zsu', 'Szikszai Zsu alkotás közben': 'Szikszai Zsu at work',
    'Belépés a digitális munkákhoz': 'Explore digital work', 'Belépés a hagyományos technikákhoz': 'Explore traditional techniques',
    'Hagyományos piros, fekete és fehér gyöngyékszer': 'Traditional red, black and white beaded jewellery', 'Kosár hagyományosan díszített tojásokkal': 'Basket of traditionally decorated eggs',
    'Közösségi média és hirdetési grafika': 'Social media and advertising graphics', 'Közösségi média és hirdetési koncepció': 'Social media and advertising concept', 'Letisztult UX és UI design': 'Clean UX and UI design',
    'Gyöngyszövött karkötők fekete háttéren': 'Beaded bracelets on a black background', 'Hagyományos mintájú gyöngyszövött pántok': 'Beaded bands with traditional patterns', 'Fekete, fehér és piros gyöngyszövött nyakpánt': 'Black, white and red beaded choker', 'Kézen viselt gyöngyszövött karkötő': 'Beaded bracelet worn on a wrist',
    'Hagyományosan díszített tojások kosárban': 'Traditionally decorated eggs in a basket', 'Kézzel írt tojások természetes kompozícióban': 'Hand-decorated eggs in a natural arrangement', 'Piros és fehér mintás írott tojások': 'Decorated eggs with red and white patterns', 'Viasztechnikával készült hagyományos tojások': 'Traditional eggs decorated using wax-resist techniques',
    'Szikszai Zsu művész és UX/UI tervező portfóliója — hagyományos alkotás, digitális design és MI egyetlen kreatív folyamatban.': 'Artist and UX/UI designer Szikszai Zsu’s portfolio — traditional art, digital design and AI in one creative process.',
    'Szikszai Zsu digitális munkáinak kategóriái.': 'Explore Szikszai Zsu’s digital work.', 'Szikszai Zsu hagyományos munkáinak kategóriái.': 'Explore Szikszai Zsu’s traditional work.', 'Szikszai Zsu hagyományos technikáinak kategóriái.': 'Explore Szikszai Zsu’s traditional techniques.', 'Szikszai Zsu hagyományos gyöngyszövései.': 'Traditional beadwork by Szikszai Zsu.', 'Szikszai Zsu hagyományos viaszos tojásdíszítései.': 'Traditional wax-resist egg decorating by Szikszai Zsu.', 'UX és UI tervezés Szikszai Zsutól.': 'UX and UI design by Szikszai Zsu.', 'Közösségi média és hirdetési design Szikszai Zsutól.': 'Social media and advertising design by Szikszai Zsu.',
    'Digitális munkák · Webdesign': 'Digital work · Web design', 'Weboldal': 'Website', 'Weboldalak': 'Websites', 'Weboldalak megnyitása': 'Open websites', 'Weboldal demók: fogászatok': 'Website demos: dental clinics', 'Reszponzív': 'Responsive', 'Fogszabályozás': 'Orthodontics', 'Fogászat férfiaknak': 'Dentistry for men', 'Családi fogászat': 'Family dentistry', 'Építőipari cég': 'Construction company', 'Webalkalmazás': 'Web app', 'Sablon': 'Template', 'Fogászati landing page sablon': 'Dental landing page template', 'Mobil-első, konverzióra tervezett oldal fogászatoknak és szépségszalonoknak. Figma fájl + kész HTML és CSS.': 'Mobile-first, conversion-focused page for dental clinics and beauty salons. Figma file + ready HTML and CSS.', 'Megnézem a Pixelpinen': 'See it on Pixelpin', 'Sablonok': 'Templates', 'Landing pagek': 'Landing pages', 'Landing pagek megnyitása': 'Open landing pages', 'Kész, mobilra tervezett oldalak, amelyeket néhány szövegcserével élesíthetsz.': 'Ready-made, mobile-first pages you can launch with just a few text changes.', '10 dollár': '$10', 'egyszeri fizetés': 'one-time payment', 'Megveszem': 'Buy now', 'Megnézem': 'View', 'Azonnali letöltés fizetés után.': 'Instant download after payment.', 'Azonnali letöltés fizetés után': 'Instant download after payment', 'Mit tartalmaz': 'What’s included', 'Figma fájl, 390 px-es mobil elrendezés': 'Figma file with a 390 px mobile layout', 'Kész HTML és CSS, keretrendszer nélkül': 'Ready HTML and CSS, no framework', '10 szekció: hero és foglalás gomb, bizalmi számok, előnyök, előtte/utána, 3 lépés, vélemény, GYIK, záró felhívás, lábléc': '10 sections: hero with booking button, trust numbers, benefits, before/after, 3 steps, testimonial, FAQ, closing call-to-action, footer', 'A színek egy helyen átírhatók': 'Colours can be changed in one place', 'README gyors útmutatóval': 'README with a quick-start guide', 'Jellemzők': 'Details', 'Formátum': 'Format', 'Szöveg nyelve': 'Text language', 'Angol, szerkeszthető': 'English, editable', 'Betűtípus': 'Typeface', 'Licenc': 'Licence', 'Egy rendelő vagy ügyfélprojekt, szerkesztheted, de a fájlokat nem adhatod tovább.': 'One clinic or client project. You can edit freely, but not redistribute the files.', 'Átvétel': 'Delivery', 'Gyakori kérdések': 'Frequently asked questions', 'Hogyan kapom meg a sablont?': 'How do I receive the template?', 'Fizetés után a Gumroad azonnal elküldi e-mailben a letöltési linket.': 'After payment, Gumroad immediately emails you the download link.', 'Kell hozzá programozói tudás?': 'Do I need coding skills?', 'Nem. A szöveget és a képeket egy szövegszerkesztőben átírhatod, vagy a Figma fájlban dolgozhatsz.': 'No. You can edit the text and images in any text editor, or work in the Figma file.', 'Használhatom több ügyfélnek?': 'Can I use it for several clients?', 'Egy vásárlás egy rendelőre vagy egy ügyfélprojektre szól. Több projekthez külön példány kell.': 'One purchase covers one clinic or one client project. For more projects you need another copy.', 'További sablonok készülnek.': 'More templates are on the way.', 'A fogászati landing page sablon teljes oldala': 'The full page of the dental landing page template', 'Kész, mobilra tervezett landing page sablonok fogászatoknak és szépségszalonoknak.': 'Ready-made, mobile-first landing page templates for dental clinics and beauty salons.', 'Weboldalak · Sablonok · Arculat': 'Websites · Templates · Branding', 'Weboldal, ami ügyfelet hoz, nem csak jól néz ki.': 'A website that brings in clients, not just one that looks good.', 'Gyors, mobilra tervezett oldalak és kész sablonok fogászatoknak, szépségszalonoknak és helyi vállalkozásoknak.': 'Fast, mobile-first pages and ready-made templates for dental clinics, beauty salons and local businesses.', 'Kész sablonok': 'Ready-made templates', '6 kész demó: fogászat, építőipar, előadóművész': '6 finished demos: dentistry, construction, performing arts', 'Amit építettem': 'What I’ve built', 'Logók és arculatok fogászatoknak és helyi cégeknek.': 'Logos and brand identities for dental clinics and local businesses.', 'Minden munka': 'All work', 'Kézműves munkák': 'Handmade work', 'Weboldal készítés': 'Website design', 'Mobilra tervezett bemutatkozó és foglalási oldal fogászatoknak és helyi vállalkozásoknak.': 'A mobile-first presentation and booking page for dental clinics and local businesses.', 'Szerkeszthető Figma fájl és kész HTML, hogy gyorsan élesíthesd a saját oldalad.': 'An editable Figma file and ready HTML so you can launch your own page quickly.', 'Arculat és hirdetési kreatívok': 'Branding and ad creatives', 'Logó, színvilág és hirdetési képek, hogy a márkád első ránézésre felismerhető legyen.': 'Logo, colours and ad visuals that make your brand recognisable at first glance.', 'Mondd el, mit szeretnél elérni.': 'Tell me what you want to achieve.', 'Szikszai Zsu vagyok, UX/UI tervező. Olyan oldalakat építek, amelyek első ránézésre bizalmat keltenek, és a látogatót a foglalásig vezetik.': 'I’m Szikszai Zsu, a UX/UI designer. I build pages that earn trust at first glance and guide visitors all the way to booking.', 'Elküldöm az üzenetet': 'Send message', 'Weboldalak, sablonok, arculat.': 'Websites, templates, branding.', 'Letisztult, mobilra tervezett digitális munkák.': 'Clean, mobile-first digital work.', 'Új': 'New', 'Fogászati landing page sablon, Figma + HTML.': 'Dental landing page template, Figma + HTML.', 'Fogászati landing page sablon előnézete': 'Dental landing page template preview', 'Fogászati landing page sablon megnyitása': 'Open the dental landing page template', 'Regisztrációs oldal öt város 5. osztályának. Akvarell háttér, közösen szerkeszthető osztálylisták, programterv és szobabeosztás.': 'Registration site for 5th-grade classes from five cities. Watercolour background, shared editable class lists, programme and room plan.', 'Alinia, Marosvásárhely. Fehér alap, olívazöld, üveghatású elemek.': 'Alinia, Târgu Mureș. White base, olive green, glass-effect elements.', 'DentalTop, Marosvásárhely. Világos alap, sötét zsályazöld.': 'DentalTop, Târgu Mureș. Light base, dark sage green.', 'Tihna Dental, Kolozsvár. Sötét olíva és neonlime, görgetéses megjelenés.': 'Tihna Dental, Cluj-Napoca. Dark olive and neon lime, scroll-reveal motion.', 'Livada Dental, Nagyszeben. Meleg krém, terrakotta és olíva, családi időpont-kártya.': 'Livada Dental, Sibiu. Warm cream, terracotta and olive, family appointment card.', 'Temelia Construct, Brassó. Fehér, szénfekete és narancs, ár-váltó szerkezetkész és kulcsrakész ház között.': 'Temelia Construct, Brașov. White, charcoal and orange, price switch between shell and turnkey house.', 'Szikszai Zsu weboldal-demói.': 'Szikszai Zsu’s website demos.',
    'Kézművesség · Keresztszemes': 'Craft · Cross-stitch', 'Népi hímzés': 'Folk embroidery', 'Keresztszemes': 'Cross-stitch', 'Népi minta': 'Folk pattern', 'A keresztszemes hímzés négyzetrácson születik: minden öltés egy kocka, és a kockákból lassan összeáll a minta. Ez a pávás minta milliméterpapírról való – két páva az életfa két oldalán, alattuk a szegély. Itt öltésről öltésre rajzolódik ki, ahogy a vásznon is.': 'Cross-stitch embroidery is born on a square grid: every stitch is a square, and slowly the squares add up to a pattern. This peacock design comes from graph paper – two peacocks on either side of the tree of life, with a border beneath them. Here it appears stitch by stitch, just as it does on linen.', 'Keresztszemes minták, öltésről öltésre.': 'Cross-stitch patterns, stitch by stitch.', 'Szikszai Zsu népi hímzései: keresztszemes minták.': 'Szikszai Zsu’s folk embroidery: cross-stitch patterns.', 'Két páva és életfa keresztszemes hímzésmintája': 'Cross-stitch pattern of two peacocks and the tree of life', 'Két páva és életfa keresztszemes hímzésmintája, kockánként kirajzolódva': 'Cross-stitch pattern of two peacocks and the tree of life, appearing square by square',
    'A népi hímzés ugyanolyan régi, mint a népdal és a tánc. Eleinte csak a módosabbak engedhették meg maguknak – drága anyagra, ezüst- és aranyszállal hímeztek. Aztán a falusi lányok is kitanulták, és a saját ingüket, kötényüket, terítőiket díszítették vele: kender- és lenvászonra öltöttek, otthon festett fonallal.': 'Folk embroidery is as old as folk song and dance. At first only the well-off could afford it – they stitched on costly fabric with silver and gold thread. Then village girls learned it too and decorated their own shirts, aprons and tablecloths: they stitched on hemp and linen with yarn they dyed at home.', 'A gyári textil megjelenésével a hímzés sokáig háttérbe szorult, ma viszont újra visszatalál hozzánk. Én a lassúsága miatt szeretem: türelmes munka, amelyben minden öltés számít.': 'When factory-made textiles arrived, embroidery faded into the background for a long time, but today it is finding its way back to us. I love it for its slowness: patient work in which every stitch counts.', 'Ez a pávás minta milliméterpapírról való: két páva az életfa két oldalán, alattuk a szegély. Itt öltésről öltésre rajzolódik ki, ahogy a vásznon is.': 'This peacock design comes from graph paper: two peacocks on either side of the tree of life, with a border beneath them. Here it appears stitch by stitch, just as it does on linen.', 'Minta típusa: pávás · 1930 · Gyergyó Kilyenfalva': 'Pattern type: peacock · 1930 · Kilyenfalva, Gyergyó',
    'Kattints a mintára: megáll, újabb kattintásra továbbmegy.': 'Click the pattern to pause it, click again to carry on.', 'Minta nyomtatása': 'Print pattern',
    'Minta típusa: szarvasos · 1959 · Disznód – Régen': 'Pattern type: deer · 1959 · Disznód – Régen', 'Szarvasos keresztszemes hímzésminta hullámos szegéllyel és virágsorral, kockánként kirajzolódva': 'Cross-stitch pattern with deer, a wave border and a row of flowers, appearing square by square',
    'Képzőművészként kezdtem, ma UX/UI tervezőként dolgozom. A klasszikus vizuális gondolkodást a digitális design logikájával kötöm össze, hogy olyan képek és felületek szülessenek, amelyek nemcsak szépek, hanem megmaradnak az emlékezetben.': 'I started out as a fine artist and today I work as a UX/UI designer. I bring classical visual thinking together with the logic of digital design, so that images and interfaces are not just beautiful but stay in the memory.', 'Kampányvizuálokat, arculatot és felhasználói felületeket készítek, a művészi látásmódot a legújabb mesterséges intelligencia eszközeivel ötvözve. Számomra a technológia nem helyettesíti a víziót, hanem új eszközt ad a kezébe: így fér meg egymás mellett a szépség és a használhatóság.': 'I create campaign visuals, brand identities and user interfaces, combining an artist’s eye with the latest AI tools. For me technology does not replace the vision – it puts a new tool in its hands, so beauty and usability can live side by side.', 'Minden vonás egy döntés. Nem hiszek a szerencsés véletlenekben, csak a több ezer óra munkával csiszolt ösztönökben. Előbb a szakértelem, aztán a koncepció, és az egészet az őszinteség tartja össze. Bármivel dolgozom, a szívem mélyén mindig művész maradok.': 'Every stroke is a decision. I don’t believe in lucky accidents, only in instincts honed over thousands of hours of work. Craft comes first, then the concept, and honesty holds it all together. Whatever I work with, at heart I will always be an artist.', 'Mind megnézem ↗': 'See them all ↗',
    'Arculatok megnyitása': 'Open visual identities', 'dROOT weboldala': 'dROOT website', 'Evolvo weboldala': 'Evolvo website', 'LifeCell weboldala': 'LifeCell website', 'Digitális illusztrációk: Together, Stone és piros sapkás profil': 'Digital illustrations: Together, Stone and a profile in a red cap', 'Logó-mozaik: Tihna, Alinia, DentalTop és Livada': 'Logo collage: Tihna, Alinia, DentalTop and Livada', 'Weboldal demók mozaikja: Alinia, DentalTop és Tihna Dental': 'Website demo collage: Alinia, DentalTop and Tihna Dental', 'Szikszai Zsu nemezeléses munkái.': 'Felting work by Szikszai Zsu.', 'Fenyves lábléc-animáció megnyitása': 'Open the pine forest footer animation', 'Pixeles lábléc: hegyek és fenyőerdő': 'Pixel footer: mountains and pine forest', 'Pixelek megnyitása': 'Open Pixels', 'Pixelekre bontott tájkép: nap és hegyvonulatok': 'Landscape broken into pixels: sun and mountain ranges', 'Tihna Dental logó-bemutató megnyitása': 'Open the Tihna Dental logo showcase', 'Tihna Dental logó': 'Tihna Dental logo', 'Alinia logó-bemutató megnyitása': 'Open the Alinia logo showcase', 'Alinia logó': 'Alinia logo', 'DentalTop logó-bemutató megnyitása': 'Open the DentalTop logo showcase', 'DentalTop logó': 'DentalTop logo', 'Livada Dental logó-bemutató megnyitása': 'Open the Livada Dental logo showcase', 'Livada Dental logó': 'Livada Dental logo', 'Túra és utazás landing page sablon megnyitása': 'Open the hiking and travel landing page template', 'Túra és utazás landing page sablon előnézete': 'Hiking and travel landing page template preview', 'Szoftver és SaaS landing page sablon megnyitása': 'Open the software and SaaS landing page template', 'Szoftver és SaaS landing page sablon előnézete': 'Software and SaaS landing page template preview', 'Wellness és jóga stúdió landing page sablon megnyitása': 'Open the wellness and yoga studio landing page template', 'Wellness és jóga stúdió landing page sablon előnézete': 'Wellness and yoga studio landing page template preview', 'Demo 1 megnyitása': 'Open demo 1', 'Demo 2 megnyitása': 'Open demo 2', 'Demo 3 megnyitása': 'Open demo 3', 'Demo 4 megnyitása': 'Open demo 4', 'Demo 5 megnyitása': 'Open demo 5', 'Demo 6 megnyitása': 'Open demo 6', 'Demo 1 nyelvei': 'Demo 1 languages', 'Demo 2 nyelvei': 'Demo 2 languages', 'Demo 3 nyelvei': 'Demo 3 languages', 'Demo 4 nyelvei': 'Demo 4 languages', 'Demo 5 nyelvei': 'Demo 5 languages', 'Demo 6 nyelvei': 'Demo 6 languages', 'Alinia fogszabályozó rendelő weboldala': 'Alinia orthodontic clinic website', 'DentalTop férfi fogászat weboldala': 'DentalTop men’s dentistry website', 'Tihna Dental fogászat weboldala': 'Tihna Dental clinic website', 'Livada Dental családi fogászat weboldala': 'Livada Dental family dentistry website', 'Temelia Construct építőipari cég weboldala': 'Temelia Construct construction company website', 'Daniel Rowan hegedűművész weboldala': 'Daniel Rowan violinist website', 'Demo 7 (jelszóval)': 'Demo 7 (password protected)', 'Waldorf Olimpia 2027 megnyitása': 'Open Waldorf Olimpia 2027', 'Waldorf Olimpia 2027 regisztrációs oldal': 'Waldorf Olimpia 2027 registration page', 'Waldorf Olimpia 2027 megnyitása (HU / RO)': 'Open Waldorf Olimpia 2027 (HU / RO)', 'Hegedűművész bemutatkozó': 'Violinist showcase', 'Daniel Rowan, Bath. Sötét és krém szekciók, réz gombok, koncertlista, esküvői csomagok és kereshető repertoár.': 'Daniel Rowan, Bath. Dark and cream sections, copper buttons, a concert list, wedding packages and a searchable repertoire.', 'Zárolt demo': 'Locked demo', 'Jelszóval érhető el, a tartalom nem látható.': 'Password protected, content hidden.',
    '← Landing pagek': '← Landing pages', 'Kész, mobilra tervezett oldal, amelyet néhány szövegcserével élesíthetsz.': 'A ready-made, mobile-first page you can launch with just a few text changes.',
    'Videó': 'Video', 'Videók': 'Videos', 'Rövid termék- és reklámvideók cégeknek. Mind megtalálod a TikTokon.': 'Short product and ad videos for companies. You can find them all on TikTok.',
    'Szikszai Zsu rövid videói cégeknek.': 'Short videos for companies by Szikszai Zsu.', 'Videó · Motion design': 'Video · Motion design', 'Rövid termék-, reklám- és AI-videók cégeknek. A legújabbak a TikTokon is.': 'Short product, ad and AI videos for companies. The latest ones are on TikTok too.', 'Rövid termék-, reklám- és AI-videók cégeknek.': 'Short product, ad and AI videos for companies.', 'TikTok-profilom': 'My TikTok profile', 'Mézeskalács': 'Gingerbread', 'AI-videó, ünnepi recept': 'AI video, holiday recipe', 'dROOT · Adatbiztonság': 'dROOT · Data security', 'Mozgó tipográfia, reklám': 'Kinetic typography, ad', 'dROOT · „Kérdezd Anát”': 'dROOT · “Ask Ana”', 'Rövid történet': 'Short story', 'dROOT · 3D fogstátusz': 'dROOT · 3D dental chart', 'Termékvideó, felületanimáció': 'Product video, UI animation', 'Reklámvideó': 'Ad video', 'dROOT · Páciensélmény': 'dROOT · Patient experience', 'Márkavideó': 'Brand video', 'Evolvo · Folyamat': 'Evolvo · Workflow', 'Folyamat-animáció': 'Workflow animation', 'dROOT · Számokban': 'dROOT · In numbers', 'Adatvideó': 'Data video', 'Evolvo · 10+ év': 'Evolvo · 10+ years', 'Rövid social videó': 'Short social video',
    'Lépjen kapcsolatba velünk': 'Get in touch', 'Lépjen kapcsolatba velem': 'Get in touch',
  };
  const translate = (text) => {
    if (translations[text]) return translations[text];
    if (text.endsWith(' — Pixelpin')) {
      const title = text.replace(' — Pixelpin', '');
      return (title === 'Az oldal nem található' ? 'Page not found' : translations[title] || title) + ' — Pixelpin';
    }
    if (text === 'Pixelpin — Weboldalak, sablonok, arculat') return 'Pixelpin — Websites, templates, branding';
    return text;
  };
  const texts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest('script, style') && node.textContent.trim()) texts.push([node, node.textContent]);
  }
  const attributes = [];
  document.querySelectorAll('[alt], [aria-label], meta[name="description"]').forEach(el => {
    ['alt', 'aria-label', 'content'].forEach(attr => {
      if (el.hasAttribute(attr)) attributes.push([el, attr, el.getAttribute(attr)]);
    });
  });
  const title = document.title;
  const localize = (text, lang) => {
    if (lang === 'hu') return text;
    const english = translate(text);
    if (lang === 'en') return english;
    if (text === 'munkák') return location.pathname.includes('hagyomanyos') ? 'tradiționale' : 'digitale';
    const ro = window.portfolioRomanian || {};
    if (ro[english]) return ro[english];
    if (english.endsWith(' — Pixelpin')) {
      const base = english.replace(' — Pixelpin', '');
      return (base === 'Page not found' ? 'Pagina nu a fost găsită' : ro[base] || base) + ' — Pixelpin';
    }
    if (english === 'Pixelpin — Websites, templates, branding') return 'Pixelpin — Site-uri web, șabloane, identitate vizuală';
    if (english.startsWith('Pixelpin — ')) return 'Pixelpin — ' + ro['Visual artist · UX/UI designer'];
    return english;
  };
  let header = document.querySelector('.site-header');
  if (!header) {
    header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML = '<a class="brand" href="/"><span class="notranslate" translate="no">PI<span class="brand-x">X</span>ELPINS</span></a>';
    document.body.prepend(header);
  }
  const switcher = document.createElement('div');
  switcher.className = 'language-switch notranslate';
  switcher.setAttribute('translate', 'no');
  switcher.setAttribute('role', 'group');
  switcher.innerHTML = '<button type="button" class="language-toggle" translate="no" aria-expanded="false"><span class="language-current"></span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="language-options"><button type="button" translate="no" lang="hu" data-lang="hu">HU</button><button type="button" translate="no" lang="en" data-lang="en">EN</button><button type="button" translate="no" lang="ro" data-lang="ro">RO</button></div>';
  header.append(switcher);
  const languageToggle = switcher.querySelector('.language-toggle');
  const setSwitcherOpen = open => {
    switcher.classList.toggle('open', open);
    languageToggle.setAttribute('aria-expanded', String(open));
  };
  document.addEventListener('click', event => {
    if (!switcher.contains(event.target)) setSwitcherOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setSwitcherOpen(false);
  });
  function setLanguage(lang) {
    const english = lang === 'en';
    document.documentElement.lang = lang;
    texts.forEach(([node, original]) => {
      node.textContent = original.replace(original.trim(), localize(original.trim(), lang));
    });
    attributes.forEach(([el, attr, original]) => el.setAttribute(attr, localize(original, lang)));
    document.title = localize(title, lang);
    switcher.setAttribute('aria-label', lang === 'ro' ? 'Limbă' : english ? 'Language' : 'Nyelv');
    const names = { hu: 'Magyar', en: 'English', ro: 'Română' };
    switcher.querySelector('.language-current').textContent = lang.toUpperCase();
    languageToggle.setAttribute('aria-label', `${lang === 'ro' ? 'Limbă' : english ? 'Language' : 'Nyelv'}: ${names[lang]}`);
    switcher.querySelectorAll('button[data-lang]').forEach(button => {
      button.textContent = button.dataset.lang.toUpperCase();
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
      button.setAttribute('aria-label', { hu: 'Magyar', en: 'English', ro: 'Română' }[button.dataset.lang]);
    });
    try { localStorage.setItem('portfolio-language', lang); } catch {}
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (href.startsWith('#') || /^(mailto:|tel:)/.test(href)) return;
      const url = new URL(href || '/', location.href);
      if (url.origin !== location.origin) return;
      url.searchParams.set('lang', lang);
      link.href = url.pathname + url.search + url.hash;
    });
  }
  switcher.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === languageToggle) {
      setSwitcherOpen(!switcher.classList.contains('open'));
      return;
    }
    setSwitcherOpen(false);
    setLanguage(button.dataset.lang);
    const url = new URL(location.href);
    url.searchParams.set('lang', button.dataset.lang);
    history.replaceState(null, '', url);
  });
  let saved;
  try { saved = localStorage.getItem('portfolio-language'); } catch {}
  const requested = new URLSearchParams(location.search).get('lang');
  setLanguage(['hu', 'en', 'ro'].includes(requested || saved) ? requested || saved : 'hu');
})();
