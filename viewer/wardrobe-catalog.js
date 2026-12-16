export const wardrobeGroups = {
  traditional: 'Traditional sarees',
  modern: 'Modern sarees',
  black: 'Black sarees',
  lehenga: 'Lehengas',
  kurti: 'Kurtis & sets',
  dress: 'One-piece dresses',
  original: 'Original outfits'
};

export const wardrobe = {
  banarasi: {
    name: 'Ruby Banarasi saree', group: 'traditional', cut: 'saree',
    fabric: '#a31f40', accent: '#edb96b', blouse: '#63152d', weave: 'brocade',
    hem: .035, flare: .045, fold: .018, drape: .58,
    tailoring: {neck:'sweetheart', back:'round', sleeve:.63, closure:'front', weave:'brocade'}
  },
  kanjivaram: {
    name: 'Emerald Kanjivaram saree', group: 'traditional', cut: 'saree',
    fabric: '#146b56', accent: '#eac779', blouse: '#8e2548', weave: 'checks',
    hem: .037, flare: .057, fold: .016, drape: .62,
    tailoring: {neck:'round', back:'u', sleeve:.94, closure:'front', dori:true, weave:'brocade'}
  },
  kasavu: {
    name: 'Ivory Kerala kasavu saree', group: 'traditional', cut: 'saree',
    fabric: '#f1e4ca', accent: '#b3863d', blouse: '#7e2d34', weave: 'plain',
    hem: .045, flare: .041, fold: .017, drape: .53,
    tailoring: {neck:'boat', back:'boat', sleeve:.84, closure:'back', weave:'plain'}
  },
  bandhani: {
    name: 'Magenta Bandhani saree', group: 'traditional', cut: 'saree',
    fabric: '#a92f69', accent: '#ffe1a6', blouse: '#652358', weave: 'bandhani',
    hem: .046, flare: .059, fold: .021, drape: .57,
    tailoring: {neck:'square', back:'u', sleeve:.38, closure:'front', dori:true, weave:'bandhani'}
  },
  organza: {
    name: 'Blush floral organza saree', group: 'modern', cut: 'saree',
    fabric: '#e1a5ad', accent: '#a04568', blouse: '#9e5369', weave: 'floral',
    hem: .044, flare: .062, fold: .016, drape: .41,
    tailoring: {neck:'square', back:'square', sleeve:.58, puff:.024, closure:'back', weave:'floral'}
  },
  satin: {
    name: 'Ink satin pre-draped saree', group: 'modern', cut: 'saree',
    fabric: '#26365c', accent: '#8fa4d1', blouse: '#243050', weave: 'plain',
    hem: .063, flare: .028, fold: .008, drape: .30, asymmetry: .04, roughness: .34,
    tailoring: {neck:'v', back:'v', sleeve:0, closure:'back', weave:'plain'}
  },
  ruffle: {
    name: 'Lilac ruffle saree', group: 'modern', cut: 'saree',
    fabric: '#a892cd', accent: '#ebd9fb', blouse: '#644885', weave: 'plain',
    hem: .063, flare: .095, fold: .025, drape: .39, ruffle: true,
    tailoring: {neck:'round', back:'u', sleeve:.40, puff:.021, closure:'front', dori:true, weave:'plain'}
  },
  bridal: {
    name: 'Maroon bridal lehenga', group: 'lehenga', cut: 'lehenga',
    fabric: '#7c2338', accent: '#f1b962', blouse: '#751d34', weave: 'brocade',
    hem: .037, flare: .23, fold: .031, drape: .45
  },
  mirrorwork: {
    name: 'Peacock mirror-work lehenga', group: 'lehenga', cut: 'lehenga',
    fabric: '#176d7e', accent: '#d3e9d8', blouse: '#144758', weave: 'mirrors',
    hem: .071, flare: .166, fold: .026, drape: .34
  },
  floralLehenga: {
    name: 'Peach floral lehenga', group: 'lehenga', cut: 'lehenga',
    fabric: '#e79d79', accent: '#a3415a', blouse: '#bd6170', weave: 'floral',
    hem: .055, flare: .194, fold: .02
  },
  straightKurti: {
    name: 'Indigo straight-cut kurti', group: 'kurti', cut: 'kurti',
    fabric: '#304d80', accent: '#f1ddc2', blouse: '#e7d9bd', weave: 'checks',
    hem: .34, flare: .015, fold: .003, sleeve: .69, sideSlits: true
  },
  anarkali: {
    name: 'Wine Anarkali set', group: 'kurti', cut: 'kurti',
    fabric: '#8b345f', accent: '#edb77e', blouse: '#5c2548', weave: 'brocade',
    hem: .17, flare: .14, fold: .019, sleeve: .88
  },
  chikankari: {
    name: 'Mint chikankari kurti set', group: 'kurti', cut: 'kurti',
    fabric: '#9abeaa', accent: '#fbf6e7', blouse: '#ece6d9', weave: 'floral',
    hem: .27, flare: .044, fold: .008, sleeve: .82, sideSlits: true
  },
  sharara: {
    name: 'Mustard kurti and sharara', group: 'kurti', cut: 'kurti',
    fabric: '#bb8229', accent: '#ffe0a4', blouse: '#a76b25', weave: 'mirrors',
    hem: .395, flare: .042, fold: .01, sleeve: .43, trouserFlare: .057
  },
  wrapMidi: {
    name: 'Terracotta wrap midi', group: 'dress', cut: 'wrap',
    fabric: '#b75946', accent: '#f5b38f', weave: 'plain',
    hem: .25, flare: .062, fold: .013, asymmetry: .052, sleeve: .41
  },
  floralMaxi: {
    name: 'Garden floral maxi', group: 'dress', cut: 'scoop',
    fabric: '#304d3f', accent: '#e7b0a5', weave: 'floral',
    hem: .068, flare: .125, fold: .017, straps: .13
  },
  slipMidi: {
    name: 'Champagne satin slip dress', group: 'dress', cut: 'scoop',
    fabric: '#c99a76', accent: '#f0ca9f', weave: 'plain',
    hem: .24, flare: .036, fold: .004, straps: .055, roughness: .35
  },
  swingMini: {
    name: 'Lilac fit-and-flare mini', group: 'dress', cut: 'scoop',
    fabric: '#8967ac', accent: '#dcc2e7', weave: 'plain',
    hem: .447, flare: .101, fold: .019, straps: .24
  },
  eveningOneShoulder: {
    name: 'Cobalt one-shoulder gown', group: 'dress', cut: 'oneShoulder',
    fabric: '#284ba0', accent: '#8babea', weave: 'plain',
    hem: .043, flare: .108, fold: .012, straps: .29, asymmetry: .046, roughness: .47
  },
  blackGold: {
    name:'Black gold-border silk saree', group:'black', cut:'saree',
    fabric:'#171922', accent:'#d9ad5d', blouse:'#31202a', weave:'brocade',
    hem:.042, flare:.052, fold:.019, drape:.51,
    tailoring:{neck:'boat', back:'square', sleeve:.92, closure:'back', weave:'brocade'}
  },
  blackSequin: {
    name:'Black sequin saree', group:'black', cut:'saree',
    fabric:'#191826', accent:'#b2a4bd', blouse:'#252034', weave:'mirrors',
    hem:.052, flare:.036, fold:.012, drape:.35, roughness:.45,
    tailoring:{neck:'sweetheart', back:'u', sleeve:0, closure:'front', dori:true, weave:'mirrors'}
  },
  blackFloral: {
    name:'Black floral organza saree', group:'black', cut:'saree',
    fabric:'#1e1d27', accent:'#d88d99', blouse:'#392337', weave:'floral',
    hem:.046, flare:.073, fold:.016, drape:.46,
    tailoring:{neck:'v', back:'v', sleeve:.52, puff:.026, closure:'back', weave:'floral'}
  }
};
