// Intimo Life Korean women's hairstyles, in article order. Lengths use the fitted scalp radius.
export const koreanStyles = {
  'Soft Bob with Bangs': {
    part:-.09, lift:.115, fullness:.12, length:2.87, layers:.36, wave:.035,
    fringe:'wispy', blunt:true, turn:.04, bangDensity:.74, tuck:true
  },
  'Textured Short Korean Hair': {
    part:-.24, lift:.142, fullness:.14, length:2.24, layers:.38, wave:.084,
    fringe:'wispy', turn:-.085, bangDensity:.55, angle:.23, tuck:true
  },
  'Medium-Length Layers with Bangs': {
    part:-.28, lift:.106, fullness:.156, length:3.88, layers:.62, wave:.06,
    fringe:'wispy', turn:.27, bangDensity:.57, sweep:.28, tuck:true
  },
  'Long Layered Korean Hair': {
    part:-.045, lift:.172, fullness:.21, length:5.33, layers:1.32, wave:.14,
    fringe:'open', turn:.33, frame:.88, sweep:.18
  },
  'Side Braid with Soft Waves': {
    part:0, lift:.085, fullness:.08,
    fringe:'loose', tie:'low', braid:'side', tendril:.72
  },
  'Tousled Short Hair with Bangs': {
    part:-.1, lift:.192, fullness:.21, length:2.18, layers:.48, wave:.163,
    fringe:'wispy', turn:-.046, bangDensity:.47, sweep:.18, streak:.08
  },
  'Half-Up with Loose Curls': {
    part:.02, lift:.146, fullness:.13, length:5.57, layers:.64, wave:.136,
    fringe:'loose', half:true, curl:.17, tendril:.62, onset:.21
  },
  'Long Layers with Curtain Bangs': {
    part:0, lift:.127, fullness:.16, length:6.28, layers:.88, wave:.116,
    fringe:'curtain', frame:.88, bangDensity:.55, turn:.17
  },
  'Sleek Layered Korean Hair': {
    part:-.035, lift:.078, fullness:.085, length:4.87, layers:1.08, wave:.016,
    fringe:'open', frame:1.23, sweep:.12, turn:.045
  },
  'Voluminous Curls with a Glossy Finish': {
    part:-.08, lift:.164, fullness:.3, length:5.25, layers:.65, wave:.15,
    fringe:'open', curl:.258, turns:1.67, onset:.24, gloss:1.65
  },
  'Messy Bun with Wispy Bangs': {
    part:-.06, lift:.127, fullness:.085,
    fringe:'wispy', tie:'high', bun:.64, bangDensity:.41, tendril:1.3, stray:1
  },
  'Classic Updo with Soft Curls': {
    part:.04, lift:.136, fullness:.115,
    fringe:'loose', tie:'low', bun:.65, tendril:1.08, stray:.32, ringlet:true
  },
  'Sleek Short Bob': {
    part:-.45, lift:.118, fullness:.127, length:2.28, layers:.19, wave:.012,
    fringe:'parted', blunt:true, turn:.255, tuck:true, angle:.4, sweep:.42
  },
  'Soft Waves with a Middle Part': {
    part:0, lift:.141, fullness:.19, length:3.72, layers:.34, wave:.164,
    fringe:'open', curl:.118, turns:1.12, onset:.23
  },
  'Blunt Bob with Full Bangs': {
    part:-.015, lift:.092, fullness:.105, length:2.53, layers:.035, wave:.004,
    fringe:'blunt', blunt:true, turn:.09, gloss:1.28
  },
  'Voluminous Curls with Side Part': {
    part:-.39, lift:.184, fullness:.245, length:3.44, layers:.46, wave:.162,
    fringe:'parted', curl:.198, turns:1.38, sweep:.32, onset:.16
  },
  'Sleek Long Hair with Subtle Layers': {
    part:.025, lift:.072, fullness:.1, length:6.64, layers:.29, wave:.012,
    fringe:'open', frame:.42, turn:.12, gloss:1.37
  },
  'Braided Crown with Loose Strands': {
    part:0, lift:.082, fullness:.063,
    fringe:'loose', tie:'low', braid:'crown', tendril:1.08
  },
  'Short Curly Bob with Bangs': {
    part:-.085, lift:.224, fullness:.31, length:2.34, layers:.36, wave:.12,
    fringe:'curly', curl:.18, turns:1.52
  },
  'High Ponytail with Sleek Finish': {
    part:0, lift:.062, fullness:.042,
    fringe:'loose', tie:'high', pony:6.67, tendril:.74, gloss:1.42
  },
  'Messy Updo with Wispy Layers': {
    part:.08, lift:.166, fullness:.118,
    fringe:'loose', tie:'high', bun:.73, tendril:1.47, stray:1.45
  },
  'Sleek Low Ponytail with Face-Framing Strands': {
    part:0, lift:.047, fullness:.051,
    fringe:'loose', tie:'low', partedPony:true, pony:3.8, tendril:.82
  },
  'Long Waves with Curtain Bangs': {
    part:-.025, lift:.137, fullness:.204, length:5.59, layers:.84, wave:.153,
    fringe:'curtain', curl:.157, turns:1.58, bangDensity:.64, onset:.32, turn:.22
  },
  'Pixie Cut with Textured Layers': {
    part:-.32, lift:.181, fullness:.104, length:1.68, layers:.26, wave:.047,
    fringe:'crop', pixie:true, sweep:.26
  },
  'Soft Bob with Subtle Waves': {
    part:-.18, lift:.149, fullness:.175, length:2.42, layers:.235, wave:.107,
    fringe:'parted', turn:.02, sweep:.17
  },
  'Glamorous Curls with Highlights': {
    part:-.26, lift:.16, fullness:.222, length:5.56, layers:.52, wave:.12,
    fringe:'parted', curl:.219, streak:.124, sweep:.27, onset:.19, turns:1.77
  },
  'Sleek Bob with Wispy Bangs': {
    part:-.04, lift:.084, fullness:.097, length:2.52, layers:.083, wave:.012,
    fringe:'wispy', blunt:true, turn:.16, bangDensity:.52, tuck:true, angle:.21
  },
  'Long Straight Hair with Soft Bangs': {
    part:.005, lift:.096, fullness:.11, length:6.44, layers:.36, wave:.014,
    fringe:'wispy', frame:.53, bangDensity:.54, turn:.08
  },
};

