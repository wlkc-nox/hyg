export const company = {
  brand: 'Hyper Gravity Studio',
  name: 'HYPER GRAVITY STUDIO PTE. LTD.',
  registrationDate: 'Sep 08, 2025',
  registrationDateISO: '2025-09-08',
  legalEntityType: 'Exempt private company limited by shares',
  primaryBusinessActivity: '58201',
  secondaryBusinessActivity:
    'Wholesale of computer games (including electronic games and video game consoles)',
  address: '91 Bencoolen Street, #12-003, Sunshine Plaza, Singapore 189652',
  status: 'Live Company',
  agency: 'Accounting and Corporate Regulatory Authority (ACRA)',
}

export const games = [
  { icon: '5.png', title: 'Monster Chase' },
  { icon: '6.png', title: 'Bottles & Cans Challenge' },
  { icon: '7.png', title: 'Screw Puzzle' },
  { icon: '8.png', title: 'We Are Foodies' },
  { icon: '9.png', title: 'Flying Block Blast' },
  { icon: '10.png', title: 'Open a Shop' },
  { icon: '11.jpeg', title: 'Brain Teaser Adventure' },
  { icon: '12.png', title: 'King of the Sea' },
  { icon: '13.png', title: 'Bounce to Riches' },
  { icon: '14.jpeg', title: "Let's Make Pizza" },
  { icon: '15.png', title: 'Pedal Power' },
  { icon: '16.jpeg', title: 'Weapons & Peace' },
  { icon: '17.png', title: 'My Hot Pot Shop' },
  { icon: '18.png', title: 'Car Inventor' },
  { icon: '19.jpeg', title: 'Be the Big Boss' },
  { icon: '20.png', title: 'Restaurant Rush' },
]

export function assetPath(file) {
  return import.meta.env.BASE_URL + file
}
