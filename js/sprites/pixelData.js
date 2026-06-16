// Pixel art as string grids. Each char maps to a palette color, '.' = transparent.
// All sprites are authored FACING UP — entities rotate them at draw time.

export const PIXELS = {
  player: {
    palette: {
      g: '#52586a', // gun
      s: '#e0a878', // skin
      u: '#3d6b4f', // uniform
      d: '#2a4a37', // uniform dark
      h: '#5a7d3c', // helmet
      H: '#79a050', // helmet highlight
      f: '#ffd166', // muzzle flash
      F: '#fff3b0', // muzzle flash core
      b: '#4a3526', // boots
    },
    idle: [
      [
        '.....gg.....',
        '.....gg.....',
        '....sggs....',
        '....ssss....',
        '..uussssuu..',
        '.uuuhhhhuuu.',
        '.uuhhHHhhuu.',
        '.uuhhHHhhuu.',
        '.uuhhhhhhuu.',
        '..uuhhhhuu..',
        '...uudduu...',
        '....dddd....',
      ],
      [
        '............',
        '.....gg.....',
        '....sggs....',
        '....ssss....',
        '..uussssuu..',
        '.uuuhhhhuuu.',
        '.uuhhHHhhuu.',
        '.uuhhHHhhuu.',
        '.uuhhhhhhuu.',
        '..uuhhhhuu..',
        '...uudduu...',
        '....dddd....',
      ],
    ],
    walk: [
      [
        '.....gg.....',
        '.....gg.....',
        '....sggs....',
        '....ssss....',
        '..uussssuu..',
        '.uuuhhhhuuu.',
        '.uuhhHHhhuu.',
        '.uuhhHHhhuu.',
        '.uuhhhhhhuu.',
        '..uuhhhhuu..',
        '.bbuudduu...',
        '....dddd....',
      ],
      [
        '.....gg.....',
        '.....gg.....',
        '....sggs....',
        '....ssss....',
        '..uussssuu..',
        '.uuuhhhhuuu.',
        '.uuhhHHhhuu.',
        '.uuhhHHhhuu.',
        '.uuhhhhhhuu.',
        '..uuhhhhuu..',
        '...uudduu...',
        '....dddd....',
      ],
      [
        '.....gg.....',
        '.....gg.....',
        '....sggs....',
        '....ssss....',
        '..uussssuu..',
        '.uuuhhhhuuu.',
        '.uuhhHHhhuu.',
        '.uuhhHHhhuu.',
        '.uuhhhhhhuu.',
        '..uuhhhhuu..',
        '...uudduubb.',
        '....dddd....',
      ],
      [
        '.....gg.....',
        '.....gg.....',
        '....sggs....',
        '....ssss....',
        '..uussssuu..',
        '.uuuhhhhuuu.',
        '.uuhhHHhhuu.',
        '.uuhhHHhhuu.',
        '.uuhhhhhhuu.',
        '..uuhhhhuu..',
        '...uudduu...',
        '....dddd....',
      ],
    ],
    shoot: [
      [
        '....FFFF....',
        '...fFFFFf...',
        '.....gg.....',
        '....sggs....',
        '....ssss....',
        '..uussssuu..',
        '.uuuhhhhuuu.',
        '.uuhhHHhhuu.',
        '.uuhhHHhhuu.',
        '.uuhhhhhhuu.',
        '..uuhhhhuu..',
        '....dddd....',
      ],
      [
        '.....ff.....',
        '.....gg.....',
        '.....gg.....',
        '....sggs....',
        '....ssss....',
        '..uussssuu..',
        '.uuuhhhhuuu.',
        '.uuhhHHhhuu.',
        '.uuhhHHhhuu.',
        '.uuhhhhhhuu.',
        '..uuhhhhuu..',
        '....dddd....',
      ],
    ],
  },

  grunt: {
    palette: {
      a: '#7fa45e', // reaching arms
      t: '#5a4632', // torn shirt
      h: '#8fb56c', // head
      H: '#a8c97f', // head highlight
    },
    walk: [
      [
        '.a........a.',
        '.a........a.',
        '.aa......aa.',
        '..a......a..',
        '..tttttttt..',
        '.tthhhhhhtt.',
        '.tthhHHhhtt.',
        '.tthhHHhhtt.',
        '.tthhhhhhtt.',
        '..tttttttt..',
        '...tttttt...',
        '............',
      ],
      [
        '............',
        '..a......a..',
        '..a......a..',
        '..aa....aa..',
        '..tttttttt..',
        '.tthhhhhhtt.',
        '.tthhHHhhtt.',
        '.tthhHHhhtt.',
        '.tthhhhhhtt.',
        '..tttttttt..',
        '...tttttt...',
        '............',
      ],
    ],
  },

  runner: {
    palette: {
      r: '#e8843c', // body
      h: '#f4a259', // head
      H: '#ffd29d', // head highlight
      l: '#8a4a1f', // legs
    },
    walk: [
      [
        '....rr....',
        '..rrrrrr..',
        '.rrhhhhrr.',
        '.rhhHHhhr.',
        '.rhhHHhhr.',
        '.rrhhhhrr.',
        'l.rrrrrr..',
        '...rrrr..l',
        '....rr....',
        '..........',
      ],
      [
        '....rr....',
        '..rrrrrr..',
        '.rrhhhhrr.',
        '.rhhHHhhr.',
        '.rhhHHhhr.',
        '.rrhhhhrr.',
        '..rrrrrr.l',
        'l..rrrr...',
        '....rr....',
        '..........',
      ],
    ],
  },

  brute: {
    palette: {
      m: '#a23b3b', // body
      a: '#b04848', // arms
      h: '#c25450', // head
      H: '#d97b6c', // head highlight
      k: '#3b2a2a', // claws
    },
    walk: [
      [
        '..k..........k..',
        '.aa..........aa.',
        '.aaa........aaa.',
        '..aa........aa..',
        '..mmmmmmmmmmmm..',
        '.mmmmhhhhhhmmmm.',
        '.mmmhhhhhhhhmmm.',
        '.mmhhhhHHhhhhmm.',
        '.mmhhhhHHhhhhmm.',
        '.mmmhhhhhhhhmmm.',
        '.mmmmhhhhhhmmmm.',
        '..mmmmmmmmmmmm..',
        '...mmmmmmmmmm...',
        '....mmmmmmmm....',
        '................',
        '................',
      ],
      [
        '.aa..........k..',
        '.aaa.........aa.',
        '..aa........aaa.',
        '..aa........aa..',
        '..mmmmmmmmmmmm..',
        '.mmmmhhhhhhmmmm.',
        '.mmmhhhhhhhhmmm.',
        '.mmhhhhHHhhhhmm.',
        '.mmhhhhHHhhhhmm.',
        '.mmmhhhhhhhhmmm.',
        '.mmmmhhhhhhmmmm.',
        '..mmmmmmmmmmmm..',
        '...mmmmmmmmmm...',
        '....mmmmmmmm....',
        '................',
        '................',
      ],
    ],
  },

  bullet: {
    palette: {
      Y: '#fff3b0',
      y: '#ffd166',
    },
    frames: [
      [
        '.YY.',
        'YYYY',
        'yyyy',
        '.yy.',
      ],
    ],
  },
};
