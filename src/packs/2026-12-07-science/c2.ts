// C2: How do we see cells? From the deck "How Do We See Cells?" (6 slides): the history of the microscope,
// and plant vs animal cells under the microscope. The parts of the microscope (how it is built) were removed at
// Jenia's request (5 Dec), and total magnification too: the decks attached to the test never show that calculation.
import { cell, choice, order, pair, tableRow, withConcepts } from '../../content/build';
import type { Topic } from '../../content/types';

const PA: [string, string] = ['Plant cell', 'Animal cell'];
const HL: [string, string] = ['Hooke', 'Leeuwenhoek'];
const MAGS = ['Up to 10×', 'About 50×', 'Up to 200×', 'About 400×'];
const notMag = (right: string) => MAGS.filter((m) => m !== right);

const PVA = 'Plant vs animal cells';
const SHAPES = ['Box-like, rigid (stiff)', 'Rounded, irregular, flexible'];
const OUTER = ['Thick cell wall', 'Flexible cell membrane only'];
const COLOUR = ['Green chloroplasts', 'Stained blue or pink'];

export const c2: Topic = {
  id: 'C2',
  title: 'How we see cells: microscopes',
  short: 'Microscopes',
  items: withConcepts([
    // Ancient magnifiers
    choice('c2-ancient', 'Before microscopes, how did people make small things look bigger?',
      'Curved glass, drops of water and clear pebbles worked as single lenses',
      ['Mirrors and candles', 'Telescopes', 'They could not'],
      'A piece of curved glass, a drop of water or a clear pebble worked as one simple lens. It made small things look bigger.'),
    pair('c2-single', 'A drop of water used to make a small object look bigger.', ['Single lens', 'Compound microscope'], 'Single lens',
      'A water drop is one simple lens. A compound microscope has several lenses in a tube.'),

    // Janssen, 1590
    choice('c2-janssen-who', 'Who made the first compound microscope (a microscope with several lenses), in 1590?', 'Zacharias and Hans Janssen',
      ['Robert Hooke', 'Antonie van Leeuwenhoek'],
      'In 1590 Zacharias and Hans Janssen put several lenses in a sliding tube. This was the first compound microscope.'),
    choice('c2-janssen-how', 'How did the Janssens make their microscope?',
      'They put several lenses inside a sliding tube',
      ['They used one drop of water', 'They used a mirror and an oil lamp', 'They polished one tiny lens'],
      'They stacked several lenses inside a sliding tube. Several lenses together make a compound microscope.'),
    choice('c2-janssen-mag', "How much did the Janssens' microscope magnify (make things bigger)?", 'Up to 10×', notMag('Up to 10×'),
      'The first compound microscope made things look up to 10 times bigger.'),

    // Hooke, 1665
    choice('c2-hooke-what', 'What did Robert Hooke look at in 1665?', 'A thin slice of cork',
      ['A drop of pond water', 'Blood cells', 'A whole leaf'],
      'Hooke looked at a very thin slice of cork (tree bark). He saw tiny, empty, box-like rooms.'),
    choice('c2-hooke-why', 'Why did Hooke call the little boxes "cells"?',
      'They reminded him of cellae, the small rooms where monks lived',
      ['They looked like phone cells', 'He named them after himself', 'The word means "tiny animals"'],
      'The little boxes looked like cellae. Cellae were the small rooms where monks lived and prayed.'),
    choice('c2-hooke-mag', "About how much did Hooke's magnifier magnify?", 'About 50×', notMag('About 50×'),
      'Hooke built a 50× magnifier. He lit it with an oil lamp and a round glass lens.'),
    choice('c2-hooke-lamp', 'How did Hooke light up the cork he looked at?', 'With an oil lamp and a globe lens',
      ['With the sun only', 'With an electric light bulb', 'He did not use any light'],
      'Hooke\'s 50× magnifier lit up the specimen with an oil lamp and a globe lens.'),
    pair('c2-hl-1', 'Saw tiny, empty, box-like rooms in cork.', HL, 'Hooke',
      'Hooke looked at cork in 1665. He saw the empty boxes and named them cells.'),
    pair('c2-hl-2', 'First to see living bacteria swimming in pond water.', HL, 'Leeuwenhoek',
      'Leeuwenhoek built lenses up to 200×. He saw tiny living things in water drops.'),

    // Leeuwenhoek, 1670
    choice('c2-leeu-first', 'Who was the first person to see living bacteria, yeast and blood cells?',
      'Antonie van Leeuwenhoek', ['Robert Hooke', 'Zacharias Janssen'],
      'Around 1670 Leeuwenhoek built very exact lenses up to 200×. He saw living bacteria, yeast and blood cells.'),
    choice('c2-leeu-name', 'What did Leeuwenhoek call the swimming single cells he saw in water drops?',
      '"Animalcules" (tiny animals)', ['"Cellae"', '"Cells"', '"Microscopes"'],
      'He was very surprised to see tiny swimming life. He called the living single cells "animalcules": tiny animals.'),
    choice('c2-leeu-mag', "How strong were Leeuwenhoek's lenses?", 'Up to 200×', notMag('Up to 200×'),
      'Leeuwenhoek built very exact lenses. They made things look up to 200 times bigger.'),
    order('c2-timeline', 'Put the history of seeing cells in order, oldest first.', [
      'Ancient magnifiers: curved glass and water drops',
      'The Janssens build the first compound microscope (1590)',
      'Robert Hooke names "cells" (1665)',
      'Leeuwenhoek sees living "animalcules" (1670)',
    ], 'First ancient lenses. Then Janssen 1590, Hooke 1665, Leeuwenhoek 1670.'),


    // Plant vs animal under the microscope
    pair('c2-pa-1', 'Box-like cells in a neat grid (rows).', PA, 'Plant cell', 'Plant cells have a rigid (stiff), box-like shape.'),
    pair('c2-pa-2', 'Rounded, irregular (not regular) or mixed shapes.', PA, 'Animal cell', 'Animal cells have a flexible shape: rounded, irregular or mixed.'),
    pair('c2-pa-3', 'Thick cell wall you can see under the microscope.', PA, 'Plant cell', 'The thick cell wall is the outer layer of a plant cell.'),
    pair('c2-pa-4', 'Usually stained (coloured) blue or pink to see the nucleus.', PA, 'Animal cell', 'Animal cells are usually stained blue or pink. Then the nucleus is easy to see.'),
    pair('c2-pa-5', 'Has green chloroplast organelles (cell parts).', PA, 'Plant cell', 'Only plant cells have green chloroplasts.'),
    pair('c2-pa-6', 'Flexible cell membrane and no cell wall.', PA, 'Animal cell', 'An animal cell has only a flexible membrane on the outside. It has no cell wall.'),
    tableRow('c2-tbl-plant', PVA, 'Plant cells', ['Shape', 'Outer layer', 'Colour or staining'],
      [cell(SHAPES[0], SHAPES), cell(OUTER[0], OUTER), cell(COLOUR[0], COLOUR)]),
    tableRow('c2-tbl-animal', PVA, 'Animal cells', ['Shape', 'Outer layer', 'Colour or staining'],
      [cell(SHAPES[1], SHAPES), cell(OUTER[1], OUTER), cell(COLOUR[1], COLOUR)]),
    // Added 5 Dec after a slide-by-slide check.
    { ...choice('c2-hooke-english', 'Where was Robert Hooke from?', 'England: he was an English scientist', ['The Netherlands', 'Greece', 'Georgia'], 'The slide says: English scientist Robert Hooke.'), whyNot: {'The Netherlands': 'The slide calls Hooke an English scientist.', 'Greece': 'The slide calls Hooke an English scientist.', 'Georgia': 'The slide calls Hooke an English scientist.'} },
    { ...choice('c2-hooke-bark', 'Hooke looked at a thin wafer (slice) of cork. Cork is…', 'Tree bark', ['A leaf', 'An animal bone', 'A stone'], 'Hooke examined a thin wafer of tree bark: cork.'), whyNot: {'A leaf': 'Cork is tree bark.', 'An animal bone': 'Cork comes from a tree: it is bark.', 'A stone': 'Cork comes from a tree: it is bark.'} },
    { ...choice('c2-leeu-precision', 'Leeuwenhoek built ___ lenses, up to 200×. Which word?', 'high-precision', ['very weak', 'coloured', 'plastic'], 'Leeuwenhoek built high-precision lenses up to 200×.'), whyNot: {'very weak': 'His lenses were strong: up to 200×.', 'coloured': 'The slide says high-precision lenses.', 'plastic': 'The slide says high-precision lenses.'} },
  ], [
    ['c2-ancient', /^c2-(ancient|single)$/],
    ['c2-janssen', /^c2-janssen-/],
    ['c2-hooke', /^c2-(hooke-|hl-)/],
    ['c2-leeuwenhoek', /^c2-(leeu-|timeline)/],
    ['c2-plant-animal', /^c2-(pa-|tbl-(plant|animal))/],
  ]),
};
