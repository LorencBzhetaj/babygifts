// Landing pages for real searches. Text uses only facts already published on the site
// (contents, personalisation, delivery area). No prices here on purpose.
const isBasket = (p) => /^shport/i.test(p.name);

export const categories = [
  {
    slug: 'dhurata-per-bebe-te-sapolindur',
    nav: 'Dhurata për të sapolindur',
    title: 'Dhurata për bebe të sapolindur',
    seoTitle: 'Dhurata për Bebe të Sapolindur në Tiranë | Baby Gifts',
    description:
      'Dhurata për bebe të sapolindur në Tiranë: shporta dhe kuti me veshje, furçë natyrale dhe detaje të personalizuara me emrin e bebit. Porosit në WhatsApp.',
    intro: [
      'Kur lind një fëmijë, dhurata më e bukur është ajo që përdoret dhe mbahet mend. Në çdo set bashkojmë veshje për bebin me detaje që mbeten kujtim, të gjitha të paketuara e gati për t’u dhuruar.',
      'Shportat dhe kutitë punohen me dorë në Tiranë dhe mund të personalizohen me emrin e bebit.',
    ],
    sections: [
      {
        h: 'Çfarë gjen brenda një dhurate për të sapolindur',
        items: [
          'veshje për bebe në rozë, blu celeste ose krem',
          'çorape të buta ose të punuara me dorë',
          'furçë natyrale për flokët e bebit',
          'fjongo, lule të thata ose sapun në formë luleje, sipas setit',
          'kartë urimi ose kartë me emrin e bebit',
        ],
      },
      {
        h: 'Si ta zgjedhësh kur nuk e di gjininë e bebit',
        p: 'Zgjidh një set neutral. Shporta Krem & Karamel u shkon si vajzave, si djemve, ndaj është zgjedhje e sigurt edhe para lindjes ose për një baby shower.',
      },
      {
        h: 'Kur ta porosisësh',
        p: 'Në Tiranë dorëzojmë brenda 48 orëve. Nëse e do dhuratën me emrin e bebit, na e dërgo emrin saktësisht siç dëshiron të shkruhet.',
      },
    ],
    filter: () => true,
    faq: [
      ['A mund ta porosis dhuratën para se të lindë bebi?', 'Po. Nëse emri nuk është vendosur ende, zgjidh një set neutral pa emër, ose na shkruaj dhe gjejmë bashkë mënyrën më të mirë.'],
      ['A vjen dhurata e paketuar?', 'Po. Çdo shportë dhe kuti vjen e paketuar dhe gati për t’u dhuruar.'],
    ],
  },
  {
    slug: 'shporta-per-bebe',
    nav: 'Shporta për bebe',
    title: 'Shporta për bebe',
    seoTitle: 'Shporta për Bebe të Personalizuara në Tiranë | Baby Gifts',
    description:
      'Shporta për bebe të punuara me dorë në Tiranë, me veshje, furçë natyrale, fjongo dhe emrin e bebit. Shiko modelet për vajza, djem dhe neutrale.',
    intro: [
      'Shporta e bebit është dhuratë dhe njëkohësisht diçka që mbetet në dhomë. Pasi hapen dhuratat, prindërit mund ta përdorin për çorape, lodra të vogla ose kremrat e bebit.',
      'I përgatisim me dorë një nga një. Zgjidh ngjyrat dhe na trego emrin, nëse e do të personalizuar.',
    ],
    sections: [
      {
        h: 'Modelet e shportave',
        items: [
          'Shportë Rozë & Ari: tone rozë, për vajza',
          'Shportë Krem & Karamel: neutrale, me veshje krem',
          'Shportë “Welcome Baby”: stil natyral me fjongo dhe lule të thata',
          'Shportë me Emër Ari: emri i bebit në shkronja ari',
        ],
      },
      {
        h: 'Shportë apo kuti dhuratë?',
        p: 'Shporta ka pamje natyrale dhe ripërdoret lehtë në shtëpi. Kutia është më e përmbledhur dhe e lehtë për t’u mbajtur, ndaj përshtatet mirë kur do ta çosh dhuratën në maternitet.',
      },
      {
        h: 'Personalizimi',
        p: 'Mund të shtojmë emrin e bebit me shkronja ari ose një kartë me emër. Na shkruaj në WhatsApp emrin, ngjyrën që preferon dhe datën kur të duhet.',
      },
    ],
    filter: isBasket,
    faq: [
      ['A mund t’i ndryshoj ngjyrat e shportës?', 'Na shkruaj ngjyrën që dëshiron dhe të themi çfarë kemi gati për atë moment.'],
      ['Për sa kohë dorëzohet një shportë në Tiranë?', 'Brenda 48 orëve nga konfirmimi i porosisë.'],
    ],
  },
  {
    slug: 'dhurata-per-bebe-vajza',
    nav: 'Dhurata për vajza',
    title: 'Dhurata për bebe vajza',
    seoTitle: 'Dhurata për Bebe Vajza | Shporta Rozë me Emër, Tiranë',
    description:
      'Dhurata për bebe vajza: shporta rozë me veshje, fjongo, arush dhe emrin e saj. Të punuara me dorë në Tiranë, të paketuara dhe gati për t’u dhuruar.',
    intro: [
      'Rozë e butë, fjongo dhe një emër i shkruar me kujdes. Setet për vajza janë menduar për vizitën e parë pas lindjes, për baby shower ose për një kujtim nga gjyshja, halla apo tezja.',
    ],
    sections: [
      {
        h: 'Ide sipas personit që e dhuron',
        items: [
          'nga gjyshërit: një set i plotë me album kujtimesh dhe arush',
          'nga shoqet e nënës: shportë rozë me fjongo dhe kartë me emër',
          'nga kolegët: një shportë e përbashkët, e personalizuar me emrin e vajzës',
        ],
      },
      {
        h: 'Emri i saj në shkronja ari',
        p: 'Emri vendoset në shportë me shkronja ari. Kontrollo drejtshkrimin me prindërit para se ta konfirmosh, sidomos kur emri ka ë ose ç.',
      },
    ],
    filter: (p) => p.category === 'vajza' || p.category === 'personalizuar',
    faq: [
      ['A ka edhe ngjyra të tjera përveç rozës?', 'Po. Shporta Krem & Karamel, në tone neutrale, i shkon shumë mirë edhe një vajze.'],
      ['A mund të shtohet një mesazh urimi?', 'Disa sete kanë kartë me emër ose kartë urimi. Na e shkruaj tekstin bashkë me porosinë në WhatsApp.'],
    ],
  },
  {
    slug: 'dhurata-per-bebe-djem',
    nav: 'Dhurata për djem',
    title: 'Dhurata për bebe djem',
    seoTitle: 'Dhurata për Bebe Djem | Kuti Blu me Emër, Tiranë',
    description:
      'Dhurata për bebe djem: kuti blu celeste me veshje, çorape, furçë dhe kartë me emrin e tij, si dhe sete neutrale. Porosit në Tiranë me WhatsApp.',
    intro: [
      'Për djemtë kemi kutinë blu “Welcome Baby”, me veshje blu celeste, çorape të punuara me dorë dhe kartë me emrin e bebit. Nëse preferon diçka më pak klasike, shporta neutrale Krem & Karamel është po aq e përshtatshme.',
    ],
    sections: [
      {
        h: 'Çfarë ka kutia blu',
        items: ['veshje blu celeste', 'çorape të punuara me dorë', 'furçë për bebe', 'kartë e personalizuar me emrin', 'fjongo blu dhe kuti dhurate me kapak'],
      },
      {
        h: 'Kur përshtatet një kuti',
        p: 'Kutia mbyllet dhe mbahet lehtë, ndaj është praktike për vizitën në maternitet.',
      },
    ],
    filter: (p) => p.category === 'djem' || /krem/i.test(p.name),
    first: (p) => p.category === 'djem',
    faq: [
      ['A mund të vendoset emri i djalit në kuti?', 'Seti përfshin një kartë me emrin e bebit. Për emër në shkronja ari, na shkruaj para porosisë.'],
      ['Çfarë zgjedh nëse prindërit nuk duan blu?', 'Shportën Krem & Karamel, në tone neutrale.'],
    ],
  },
];

export const findCategory = (slug) => categories.find((c) => c.slug === slug);
// Most specific page first, so breadcrumbs point to it.
export const categoriesForProduct = (product) => categories.filter((c) => c.filter(product)).reverse();
