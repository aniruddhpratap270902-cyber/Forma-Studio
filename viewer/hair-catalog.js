// Lengths and offsets are in units of the fitted head's half-width.
const loose = (length, options = {}) => ({ length, ...options });
const pony = (tie, options = {}) => ({ tie, tail: 'plain', ...options });
const bun = (tie, options = {}) => ({ tie, coil: true, ...options });
const braid = (options = {}) => pony('low', { tail: 'braid', ...options });
const fringe = (bangs, options = {}) => loose(2.5, { bangs, ...options });

export const hairGroups = {
  'Open hairstyles': {
    'Straight hair': loose(3.4), 'Wavy hair': loose(3.2,{wave:.13}),
    'Curly hair': loose(2.6,{curl:.16}), 'Beach waves': loose(3,{wave:.23, layers:.3}),
    'Loose curls': loose(3.3,{curl:.23, turns:2}), 'Tight curls': loose(2.3,{curl:.12, turns:7}),
    'Blowout': loose(2.7,{wave:.18,volume:.2,layers:.55}),
    'Slicked-back hair': loose(3,{sweep:1.8}), 'Middle-parted hair': loose(3.1,{part:0}),
    'Side-parted hair': loose(3.1,{part:.48,tuck:1.08})
  },
  'Ponytail hairstyles': {
    'High ponytail': pony('high'), 'Low ponytail': pony('low'), 'Side ponytail': pony('side'),
    'Messy ponytail': pony('mid',{messy:true}), 'Bubble ponytail': pony('mid',{tail:'bubble'}),
    'Sleek ponytail': pony('mid',{slim:true}), 'Braided ponytail': braid({tie:'high'}),
    'Pigtails': pony('pair')
  },
  'Bun hairstyles': {
    'Messy bun': bun('mid',{messy:true}), 'High bun': bun('high'), 'Low bun': bun('low'),
    'Space buns': bun('space'), 'Braided bun': bun('mid',{plait:true}),
    'Top knot': bun('top',{slim:true}), 'Sleek bun': bun('mid',{slim:true}),
    'Ballet bun': bun('mid',{flat:true}), 'French twist': bun('mid',{upright:true}),
    'Chignon bun': bun('low',{flat:true})
  },
  'Braided hairstyles': {
    'Classic braid': braid(), 'French braid': braid({rows:1}), 'Dutch braid': braid({rows:1,raised:true}),
    'Fishtail braid': braid({tail:'fishtail'}), 'Waterfall braid': loose(2.8,{band:'waterfall',wave:.12}),
    'Crown braid': {band:'crown',coil:true,tie:'low',slim:true}, 'Side braid': braid({tie:'side'}),
    'Double braids': braid({tie:'pair'}), 'Boxer braids': braid({tie:'pair',rows:2,raised:true}),
    'Box braids': braid({rows:12,box:true}), 'Cornrows': braid({rows:8}),
    'Rope braid': braid({tail:'rope'})
  },
  'Half-tied hairstyles': {
    'Half-up half-down': loose(3,{tie:'mid',tail:'plain',sweep:1.12}),
    'Half bun': loose(2.8,{tie:'high',coil:true,sweep:1.22}),
    'Half ponytail': loose(2.5,{tie:'high',tail:'plain',sweep:1.45}),
    'Claw clip hairstyle': loose(1.4,{tie:'mid',coil:true,upright:true,clip:true,sweep:1.65}),
    'Half-up braided hairstyle': loose(3,{tie:'mid',tail:'braid',sweep:1.25}),
    'Twisted half-up hairstyle': loose(2.8,{band:'twist',wave:.12,sweep:1.3})
  },
  'Short haircuts': {
    'Pixie cut': {proxy:'short02'}, 'Bob cut': {proxy:'bob02'}, 'Long bob (Lob)': {proxy:'bob02',lob:true},
    'Asymmetrical cut': loose(.95,{asym:.85,tuck:1.02}), 'Shag cut': loose(1.35,{layers:.65,wave:.14,bangs:'choppy'}),
    'Undercut': loose(.42,{asym:.42,sweep:1.55}), 'Buzz cut': {buzz:true},
    'Bixie cut': loose(.68,{layers:.3,part:.38}), 'French bob': loose(.82,{bangs:'straight'})
  },
  'Medium and long haircuts': {
    'Layer cut': loose(3,{layers:1}), 'Butterfly cut': loose(3.4,{layers:1.3,wave:.18,bangs:'curtain'}),
    'Wolf cut': loose(2.7,{layers:1.4,taper:1,bangs:'choppy'}), 'Feather cut': loose(2.9,{layers:.9,wave:.17}),
    'U-cut': loose(3.2,{taper:.7}), 'V-cut': loose(3.4,{point:1.4}),
    'Step cut': loose(3.3,{step:true}), 'Blunt cut': loose(2.4,{blunt:true}),
    'Hime cut': loose(3.2,{hime:true,bangs:'straight'}), 'Jellyfish cut': loose(3.3,{shelf:1.1}),
    'Octopus cut': loose(3.4,{shelf:1.8,wave:.18,layers:.65}), 'Mullet cut': loose(2.7,{taper:2.3,bangs:'baby'})
  },
  'Bangs and fringes': {
    'Curtain bangs': fringe('curtain'), 'Straight bangs': fringe('straight'),
    'Side-swept bangs': fringe('side'), 'Wispy bangs': fringe('wispy'), 'Baby bangs': fringe('baby'),
    'Bottleneck bangs': fringe('bottleneck'), 'Korean see-through bangs': fringe('sheer'),
    'Choppy bangs': fringe('choppy'), 'Face-framing bangs': fringe('frame')
  },
  'Traditional Indian hairstyles': {
    'Gajra bun': bun('low',{flowers:true}), 'Paranda braid': braid({ribbon:true}),
    'Traditional jada': braid({jewels:true}), 'Puff hairstyle': loose(2.8,{puff:true,sweep:1.45}),
    'Floral curls': loose(3.1,{curl:.2,flowers:true}), 'Traditional single braid': braid({long:true}),
    'Traditional double braids': braid({tie:'pair',long:true}), 'Bridal bun': bun('mid',{flowers:true,jewels:true,flat:true}),
    'Maang tikka hairstyle': loose(3.2,{part:0,tikka:true})
  }
};
export const hairStyles = Object.assign(Object.create(null), ...Object.values(hairGroups), {'Shaved':{}});
