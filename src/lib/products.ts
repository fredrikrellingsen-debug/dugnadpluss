import type { Product } from '@/types';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-nordmyk-toalettpapir',
    slug: 'nordmyk-toalettpapir-40',
    name: 'NordMyk Toalettpapir 3-lags',
    category: 'Papir',
    packSize: '40 ruller',
    retailPrice: 390,
    costPrice: 220,
    profitPerUnit: 170,
    valueHighlight: '8 ekstra ruller + lavere pris',
    description:
      'Mykt og slitesterkt 3-lags toalettpapir av høy kvalitet i stor dugnadssekk. Hele 40 ruller gir familien mer papir for pengene enn vanlige 32-pakninger.',
    image: '/images/prod-toalettpapir.webp',
    featured: true,
  },
  {
    id: 'prod-nordmyk-familieballe',
    slug: 'nordmyk-familieballe-56',
    name: 'NordMyk Familieballe XL',
    category: 'Papir',
    packSize: '56 ruller',
    retailPrice: 450,
    costPrice: 240,
    profitPerUnit: 210,
    valueHighlight: '8 ekstra ruller + 20 kr rimeligere',
    description:
      'Vår aller mest lønnsomme bestselger for laget. Ekstra stor familieballe med 56 myke ruller til lavere pris enn tradisjonelle dugnadspakker.',
    image: '/images/prod-toalettpapir.webp',
    featured: true,
  },
  {
    id: 'prod-fjordtork-kjokkenrull',
    slug: 'fjordtork-kjokkenrull-36',
    name: 'FjordTørk Kjøkkenrull Storsekken',
    category: 'Papir',
    packSize: '36 ruller',
    retailPrice: 440,
    costPrice: 260,
    profitPerUnit: 180,
    valueHighlight: '4 ekstra ruller + 30 kr rimeligere',
    description:
      'Ekstra absorberende og lofritt kjøkkenpapir som tåler våte overflater. Leveres i praktisk storsekk med 36 ruller som varer lenge.',
    image: '/images/prod-kjokkenrull.webp',
    featured: true,
  },
  {
    id: 'prod-fjordtork-senterrull',
    slug: 'fjordtork-senterrull-10',
    name: 'FjordTørk Senterrull 10-pakk',
    category: 'Papir',
    packSize: '10 ruller',
    retailPrice: 390,
    costPrice: 220,
    profitPerUnit: 170,
    valueHighlight: '2 ekstra ruller + 30 kr rimeligere',
    description:
      'Kraftig tørkerull til garasje, verksted, hytte og kjøkken. Med 10 store ruller i pakken får kjøperen mer tørkepapir til en lavere pris.',
    image: '/images/prod-senterrull.webp',
    featured: false,
  },
  {
    id: 'prod-varde-bambussokker',
    slug: 'varde-bambussokker-5',
    name: 'Varde Bambussokker 5-pakk',
    category: 'Sokker',
    packSize: '5 par (str. 36–40 / 41–45)',
    retailPrice: 140,
    costPrice: 65,
    profitPerUnit: 75,
    valueHighlight: '5 par myk bambus til 140 kr',
    description:
      'Pustende og temperaturregulerende hverdagssokker i myk bambusviskose uten gnagende tåsøm. Et enkelt kjøp alle har bruk for.',
    image: '/images/prod-sokker.webp',
    featured: true,
  },
  {
    id: 'prod-glod-tennposer',
    slug: 'glod-tennposer-250',
    name: 'Glød Tennposer Storboks',
    category: 'Hjem & Sikkerhet',
    packSize: '250 tennposer',
    retailPrice: 220,
    costPrice: 95,
    profitPerUnit: 125,
    valueHighlight: '50 ekstra tennposer + 30 kr rimeligere',
    description:
      'Luktfrie og effektive tennposer for rask opptenning i peis, vedovn og bålpanne. Storboksen med 250 poser holder gjennom hele fyringssesongen.',
    image: '/images/prod-tennposer.webp',
    featured: false,
  },
  {
    id: 'prod-trygghjem-brannteppe',
    slug: 'trygghjem-brannteppe-xl',
    name: 'TryggHjem Brannteppe XL',
    category: 'Hjem & Sikkerhet',
    packSize: '1,5 × 1,5 m',
    retailPrice: 220,
    costPrice: 95,
    profitPerUnit: 125,
    valueHighlight: 'Større sikkerhetsflate + lavere pris',
    description:
      'Slitesterkt brannteppe i glassfiber for kjøkken, hytte og bobil. Ekstra stor duk på 1,5 × 1,5 meter gir tryggere slukking av små branntilløp.',
    image: '/images/prod-brannteppe.webp',
    featured: false,
  },
  {
    id: 'prod-tryggtur-forstehjelp',
    slug: 'tryggtur-forstehjelpssett-24',
    name: 'TryggTur Førstehjelpssett Pluss',
    category: 'Hjem & Sikkerhet',
    packSize: '24 deler',
    retailPrice: 220,
    costPrice: 95,
    profitPerUnit: 125,
    valueHighlight: '10 ekstra deler + lavere pris',
    description:
      'Kompakt og innholdsrik førstehjelpsveske med 24 deler til bil, tursekk og idrettsbag. En nyttig trygghet i hverdagen som gir høy fortjeneste til laget.',
    image: '/images/prod-forstehjelp.webp',
    featured: false,
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function formatNok(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = Math.abs(rounded)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${rounded < 0 ? '-' : ''}${formatted} kr`;
}