for(const style of Object.values(koreanStyles))style.contoured=true;

export const hairStyles = {
  'French bob': {
    part: -.06, lift: .116, fullness: .16, length: 2.02, layers: .15, wave: .065,
    blunt: true, fringe: 'blunt'
  },
  'Side-swept wavy lob': {
    part: -.41, lift: .153, fullness: .19, length: 3.37, layers: .27, wave: .18,
    blunt: true, tuck: true, fringe: 'swept'
  },
  'Long layers': {
    part: .025, lift: .088, fullness: .15, length: 5.45, layers: .75, wave: .12,
    fringe: 'curtain'
  },
  'Curly shag': {
    part: -.09, lift: .233, fullness: .29, length: 3.24, layers: .81,
    wave: .09, curl: .20, fringe: 'curly'
  },
  'High ponytail': {
    part: .035, lift: .088, fullness: .057, tie: 'high', fringe: 'wispy'
  },
  'Low bun': {
    part: .01, lift: .039, fullness: .042, tie: 'low', fringe: 'tendrils'
  },
  ...koreanStyles
};

const previousStyles = {
  'French bob': ['bob', 'Bob cut', 'Asymmetrical cut', 'Straight bangs', 'Baby bangs'],
  'Side-swept wavy lob': ['lob', 'Long bob (Lob)', 'Side-parted hair', 'Wavy hair', 'Beach waves', 'Blowout', 'Feather cut', 'Side-swept bangs', 'Blunt cut'],
  'Curly shag': ['Curly hair', 'Tight curls', 'Loose curls', 'Shag cut', 'Wolf cut', 'Choppy bangs', 'Floral curls'],
  'Long layers': ['Straight hair', 'Middle-parted hair', 'Slicked-back hair', 'Butterfly cut', 'Layer cut',
    'U-cut', 'V-cut', 'Step cut', 'Hime cut', 'Jellyfish cut', 'Octopus cut', 'Curtain bangs', 'Wispy bangs',
    'Bottleneck bangs', 'Korean see-through bangs', 'Face-framing bangs', 'Puff hairstyle', 'Maang tikka hairstyle',
    'Half-up half-down', 'Half-up braided hairstyle', 'Twisted half-up hairstyle', 'Waterfall braid'],
  'High ponytail': ['Low ponytail', 'Side ponytail', 'Messy ponytail', 'Bubble ponytail', 'Sleek ponytail',
    'Braided ponytail', 'Pigtails', 'Half ponytail', 'Classic braid', 'French braid', 'Dutch braid',
    'Fishtail braid', 'Side braid', 'Double braids', 'Boxer braids', 'Box braids', 'Cornrows', 'Rope braid',
    'Paranda braid', 'Traditional jada', 'Traditional single braid', 'Traditional double braids'],
  'Low bun': ['Messy bun', 'High bun', 'Space buns', 'Braided bun', 'Top knot', 'Sleek bun',
    'Ballet bun', 'French twist', 'Chignon bun', 'Half bun', 'Claw clip hairstyle', 'Crown braid', 'Gajra bun', 'Bridal bun']
};
const legacyHair = new Map(Object.entries(previousStyles).flatMap(([current, names]) => names.map(name => [name, current])));

export function resolveHairStyle(name, fallback) {
  return Object.hasOwn(hairStyles, name) ? name : legacyHair.get(name) ?? fallback;
}
