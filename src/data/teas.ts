export type Tea = {
  number: string
  name: string
  hindi: string
  description: string
  price: string
  note: string
  image: string
  alt: string
}

export const teas: Tea[] = [
  {
    number: '01',
    name: 'Jafrani Zafran Chai',
    hindi: 'जाफ़रानी ज़ाफ़रान चाय',
    description: 'Saffron threads, green cardamom and slow-simmered milk. A little royal, a lot comforting.',
    price: '₹89',
    note: 'THE HOUSE SPECIAL',
    image: 'photo-1571934811356-5cc061b6821f',
    alt: 'A beautifully poured cup of spiced Indian chai',
  },
  {
    number: '02',
    name: 'Adrak Wali Chai',
    hindi: 'अदरक वाली चाय',
    description: 'Freshly crushed ginger meets strong Assam tea. That familiar first sip, made just right.',
    price: '₹49',
    note: 'A CROWD FAVOURITE',
    image: 'photo-1544787219-7f47ccb76574',
    alt: 'Warm tea poured into a glass cup',
  },
  {
    number: '03',
    name: 'Elaichi Chai',
    hindi: 'इलायची चाय',
    description: 'Fragrant green cardamom, whole milk and patiently brewed tea leaves. Sweetly aromatic.',
    price: '₹59',
    note: 'SOFT & FRAGRANT',
    image: 'photo-1576092768241-dec231879fc3',
    alt: 'A freshly brewed cup of tea with cardamom',
  },
  {
    number: '04',
    name: 'Masala Cutting Chai',
    hindi: 'मसाला कटिंग चाय',
    description: 'A punchy little pour of house-ground spices. Big on warmth, perfect for a quick break.',
    price: '₹39',
    note: 'SMALL CUP, BIG HEART',
    image: 'photo-1594631252845-2b4d7f6d8dfe',
    alt: 'Indian masala chai served fresh',
  },
  {
    number: '05',
    name: 'Kesar Badam Chai',
    hindi: 'केसर बादाम चाय',
    description: 'Saffron, slivered almonds and a creamy, leisurely brew. Your afternoon deserves this.',
    price: '₹99',
    note: 'A LITTLE INDULGENCE',
    image: 'photo-1561336526-2914f13ceb36',
    alt: 'Creamy milk tea served in a traditional cup',
  },
]
