'use strict';

const DECEMBER_WEEK = {
  id: '2026-11-30',
  dates: 'November 30–December 4',
  subjects: {
    ELA: {title: 'Spiral review', detail: 'Due Friday at 8:00 a.m. Central', topics: []},
    MATH: {title: 'Expressions and Computation 15', detail: 'Expressions test Friday', topics: ['week15-expressions']},
    SCI: {title: 'Week 15 · Biomes and adaptations', detail: 'Land, marine and freshwater ecosystems', topics: ['week15-biomes']},
    SS: {title: 'Ancient Egypt and Ancient India', detail: 'Egypt project due Wednesday · Read the Ancient India lesson', topics: ['week15-egypt-project', 'week15-india']},
    THEATER: {title: 'Theatre', detail: 'Music for Mimes rehearsal practice', topics: []}
  },
  datesToKnow: [
    ['Monday, November 30', 'Math · Computation 15, distributive multiplication on IXL, expressions review, matching handout and practice-test reflection on the weekly plan', '#study/MATH'],
    ['Tuesday, December 1', 'Math · Finish the LCM/GCF practice if needed and work on IXL factoring variable expressions', '#class/MATH/factor'],
    ['Wednesday, December 2', 'Social Studies · Ancient Egypt major project due', '#study/SS/week15-egypt-project'],
    ['Wednesday, December 2', 'Math · Matching Equivalent Expressions due. IXL Expressions with Variables checkpoint assigned.', '#check/week15-class-review'],
    ['Thursday, December 3', 'Math · Study for the Expressions test', '#check/week15-class-review'],
    ['Friday, December 4 · 8:00 a.m. Central', 'ELA · Spiral Review due and submissions close'],
    ['Friday, December 4', 'Math · Expressions test, review for bonus credit, Computation 15, practice-test reflection and three assigned IXL skills due', '#study/MATH'],
  ]
};

const DECEMBER_INFO = {
  ELA: ['Your Schoology spiral is due Friday at 8:00 a.m. Central.', 'Practice explanatory writing from an earlier week', '#study/ELA/essay'],
  THEATER: ['Keep rehearsing setting, gesture and timing with the Music for Mimes lesson.', 'Open the earlier Music for Mimes lesson', '#study/THEATER/mime']
};

Object.assign(WEEK_TOPICS, {
  'week15-expressions': {
    title: 'Expressions test review and computation',
    sourceScope: 'Focused practice on the assigned expressions review, Computation 15 and expression vocabulary. All practice questions use fresh examples.',
    readings: [
      ['Expressions test review · pages 1–6', null, 'Work through powers and order of operations, read the sale and grouping problems, then label expressions and compare equivalent forms. On page 4, point to each vocabulary label before giving the word.'],
      ['Matching Equivalent Expressions · pages 29–30', null, 'Simplify both columns, mark every matching form, then justify an unmatched expression with two new equivalent forms. Use repeated purchases to write a model and make a new situation for a different expression.'],
      ['Computation 15 · four rows', null, 'The rows cover decimal division, percentages, absolute value in expressions, and decimal operations. Show enough steps to see how you placed the decimal or found the distance from zero.']
    ],
    sections: [
      ['powers', 'Powers and the order of operations', 'The base is the repeated factor and the exponent counts how many times it appears. Evaluate grouping and powers first. Multiply and divide left to right, then add and subtract left to right. Absolute value is distance from zero.', 'In 5² + 2(9 − 6), find 25 + 2 × 3 = 31. In 12 − |4 − 9|, the absolute value is 5, so the result is 7.'],
      ['language', 'Translate, label and match expressions', 'A variable stands for a number. A term is a piece added or subtracted. A coefficient multiplies a variable, and a constant has no variable. Like terms have the same variables and exponents. A factor is multiplied, and a multiple is a product. Read “less than” carefully because it reverses the spoken order.', 'In 6x² + 3x + 4, there are three terms. The coefficient of x² is 6 and the constant is 4. “Five less than three times n” is 3n − 5.'],
      ['evaluate', 'Substitute, model and calculate', 'Replace each variable with its given number and then follow the order of operations. Build cost expressions using quantity times price. Use subtraction for a fee, change or the difference between two prices. The area of a triangle is one-half its base times height.', 'For a stand selling 8 notebooks at $2.25 each and 3 pens at $1.40 each, revenue is 8(2.25) + 3(1.40) = $22.20. With a $6 fee, the net is $16.20.'],
      ['factors', 'Find a GCF or an LCM', 'Use the greatest common factor when splitting supplies into the most identical groups with none left. Use the least common multiple when two repeating schedules must meet again. Factoring an expression reverses distribution.', 'With 18 pens and 24 pencils, the GCF is 6, so six groups get 3 pens and 4 pencils each. Repeating every 9 and 12 minutes gives an LCM of 36. Factor 18x + 24 as 6(3x + 4).'],
      ['properties', 'Use properties and verify equivalence', 'Commutative changes order in addition or multiplication. Associative changes grouping. The identities are adding 0 and multiplying by 1. Distribution multiplies every term in parentheses. Combine only like terms. Equivalent expressions agree for every allowed input.', '4(2x + 3) − 5x = 8x + 12 − 5x = 3x + 12. Two expressions can have the same value at one input and differ at another, so one match cannot prove equivalence.'],
      ['computation', 'Compute with decimals and percents', 'For decimal division, multiply both numbers by the same power of ten to make the divisor whole. Align decimal points when adding or subtracting. A percent means per hundred, so divide by 100 before multiplying.', '7.2 ÷ 0.4 = 72 ÷ 4 = 18. For 3.5% of 80, multiply 0.035 × 80 = 2.8. For 6.05 − 1.8, align the ones and tenths to get 4.25.']
    ],
    practice: ['Open forms and delayed recall', '#check/week15-expressions']
  },
  'week15-biomes': {
    title: 'Biomes and adaptations',
    sourceScope: 'Focused practice on the land, marine and freshwater topics in Chapter 4 and the assigned biome vocabulary.',
    readings: [
      ['Chapter 4 · The Earth’s Ecosystems', null, 'Read the Land Biomes, Marine Ecosystems and Freshwater Ecosystems sections. Inspect each map legend and compare the rainfall and temperature examples. Follow water from a stream through an estuary to the ocean.']
    ],
    sections: [
      ['climate', 'Read a biome description or climograph', 'A biome is a large region with characteristic climate and living communities. Climate is the long-term pattern. A climograph shows temperature and precipitation for a place, usually month by month. Water, temperature, light and soil are abiotic. Plants, animals and microbes are biotic.', 'A location with rainfall concentrated in one season, warm temperatures and scattered trees fits a savanna better than a rainforest with steady heavy rain.'],
      ['land', 'Compare forests, grasslands, deserts and tundra', 'Temperate deciduous forest trees drop their leaves seasonally. Coniferous forests or taiga have many cone-bearing trees. Tropical rainforests are warm, wet and highly diverse. Temperate grasslands have few trees, while savannas often have scattered trees and pronounced wet and dry seasons. Deserts have very low precipitation. Polar tundra occurs at high latitudes and commonly has permafrost. Alpine tundra lies above the mountain tree line.', 'A rocky site above the tree line can be alpine tundra even when far from either pole. A low-rainfall basin can be a desert even if it is cold.'],
      ['water', 'Compare freshwater, marine and mixed water', 'Salinity, sunlight, depth, water movement and temperature help shape aquatic ecosystems. An estuary mixes fresh and salt water. Plankton drift with water, including photosynthetic phytoplankton. Wetlands have saturated ground or shallow water. Marshes often have grasses and few trees, while swamps are usually woody.', 'A river current favors organisms that can cling to rocks or shelter behind them. In sunlit water, phytoplankton can be producers. Near a river mouth, changes in salinity favor organisms that tolerate a range.'],
      ['populations', 'Connect habitat and population change', 'Disperse means spread out. Immigrate means enter a population or area, and emigrate means leave. A keystone species has an ecosystem effect large relative to its abundance. Start by tracing the connections among organisms and their habitat.', 'If beavers leave a stream and their dams break down, some pond habitat disappears. Organisms that depended on that pond can decline even if beavers never ate them.']
    ],
    practice: ['Open biome practice and delayed recall', '#check/week15-biomes']
  },
  'week15-egypt-project': {
    title: 'Ancient Egypt museum project',
    readings: [
      ['Student project slides · 1–3', null, 'Review the common directions and score sheet. Bring the rubric and desk-sized visual on December 2. Prepare specific facts for the plaque, which is normally written in class.'],
      ['Student project slides · 4–12', null, 'Find the slide for the one option you chose. Use its requirements as your checklist.']
    ],
    sections: [
      ['rubric', 'Check the museum rubric', 'The visual product is worth 50 points and the in-class description is worth 50 points. A strong visual shows knowledge through specific, accurate details. A strong plaque answers every part of the chosen prompt in a focused, developed paragraph. The score sheet gives five to seven sentences as the full-length example.', 'Before class, say your main idea aloud. Then explain three specific details from your research and point to the corresponding parts of your object, model or illustration.'],
      ['map-art', 'Map, art gallery or brochure', ['Geography · Build a map or 3D model that shows at least four cities, three major waterways, and the main landforms. Include a title, legend, accurate scale and compass rose. Explain the Nile’s importance.', 'Inventions · Make five labeled, original, colorful artworks, each on its own paper. Explain how each invention or technology changed life.', 'Trading · Use the brochure to highlight life, trade, developments and present historical importance for Memphis, Thebes and Nubia. Nubia is a region.'], 'For the geography option, explain how the Nile provided water, a travel route and fertile soil, then connect each detail to your model.'],
      ['museum', 'Model, diorama or newspaper', ['Sphinx · Make a sturdy 3D model or diorama of the Great Sphinx at Giza. Research when it was built, who built it, how it was made and why it mattered.', 'Pyramids · Make a sturdy model or diorama. Explain how and why pyramids were built, their historical importance and what they are like today.', 'Jobs · Make a decorated newspaper with at least five detailed help-wanted notices. Identify responsibilities, social classes and contributions.', 'Burial objects · Make a 3D sarcophagus, piece of jewelry or funerary mask in an appropriate historical style. Explain how the object fits the burial ritual and religious beliefs.'], 'For a jobs entry, name the occupation, give a plausible duty and explain how the work helped the community.'],
      ['display', 'Mummy display or hieroglyphics book', ['Mummy · Make a model or mummified object and a display poster. Explain the purpose, religious meaning, who was mummified and what happened afterward. Include a step-by-step embalming description. The option slide calls for two paragraphs, so follow that option’s directions.', 'Hieroglyphics · Make a 5–10 page children’s book about ancient Egypt. Show the classroom alphabet key at the start and place an English translation below the symbols throughout. Explain why hieroglyphs mattered and how they were used.'], 'Read your labels aloud while looking at the finished product. Correct anything a visitor could misunderstand.']
    ],
    practice: ['Review the earlier Ancient Egypt practice', '#unit/SS']
  },
  'week15-india': {
    title: 'Ancient India · Indus questions and the caste system',
    readings: [
      ['Indus Valley People Webquest · pages 1–2', null, 'Trace the river from its mountain source to the Arabian Sea. Record evidence about both Harappa and Mohenjo-Daro and sort details by city planning, daily life, trade and possible reasons for decline. Use the linked readings in the class webquest for the specific historical evidence.'],
      ['Caste System PowerPoint · slides 1–14', null, 'Compare the four named groups and their roles, then read the slide about people placed outside those groups. Keep the ideas of duty, actions and rebirth separate.']
    ],
    sections: [
      ['cities', 'How can a city reveal how people lived?', 'The webquest asks you to use the Indus River and the sites of Harappa and Mohenjo-Daro as evidence. Ask what a city feature tells you about planning, work, sanitation or trade. When reading about the decline, keep theories separate from the observations meant to support them.', 'An organized street layout suggests coordinated planning. That same detail cannot tell you on its own why trade declined. Record the observation and the inference separately.'],
      ['roles', 'Read a historical social hierarchy', 'The class slides describe the four traditional divisions as Brahmins, Kshatriyas, Vaishyas and Shudras. The examples connect them with priests and teachers, rulers and warriors, farmers and merchants, and labor and service. Dalit communities faced exclusion and were placed outside those four divisions. Historical rules about work, marriage and social contact were restrictive.', 'Match a warrior or ruler in the slide model with Kshatriyas. If a question asks about people excluded from the four divisions, look for the separate Dalit slide. The hierarchy describes discrimination and social rules, not anyone’s worth.'],
      ['beliefs', 'Distinguish dharma, karma and reincarnation', 'Dharma can refer to duty or right conduct. Karma connects actions and their consequences. Reincarnation refers to rebirth. The slides present historical beliefs and use a creation story and the Laws of Manu to describe how some people explained or supported the hierarchy.', 'A phrase about a duty points to dharma. A phrase about consequences of actions points to karma. A phrase about being born again points to reincarnation.']
    ],
    practice: ['Review the earlier Ancient India practice', '#check/india']
  }
});

function decemberSkill(id, label, section, variants) {
  return {id, label, section, variants: variants.map(([prompt, answer, wrong, why]) => [prompt, [answer, ...wrong].join('|'), why])};
}

const decemberMath = [
  decemberSkill('orders', 'Evaluate powers, grouping and absolute value', 'powers', [
    ['Evaluate 4² + 3(7 − 5).','22',['38','70','32'],'Find 16 and 2 first, then add 16 and 6.'],
    ['Evaluate 6² − 3 × 5.','21',['165','33','15'],'Evaluate the power and multiply before subtracting.'],
    ['Evaluate 20 − |6 − 14| + 2.','14',['30','10','12'],'Inside the bars is −8, with distance 8 from zero. Work left to right outside the bars.'],
    ['Evaluate 2³ + 5(6 − 4).','18',['16','26','64'],'Two cubed is 8 and the grouped product is 10.']
  ]),
  decemberSkill('labels', 'Match parts of expressions', 'language', [
    ['Match the coefficient of t² and the constant in 9t² + 2t + 7.','9 and 7',['2 and 7','9 and 2','2 and 9'],'Nine multiplies t². Seven has no variable.'],
    ['Which pair consists of like terms?','4x² and 9x²',['4x² and 4x','9x and 9y','4 and 4x'],'The variable and exponent must both match.'],
    ['How many terms are in 6a² − 4b + 15?','3',['2','4','6'],'The terms are 6a², −4b and 15.'],
    ['Which role does 5 play in 5m + 12?','Coefficient',['Constant','Variable','Exponent'],'Five is the number multiplied by m.']
  ]),
  decemberSkill('translate', 'Translate words to symbols', 'language', [
    ['Which expression means seven less than four times k?','4k − 7',['7 − 4k','4(k − 7)','7k − 4'],'Subtract seven from the product 4k.'],
    ['Fill the blank. Nine more than half of z is ___.','z ÷ 2 + 9',['(z + 9) ÷ 2','2z + 9','9 − z ÷ 2'],'Take half of z first, then add nine.'],
    ['Which expression means three times the sum of r and 8?','3(r + 8)',['3r + 8','r + 24','3r − 8'],'The product applies to the entire sum.'],
    ['Which expression means two fewer than five times w?','5w − 2',['2 − 5w','5(w − 2)','2w − 5'],'Start with the product and subtract two.']
  ]),
  decemberSkill('substitute', 'Evaluate and model a situation', 'evaluate', [
    ['A triangle has base 7.5 cm and height 4 cm. What is its area?','15 cm²',['30 cm²','11.5 cm²','7.5 cm²'],'Use half the product of the base and height.'],
    ['A sale earns 9 × $1.50 plus 8 × $2.25. The fee is $7. What remains?','$24.50',['$31.50','$38.50','$22.50'],'Subtract the fee from the combined sales.'],
    ['Evaluate 5p + 2q for p = 4 and q = 9.','38',['28','46','63'],'The two products are 20 and 18.'],
    ['A triangle has base 5.5 m and height 6 m. What is its area?','16.5 m²',['33 m²','11.5 m²','8.25 m²'],'Multiply 5.5 × 6 and divide by 2.']
  ]),
  decemberSkill('schedule', 'Use LCM for repeating events', 'factors', [
    ['Two lights blink together now, then every 8 and 14 seconds. When will they next blink together?','56 seconds',['22 seconds','28 seconds','112 seconds'],'Fifty-six is the first positive multiple of both numbers.'],
    ['Two clubs meet today, then every 6 and 15 days. In how many days will both meet next?','30',['15','21','90'],'Thirty is divisible by both 6 and 15 and is the least such positive number.'],
    ['Trains leave at 2:15 and repeat every 10 and 16 minutes. When do both next leave together?','3:35',['2:55','3:15','4:55'],'The LCM is 80 minutes, which is one hour and twenty minutes.'],
    ['Alarms ring together, then repeat every 9 and 15 minutes. How long until both ring together?','45 minutes',['24 minutes','30 minutes','135 minutes'],'Five groups of nine and three groups of fifteen both equal 45.']
  ]),
  decemberSkill('factor', 'Use GCF for grouping and factoring', 'factors', [
    ['Factor 24y + 36 using the greatest common factor.','12(2y + 3)',['6(4y + 6)','12(2y + 36)','24(y + 3)'],'Twelve is the greatest common factor of 24 and 36.'],
    ['What is the greatest number of identical kits from 42 ribbons, 30 tags and 18 clips with none left?','6',['3','12','18'],'Six is the greatest whole number that divides all three counts.'],
    ['Factor 35a + 49 using the greatest common factor.','7(5a + 7)',['7(5a + 49)','5(7a + 7)','14(2a + 7)'],'Divide each term by 7 to get the terms inside parentheses.'],
    ['Which factorization uses the greatest common factor of 27m + 45?','9(3m + 5)',['3(9m + 15)','9(3m + 45)','3(9m + 5)'],'Nine divides both coefficients, and no larger number does.']
  ]),
  decemberSkill('equivalence', 'Simplify and check equivalence', 'properties', [
    ['Simplify 5(x + 2) + 2x − 4.','7x + 6',['7x + 2','5x + 8','7x + 14'],'Expand to 5x + 10, then combine like terms.'],
    ['Which explains why 3m + 5 and 4m + 3 are not equivalent even though both equal 11 at m = 2?','At m = 0 their values differ.',['The same value once proves equivalence.','They contain different variables.','Expressions with any constants cannot be equivalent.'],'One counterexample is enough, and at zero the values are 5 and 3.'],
    ['Simplify 3x² + 4x + 6 + 2x² − x + 1.','5x² + 3x + 7',['8x² + 7','5x² + 5x + 7','5x² + 3x + 5'],'Combine x² terms, x terms and constants separately.'],
    ['Which expression is equivalent to 7(2 + q) − 3q?','14 + 4q',['14 + q','14 + 7q','11 + 4q'],'Distribute to get 14 + 7q, then subtract 3q.']
  ]),
  decemberSkill('properties', 'Match an equation to its property', 'properties', [
    ['Which property is shown by (8 + 5) + 2 = 8 + (5 + 2)?','Associative property',['Commutative property','Distributive property','Additive identity'],'Grouping changes and order stays the same.'],
    ['Which equation shows the multiplicative identity?','19 × 1 = 19',['19 + 0 = 19','19 × 0 = 0','19 + 1 = 20'],'Multiplying by one keeps the value.'],
    ['Which property is shown by 12 + 8 = 8 + 12?','Commutative property',['Associative property','Distributive property','Multiplicative identity'],'Only the order changes.'],
    ['Which equation shows the distributive property?','6(4 + y) = 24 + 6y',['6 + y = y + 6','(4 + y) + 6 = 4 + (y + 6)','y × 1 = y'],'The outside factor multiplies both terms inside parentheses.']
  ]),
  decemberSkill('decimal', 'Compute with decimals', 'computation', [
    ['Find 6.24 ÷ 0.3.','20.8',['2.08','208','18.72'],'Make the divisor 3 by moving both decimal points one place.'],
    ['Find 51.7 − 3.86.','47.84',['48.84','47.94','51.314'],'Align the decimal points and subtract 3.86 from 51.70.'],
    ['Find 8.04 × 12.','96.48',['9.648','92.48','88.44'],'Multiply by 10 and by 2, then add.'],
    ['Find 5.46 ÷ 0.7.','7.8',['0.78','78','3.822'],'Rewrite as 54.6 ÷ 7.']
  ]),
  decemberSkill('matches', 'Match equivalent forms and model repeated purchases', 'properties', [
    ['Which pair both match 4(z + 5)?','20 + 4z and z + z + z + z + 20',['4z + 5 and 20 + z','20z + 4 and 4z + 5','5(4z) and 20 + z'],'Distribute four to both terms and compare after combining each set of like terms.'],
    ['You visit a shop three times. Each trip you buy two items at x dollars each and spend $4 on a drink. Which model matches?','3(2x + 4)',['2(3x + 4)','3x + 2 + 4','6x + 4'],'The entire per-trip cost is multiplied by three.'],
    ['Which expression has no match among 2(5p + 3), 4p + 4p and 12p + 1?','6p + 6',['10p + 6','8p','1 + 12p'],'Compare the coefficient and constant after simplifying each expression.'],
    ['Which pair can both represent two visits with three items at n dollars each and a $5 fixed charge per visit?','2(3n + 5) and 6n + 10',['6n + 5 and 2(3n + 5)','2(3n) + 5 and 5(2n + 3)','2(n + 5) and 3n + 10'],'Both item cost and fixed charge repeat twice.']
  ]),
  decemberSkill('percent', 'Find a percent of a number', 'computation', [
    ['What is 2.5% of 80?','2',['20','0.2','32'],'Multiply 80 by 0.025.'],
    ['What is 36% of 25?','9',['0.9','6','15'],'Multiply by 0.36, or take 25% of 36.'],
    ['What is 1.6% of 500?','8',['0.8','80','31.25'],'Multiply 500 by 0.016.'],
    ['What is 4.2% of 50?','2.1',['21','0.21','4.2'],'Multiply 50 by 0.042.']
  ])
];

const decemberScienceTerms = [
  ['Abiotic factor', 'a nonliving part of an ecosystem, such as light or water', 'climate'],
  ['Alpine tundra', 'a cold, treeless habitat high above a mountain’s tree line', 'land'],
  ['Aquatic biome', 'a broad ecosystem region found in water', 'water'],
  ['Biodiversity', 'the variety of living organisms in a place', 'climate'],
  ['Biome', 'a broad region with characteristic climate and living communities', 'climate'],
  ['Climate', 'long-term patterns of weather for a place', 'climate'],
  ['Climograph', 'a chart of temperature and precipitation over the year', 'climate'],
  ['Coniferous forest', 'a forest dominated by cone-bearing trees, as in the taiga', 'land'],
  ['Desert', 'a region with very little precipitation', 'land'],
  ['Disperse', 'to spread out from a starting area', 'populations'],
  ['Emigrate', 'to move out of a population or area', 'populations'],
  ['Estuary', 'a place where fresh river water mixes with seawater', 'water'],
  ['Grassland', 'a land region dominated by grasses', 'land'],
  ['Immigrate', 'to move into a population or area', 'populations'],
  ['Keystone species', 'a species with effects large relative to its abundance', 'populations'],
  ['Marsh', 'a wetland often dominated by grasses or similar plants', 'water'],
  ['Plankton', 'organisms that drift with currents in water', 'water'],
  ['Polar tundra', 'a cold treeless habitat at high latitudes, often with permafrost', 'land'],
  ['Rainforest', 'a forest with high rainfall, typically very diverse in the tropics', 'land'],
  ['Savanna', 'a grassland with scattered trees and distinct wet and dry seasons', 'land'],
  ['Swamp', 'a wetland usually dominated by trees or shrubs', 'water'],
  ['Temperate deciduous forest', 'a forest in a temperate climate with trees that drop leaves seasonally', 'land'],
  ['Terrestrial biome', 'a broad land region divided by climate and its living communities', 'land']
];

const decemberMathTerms = [
  ['Associative property','a change in grouping for addition or multiplication','properties'],
  ['Base','the number used as the repeated factor in a power','powers'],
  ['Coefficient','a number multiplying a variable in a term','language'],
  ['Commutative property','a change in the order of addition or multiplication','properties'],
  ['Constant','a term with no variable','language'],
  ['Distributive property','multiplying a number by each term of a sum or difference','properties'],
  ['Exponent','the number that tells how often the base is used as a factor','powers'],
  ['Expression','a mathematical phrase without an equals sign','language'],
  ['Factor','a number multiplied in a product','factors'],
  ['Identity property','adding zero or multiplying by one without changing the value','properties'],
  ['Like terms','terms with the same variables raised to the same powers','language'],
  ['Multiple','the result of multiplying a given whole number by a whole number','factors'],
  ['Term','one part of a sum in an expression','language'],
  ['Variable','a symbol that stands for a number','language']
];

function decemberVocabulary(topicId, entries) {
  const topic = WEEK_TOPICS[topicId];
  topic.cards = entries.map(([term, definition]) => [term, definition]);
  return entries.map(([term, definition, section], i) => {
    const alternatives = [1, 2, 3].map(offset => entries[(i + offset) % entries.length]);
    const otherTerms = alternatives.map(([name]) => name);
    const otherDefinitions = alternatives.map(([, value]) => value);
    const firstLetter = term[0].toUpperCase();
    const letters = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].filter(letter => letter !== firstLetter).slice(i, i + 3);
    const why = term + ' means ' + definition + '.';
    const formats = [
      ['Match the clue with a term: ' + definition + '.', term, otherTerms, why],
      ['Choose the definition that fits “' + term + '.”', definition, otherDefinitions, why],
      ['Fill the blank. In this unit, ___ is the word for ' + definition + '.', term, otherTerms, why],
      ['Pick the first letter of the term for ' + definition + '.', firstLetter, letters, why]
    ];
    const formIndexes = [0, 1, 2, 3].map(offset => (i + offset) % formats.length);
    return decemberSkill('vocab-' + i, 'Recall ' + term, section, formIndexes.map(index => formats[index]));
  });
}

const decemberScience = [
  decemberSkill('climate-model', 'Interpret climate evidence', 'climate', [
    ['A climograph shows warm months year-round and a strong wet season followed by dry months. Which clue would help confirm savanna?','Grasses with scattered trees',['Permanent sea ice','A river with no salt at its source','A canopy of spruce needles'],'Savanna is a warm grassland with scattered trees and seasonal rains.'],
    ['A graph shows only temperature. What should you add to distinguish between a desert and a tropical rainforest?','Precipitation by month',['Number of city streets','Ocean tides','Hours in a school day'],'Temperature alone cannot distinguish these climates.'],
    ['A field report lists soil, moss, sunlight and ants. Which pairing is entirely abiotic?','Soil and sunlight',['Soil and ants','Moss and ants','Moss and sunlight'],'Soil and sunlight are nonliving factors in the given list.'],
    ['A place is cold in winter, warm in summer and wet throughout the year. What does this describe?','Climate',['A population','A food chain','Salinity'],'The description summarizes persistent seasonal weather patterns.']
  ]),
  decemberSkill('aquatic-model', 'Reason about different water habitats', 'water', [
    ['What helps insects stay in a fast-moving stream?','Clinging to rocks',['Needing still water only','Moving away from light by growing taller','A shell made for a dry dune'],'Clinging or sheltering reduces the effect of the current.'],
    ['Which change often limits photosynthesis as water gets deeper?','Less sunlight reaches producers.',['More sunlight reaches producers.','Water stops containing matter.','All currents stop.'],'Sunlight decreases with depth, so photosynthetic organisms are usually found in brighter water.'],
    ['A bay receives a river and seawater at high tide. Which factor is most directly affected by both water sources?','Salinity',['The valley’s latitude','The length of the year','The moon’s mass'],'Mixing freshwater with seawater changes salt concentration.'],
    ['Which comparison is accurate?','Seawater is generally saltier than river water.',['All rivers have ocean-level salinity.','Aquatic plants never use water.','All wetlands are saltwater.'],'Marine and freshwater habitats differ in dissolved salt.']
  ]),
  decemberSkill('food-web', 'Trace a change through a food web', 'populations', [
    ['In a meadow, grass feeds crickets and crickets feed birds. If drought cuts the grass supply, what can happen next?','Crickets may decline and birds may have less prey.',['Birds gain food because grass is scarce.','Crickets no longer need any food.','The arrows begin pointing from bird to grass.'],'The resource change can travel from producers to consumers.'],
    ['Small fish and snails both eat algae. Which two arrows show those energy transfers?','Algae → small fish and algae → snails',['Small fish → algae and snails → algae','Snails → small fish and algae → snails','Algae → snails and small fish → algae'],'Each arrow points from the food to the organism receiving energy.'],
    ['The prey line peaks in May and the predator line peaks in July. What does the graph show?','The predator peak followed the prey peak.',['The peaks were simultaneous.','The predator peak came first.','The data prove the predator has only one prey.'],'Compare the dates of the two peaks along the time axis.'],
    ['A pond chart shows algae increasing before the animal that eats them. Which claim is supported by the chart?','Algae began increasing earlier.',['The animals must have caused the algae increase.','Algae are always the only food available.','Both increased at exactly the same time.'],'The timing can be read directly, while causation requires additional evidence.']
  ])
];

function registerDecemberPractice(topicId, skills) {
  const vocabulary = WEEK_TOPICS[topicId].cards;
  const transfer = vocabulary.map(([term, definition], index) => {
    const options = [term, ...[1, 2, 3].map(offset => vocabulary[(index + offset) % vocabulary.length][0])];
    const skill = 'vocab-' + index;
    return [skill, 'Read the clue, then pick the term it describes: ' + definition + '.', options.join('|'), term + ' means ' + definition + '.'];
  });
  QUIZ_TOPICS.push(topicId);
  WEEK_SKILLS[topicId] = skills;
  WEEK_GUIDED[topicId] = [skills[0].id, ...skills[0].variants[3]];
  WEEK_RECALL[topicId] = [1, 3, 5, 7, 9].map(index => transfer[index]);
}

registerDecemberPractice('week15-expressions', [...decemberMath, ...decemberVocabulary('week15-expressions', decemberMathTerms)]);
registerDecemberPractice('week15-biomes', [...decemberScience, ...decemberVocabulary('week15-biomes', decemberScienceTerms)]);
WEEK_WRITING['week15-expressions'] = {prompt: 'Show two ways to verify that 6(2x + 3) + x and 13x + 18 are equivalent. First simplify. Then choose a value of x for both expressions and explain what that check can show.', review: 'Look for complete distribution, combining like terms, and a reminder that one matching substitution does not prove equivalence.'};

function decemberHint(skill) {
  const hints = {
    powers:'Start inside the grouping symbols, then compare the power and the operations.',
    language:'Separate the terms, then look at which numbers multiply variables.',
    evaluate:'Replace the variables before doing arithmetic. Check what the context asks you to find.',
    factors:'Decide whether the situation calls for common groups or repeating events.',
    properties:'Look for a change in order, grouping or multiplication across parentheses.',
    computation:'Check the place values and whether you need to rewrite the percent or divisor.',
    climate:'Use the pattern over time and identify which features are nonliving.',
    land:'Compare precipitation, temperature and the plants described.',
    water:'Think about salt, light, water movement and the kinds of plants in the habitat.',
    populations:'Trace the direction of movement or energy before comparing the choices.',
    'ocean-zones':'Use the position in the ocean and the main feature described in the question.',
    'ocean-habitats':'Connect the habitat’s conditions with what the organism needs.',
    'lake-zones':'Check the distance from shore and how far sunlight reaches.',
    'pond-change':'Follow what settles to the bottom and which resources change over time.',
    'biotic-factors':'Name each factor first. Ask whether it is alive, once lived, or never lived.',
    observations:'Base your choice on what a viewer can see directly.',
    resources:'Identify the resource or condition and how the organism uses it.',
    habitat:'Separate where a living thing is found from the role it plays.',
    'biome-evidence':'Look for variety and long-term conditions in the evidence.',
    'ecosystem-system':'Look for a choice that connects several parts of an ecosystem.'
  };
  return hints[skill.section];
}

const DECEMBER_GUIDED_REPAIR = {
  'week15-expressions': ['Evaluate 3² + 4(8 − 5).', '21|39|27|36', 'Find the power and the difference, then add nine and twelve.'],
  'week15-biomes': ['Two places are hot, but one gets very little rain. Which observation helps explain why it supports different plants?', 'The places have different precipitation patterns.|They are the same temperature right now.|Both are on Earth.|Every forest has similar soil.', 'Precipitation is an abiotic factor that affects which plants can survive.']
};

DECEMBER_WEEK.subjects.MATH.topics.push('week15-math-vocab');
WEEK_TOPICS['week15-math-vocab'] = {
  title: 'Math vocabulary · match, name and explain',
  sourceScope: 'Expression vocabulary from class, with an extra notation check on powers and roots.',
  readings: [
    ['Expressions vocabulary', null, 'Say each definition in your own words, then point to a part of an expression that fits it.'],
    ['Powers and roots', null, 'Read the placement of each number before naming its job.']
  ],
  sections: [
    ['parts', 'Name the parts of an expression', 'A variable stands for a number. A coefficient multiplies a variable. A constant has no variable. A term is a part added or subtracted. Like terms have the same variables and exponents.', 'In 7x² + 2x + 9, there are three terms. The coefficient of x² is 7, and the constant is 9. The first two terms are unlike because their exponents differ.'],
    ['properties', 'Match an example to its property', 'The commutative property changes order. The associative property changes grouping. Distribution multiplies each term inside the parentheses. Adding 0 or multiplying by 1 shows an identity property.', 'In 8 + 2 = 2 + 8, the order changes. In (8 + 2) + 3 = 8 + (2 + 3), the grouping changes.'],
    ['roots', 'Read a base, exponent, radicand and root index', 'In 6³, 6 is the base and 3 is the exponent. In √3, 3 is the radicand because it is under the root sign. In ∛6, 3 is the root index because it tells you to take a cube root. In 6^(√3), the entire √3 is the exponent, and the 3 inside it is the radicand.', 'Read 6³ as six cubed. Read ∛6 as the cube root of six. The same digit can have a different job depending on where it appears.']
  ],
  cards: [...decemberMathTerms.map(([term, definition]) => [term, definition]),
    ['Radicand', 'the number or expression under a root sign'],
    ['Root index', 'the number that tells which root to take']],
  practice: ['Open Math vocabulary practice', '#check/week15-math-vocab']
};

const vocabularyGroups = [
  ['Base', 'Exponent', 'Factor', 'Multiple'],
  ['Coefficient', 'Constant', 'Variable', 'Term'],
  ['Commutative property', 'Associative property', 'Distributive property', 'Identity property'],
  ['Expression', 'Like terms', 'Radicand', 'Root index']
];
const vocabularyDefinitions = new Map(WEEK_TOPICS['week15-math-vocab'].cards);

function mathWordChoices(prompt, answer, wrong, rationale) {
  return [prompt, [answer, ...wrong].join('|'), rationale];
}

function mathWordBlank(prompt, answer, rationale, aliases = []) {
  return [prompt, answer, rationale, {type: 'blank', aliases}];
}

function mathWordMatch(terms, prompts) {
  return ['Match each clue to its mathematical term.', terms.join('|'),
    prompts.map((clue, i) => clue + ' → ' + terms[i]).join('. ') + '.',
    {type: 'matching', prompts}];
}

const mathWordExamples = [
  'the 5 in 5⁴', 'the 4 in 5⁴', 'the 8 in the product 8 × 7', '56 in the list 7, 14, 21, …, 56',
  'the 8 multiplying y in 8y + 3', 'the 3 in 8y + 3', 'the y in 8y + 3', '−4x in 6 − 4x + 9y',
  '7 + x = x + 7', '(2 + x) + 7 = 2 + (x + 7)', '5(x − 2) = 5x − 10', 'm + 0 = m',
  '5 + 2x, without an equals sign', '3y² and 8y², taken together', 'the 11 under the root sign in √11', 'the little 4 next to the root sign in ∜16'
];

const mathWordSkills = vocabularyGroups.flatMap((terms, group) => terms.map((term, i) => {
  const definition = vocabularyDefinitions.get(term);
  const example = mathWordExamples[group * 4 + i];
  const wrong = terms.filter(value => value !== term);
  const aliases = term.endsWith(' property') ? [term.replace(' property', '')]
    : {Term:['terms'], 'Factor':['factors'], 'Multiple':['multiples'], 'Like terms':['like term'], 'Root index':['index', 'index of the root']}[term] ?? [];
  const section = group === 2 ? 'properties' : group === 0 || group === 3 && i > 1 ? 'roots' : 'parts';
  return {
    id: 'words-' + group + '-' + i,
    label: i === 0 ? terms.join(', ') : term,
    section,
    matchRepair: i === 0 ? mathWordMatch(terms, mathWordExamples.slice(group * 4, group * 4 + 4)) : null,
    variants: [
      mathWordBlank('Type the math term for ' + definition + '.', term, term + ' means ' + definition + '.', aliases),
      i === 0 ? mathWordMatch(terms, terms.map(t => vocabularyDefinitions.get(t))) : null,
      mathWordChoices('Which term describes ' + example + '?', term, wrong, term + ' means ' + definition + '.'),
      mathWordChoices('Which clue describes “' + term + '”?', definition, wrong.map(t => vocabularyDefinitions.get(t)), 'Look for ' + definition + '.')
    ]
  };
}));

const mathNotationSkills = [
  decemberSkill('base-notation', 'Identify the base', 'roots', [
    ['In 6³, what does the 6 represent?', 'The base', ['The exponent', 'The root index', 'The radicand'], 'Six is the factor repeated three times.'],
    ['In 9², which number is the base?', '9', ['2', '18', '81'], 'Nine is the factor that is used twice.'],
    ['In 2⁵, select the repeated factor.', '2', ['5', '10', '32'], 'The exponent is five and the repeated factor is two.'],
    ['Which number is the base in 7⁴?', '7', ['4', '11', '28'], 'Seven is the repeated factor.']
  ]),
  decemberSkill('placed-three', 'Name the role of the 3', 'roots', [
    ['In 6³, what does the 3 represent?', 'An exponent', ['A base', 'A root index', 'A radicand'], 'An exponent above and to the right tells how many times six is used as a factor.'],
    ['In ∛6, what does the little 3 next to the root sign represent?', 'The root index', ['The radicand', 'The base of a power', 'A coefficient multiplying six'], 'The index tells you this is a cube root. Six is the radicand.'],
    ['In 6^(√3), six raised to the square root of three, what does the 3 itself represent?', 'The radicand', ['The entire exponent', 'The root index', 'The base'], 'Three is under the radical, so it is the radicand. The whole square root of three is the exponent, and six is the base.'],
    ['In √3, what is the name of the 3 under the root sign?', 'Radicand', ['Exponent', 'Root index', 'Coefficient'], 'The radicand is the number under the radical sign.']
  ])
];

QUIZ_TOPICS.push('week15-math-vocab');
WEEK_SKILLS['week15-math-vocab'] = [...mathWordSkills, ...mathNotationSkills];
WEEK_GUIDED['week15-math-vocab'] = [
  'words-1-0',
  ...mathWordBlank('Type the term for the 4 multiplying a in 4a + 1.', 'Coefficient', 'Four is the coefficient because it multiplies a.')
];
WEEK_RECALL['week15-math-vocab'] = [
  ['words-0-1', ...mathWordBlank('The 6 in 2⁶ tells how many times to use the base. Name its role.', 'Exponent', 'Six is the exponent.')],
  ['words-1-1', ...mathWordBlank('Name the role of 11 in 9n + 11.', 'Constant', 'Eleven is the constant because it has no variable.')],
  ['words-2-2', ...mathWordBlank('Name the property used to rewrite 2(x + 9) as 2x + 18.', 'Distributive property', 'Two multiplies both terms.', ['distributive'])],
  ['words-3-3', ...mathWordBlank('Name the role of the little 5 on the left of the radical in ⁵√32.', 'Root index', 'Five is the root index.', ['index', 'index of the root'])],
  ['words-3-2', ...mathWordBlank('Name the role of 25 in √25.', 'Radicand', 'Twenty-five is the radicand because it is under the root sign.')]
];

DECEMBER_WEEK.subjects.MATH.topics.push('week15-class-review');
WEEK_TOPICS['week15-class-review'] = {
  title: 'Math class review · expressions test and Computation 15',
  sourceScope: 'Practice for the six-page class review, Computation 15, the equivalent-expressions handout, and the three assigned IXL skill topics.',
  readings: [
    ['Expressions review · pages 1–2', null, 'Identify each repeated factor, look for every equivalent representation, write cost models, and read the labels in the expression table.'],
    ['Expressions review · pages 3–6', null, 'Substitute exact values, decide when to use GCF or LCM, expand and factor, test equivalence, and name properties.'],
    ['Matching handout and Computation 15', null, 'Simplify both sides before matching expressions. Cover decimal division, percentages, absolute value, and decimal addition, subtraction and multiplication.']
  ],
  sections: [
    ['fraction-power', 'Use fractional and whole-number bases', 'Write the repeated factor as the base and the number of repeats as the exponent. Parentheses around a fraction show that the whole fraction is the base. In a select-all question, check every choice independently.', '(3/5)(3/5)(3/5) = (3/5)³ = 27/125. Both the repeated product and the evaluated fraction name the same number.'],
    ['fraction-values', 'Substitute fractions and read order of operations', 'Replace variables with the supplied values. Evaluate within grouping symbols first. When dividing by a fraction, multiply by its reciprocal. Check addition and subtraction from left to right.', 'If y = 3/4 and z = 8, then z ÷ y = 8 × 4/3 = 32/3. In (1/3)² + (4 × 2 − 3), the square is 1/9 and the grouped value is 5.'],
    ['cost-table', 'Build a model from a table or word problem', 'Multiply the quantity of each item by its unit price. Add revenue and subtract any cost to find net earnings. For multiple identical visits or packs, multiply the entire per-visit or per-pack cost.', 'A stand earns 12($1.50) + 8($2.25) = $36. After a $7.50 table fee, it has $28.50.'],
    ['gcf-lcm', 'Find groups or find the next shared time', 'Use GCF for the greatest number of identical groups. Use LCM to find the first shared repeat. Read what the problem asks you to report after finding the factor or multiple.', 'With 18 clips, 30 cards and 42 labels, the GCF is 6. If each kit sells for $4, the final answer is $24. Two timers repeating every 9 and 12 minutes next ring together after 36 minutes.'],
    ['distribute', 'Expand, factor and check equivalence', 'Distribute to every term, then combine only like terms. To factor, divide each term by the common factor and write it outside parentheses. To disprove equivalence, find one input where the values differ. To prove it, use valid steps that work for every input.', '8(30 − 2) = 240 − 16 = 224. Also, 18x + 30 = 6(3x + 5). For 2p + 7 and 3p + 5, both give 11 at p = 2, but at p = 0 they give 7 and 5.'],
    ['compute', 'Handle decimals, percents and absolute value', 'Scale both numbers equally in decimal division, and align decimal points in addition and subtraction. Convert a percent to a decimal before multiplying. Absolute value is distance from zero.', '5.46 ÷ 0.07 = 546 ÷ 7 = 78. Also, 4.5% of 60 is 2.7, and 14 − |2 − 9| = 7.']
  ],
  practice: ['Start the three class-review forms', '#check/week15-class-review']
};

function reviewSelect(prompt, correctOptions, distractors, why) {
  return [prompt, [...correctOptions, ...distractors].join('|'), why, {type:'select-all', count:correctOptions.length}];
}

const classReviewSkills = [
  decemberSkill('write-power','Write a product as a power','fraction-power',[
    ['Which power is (2/9)(2/9)(2/9)?','(2/9)³',['(2/9)²','(3 × 2)/9','2/9³'],'The whole fraction repeats three times.'],
    ['Which power represents four factors of 3/8?','(3/8)⁴',['(4/8)³','(3/8)³','(3 × 4)/8'],'The exponent counts four equal factors.'],
    ['Which power uses 5/7 as the base and 2 as the exponent?','(5/7)²',['5²/7','(2/7)⁵','(7/5)²'],'Parentheses put the entire fraction in the base.'],
    ['How do you write three factors of 4/11 as a power?','(4/11)³',['(4/11)²','4 × 3/11','(11/4)³'],'Keep the base 4/11 and put the three in the exponent.']
  ]),
  {id:'multiple-powers',label:'Select every equivalent representation',section:'fraction-power',variants:[
    reviewSelect('Select every expression equivalent to 4³.',['4 × 4 × 4','64'],['4 × 3','3 × 3 × 3 × 3'],'Four cubed is three factors of four, which gives 64.'),
    reviewSelect('Select every expression equivalent to (2/5)².',['(2/5)(2/5)','4/25'],['4/5','2/25'],'Multiply the numerators and denominators separately.'),
    reviewSelect('Select every expression equivalent to 3⁴.',['3 × 3 × 3 × 3','81'],['3 × 4','4³'],'Four factors of three give 81.'),
    reviewSelect('Select every expression equivalent to (3/7)².',['(3/7)(3/7)','9/49'],['6/14','3/49'],'Square both parts of the fraction.')]},
  {id:'fraction-sub',label:'Evaluate with fractions and mixed numbers',section:'fraction-values',variants:[
    mathWordBlank('Find 9 ÷ x when x = 3/4. Type the number.', '12', 'Nine times four-thirds is twelve.'),
    mathWordBlank('Find (1/2)² + (4 × 3 − 2). Type the number.', '10.25', 'One-fourth plus ten is 10.25.', ['10 1/4','41/4']),
    mathWordBlank('Find 10m + 3 when m = 1 1/2. Type the number.', '18', 'Ten times one and a half is fifteen. Add three.'),
    mathWordBlank('Find 6 ÷ n when n = 2/3. Type the number.', '9', 'Six times three-halves is nine.')]},
  decemberSkill('cost','Use a cost table and include the fee','cost-table',[
    ['Use this price table: badges $1.25, magnets $2.50. A booth sells 16 badges and 6 magnets and pays a $9 fee. What is the net?','$26',['$35','$44','$15'],'Sixteen badges bring $20 and six magnets bring $15. Subtract $9.'],
    ['Price table: cards $2.50, pens $1.25. Which expression shows the net from 7 cards and 4 pens after a $6 fee?','7(2.50) + 4(1.25) − 6',['7(1.25) + 4(2.50) − 6','7(2.50) + 4(1.25) + 6','(7 + 4)(2.50 + 1.25) − 6'],'Match each quantity to its price, then subtract the fee.'],
    ['An art booth sells 8 prints at $3.25 and 12 stickers at $0.75. How much remains after a $10 fee?','$25',['$35','$45','$16'],'The two sales totals are $26 and $9. Subtract $10 from $35.'],
    ['A stand sells 20 cups at $1.40 and 8 snacks at $2.25. It pays a fee of $11. Find the net.','$35',['$46','$57','$17'],'Add $28 and $18, then subtract $11.']
  ]),
  decemberSkill('groups','Use GCF and LCM to answer the full question','gcf-lcm',[
    ['A shop makes as many identical kits as possible from 35 beads, 21 charms and 14 strings. Each kit sells for $6. What is the total revenue?','$42',['$7','$126','$210'],'The GCF is seven kits, and seven times six is $42.'],
    ['Two trains leave at 2:20, then every 9 and 15 minutes. When do both next leave together?','3:05',['2:44','2:50','3:35'],'The least common multiple is 45 minutes.'],
    ['A booth makes the greatest number of identical bundles from 28 clips, 42 cards and 56 labels. All items are used. What does each bundle contain?','2 clips, 3 cards and 4 labels',['4 clips, 6 cards and 8 labels','14 of each','3 clips, 2 cards and 4 labels'],'There are 14 bundles. Divide each quantity by 14.'],
    ['Three friends repeat a task every 6, 8 and 12 minutes. How many minutes until all three repeat together?','24',['12','26','48'],'Twenty-four is the first positive multiple of all three intervals.']
  ]),
  decemberSkill('expand','Multiply using distribution and check both terms','distribute',[
    ['Use distribution to calculate 7 × 48.','7(50 − 2) = 336',['7(50 − 2) = 348','7 × 50 − 2 = 336','7 × 40 + 8 = 336'],'Subtract 7 × 2 from 7 × 50.'],
    ['Which rewrites 9(8 + s) correctly?','72 + 9s',['72 + s','17 + 9s','72s + 9'],'The nine multiplies the constant and the variable term.'],
    ['Six packs cost $2.95 each. Use distribution to find change from $20.','$2.30',['$17.70','$2.05','$2.95'],'6(3 − 0.05) is $17.70. Subtract that from $20.'],
    ['Which is equal to 6 × 39?','6(40 − 1) = 234',['6 × 40 − 1 = 234','6 × 40 − 6 = 239','6(40 + 1) = 234'],'Multiply both 40 and 1 by six and take the difference.']
  ]),
  decemberSkill('factor-variable','Factor a variable expression fully','distribute',[
    ['Factor 42x + 56 using the GCF.','14(3x + 4)',['7(6x + 8)','14(3x + 56)','14(4x + 3)'],'The largest shared factor is fourteen. Divide each term by fourteen.'],
    ['Factor 32a − 24 using the GCF.','8(4a − 3)',['4(8a − 6)','8(4a + 3)','8(4a − 24)'],'Divide both terms by eight and keep the subtraction.'],
    ['Factor 27b + 45 using the GCF.','9(3b + 5)',['3(9b + 15)','9(3b + 45)','9(5b + 3)'],'The greatest factor is nine. Check by distributing.'],
    ['Factor 18n + 12 using the GCF.','6(3n + 2)',['3(6n + 4)','6(3n + 12)','6(2n + 3)'],'Both terms contain a factor of six.']
  ]),
  {id:'equivalent-sets',label:'Match all equivalent expressions and reject near matches',section:'distribute',variants:[
    reviewSelect('Select every expression equivalent to 5(z + 2).',['10 + 5z','z + z + z + z + z + 10'],['5z + 2','10z + 5'],'Expand to five z plus ten and compare.'),
    reviewSelect('Select every expression equivalent to 2x² + 7x − 3.',['7x − 3 + 2x²','x² + 3x + 4x − 3 + x²'],['9x² − 3','2x² + 7x + 3'],'Compare each coefficient, exponent, and sign.'),
    reviewSelect('Select every expression equivalent to 3(4 + 2m).',['12 + 6m','6(m + 2)'],['12m + 6','3m + 6'],'Each equivalent expression expands to twelve plus six m.'),
    reviewSelect('Select every expression equivalent to 4k − 8.',['4(k − 2)','−8 + 2k + 2k'],['4(k − 8)','8 − 4k'],'Distributing or combining like terms gives four k minus eight.')]},
  decemberSkill('counterexample','Check whether two expressions always agree','distribute',[
    ['Which input disproves equivalence of 3n + 8 and 5n + 4?','n = 0',['n = 2','Every input gives the same value','No input can compare them'],'At zero the values are eight and four. At two they agree.'],
    ['Which statement about 4x − 7 and 7 − 4x is true?','They differ at x = 0.',['They are equivalent by the commutative property.','They agree for every x.','Switching order never changes subtraction.'],'At zero, the first is negative seven and the second is seven.'],
    ['Which pair is equivalent for all x?','3(x + 5) and 3x + 15',['3x + 5 and 5x + 3','3x − 5 and 5 − 3x','3(x + 5) and 3x + 5'],'Distribute to both terms. The equality holds for any x.'],
    ['Two expressions agree at one input. What can you conclude?','They have the same value at that input.',['They are equivalent for every input.','A counterexample is impossible.','Their coefficients must all match.'],'One matching input cannot prove a statement about all inputs.']
  ]),
  ...[
    ['decimal-division','Decimal division',['6.72 ÷ 0.4','0.72 ÷ 0.06','17.55 ÷ 0.3','9.36 ÷ 0.08'],['16.8','12','58.5','117'],'Scale the dividend and divisor by the same power of ten.'],
    ['decimal-add','Decimal addition',['5.7 + 0.086','0.36 + 14.028','3.046 + 11.49','9.025 + 5.17'],['5.786','14.388','14.536','14.195'],'Line up decimal points and add by place value.'],
    ['decimal-sub','Decimal subtraction',['32.4 − 5.86','28.005 − 3.74','19.06 − 0.785','7.7 − 3.89'],['26.54','24.265','18.275','3.81'],'Align the decimals and use zeros as placeholders.'],
    ['decimal-multiply','Decimal multiplication',['6.4 × 13','8.06 × 17','5.04 × 16','0.85 × 24'],['83.2','137.02','80.64','20.4'],'Multiply by the whole number and check the decimal place.'],
    ['percent','Percent of a number',['3.6% of 50','44% of 75','0.8% of 500','2.2% of 250'],['1.8','33','4','5.5'],'Divide the percent by 100 and multiply.'],
    ['absolute-value','Absolute value in a computation',['26 − |5 − 12|','3 × 8 − |13 − 2|','4 + |8 − 14|','30 − |4 − 15|'],['19','13','10','19'],'Evaluate the inside first and use its distance from zero.']
  ].map(([id,label,prompts,answers,why])=>({id,label,section:'compute',variants:prompts.map((prompt,i)=>mathWordBlank('Evaluate ' + prompt + '. Type the number.',answers[i],why))}))
];

QUIZ_TOPICS.push('week15-class-review');
WEEK_SKILLS['week15-class-review'] = classReviewSkills;
WEEK_GUIDED['week15-class-review'] = ['expand', ...mathWordChoices('What does 8 × 29 become if you use 30 − 1?', '8 × 30 − 8 × 1',['8 × 30 − 1','8 × 30 + 8','8 × 30 + 1'],'The eight multiplies both the 30 and the 1.')];
WEEK_RECALL['week15-class-review'] = [
  ['fraction-sub', ...mathWordBlank('Find 12 ÷ p when p = 2/3.', '18', 'Twelve times three-halves is eighteen.')],
  ['expand', ...mathWordBlank('Use 50 − 1 to calculate 9 × 49.', '441', 'Find 450 minus 9.')],
  ['groups', ...mathWordBlank('Find the largest number of identical groups from 24 blue and 36 red tiles.', '12', 'The greatest common factor is twelve.')],
  ['decimal-division', ...mathWordBlank('Find 12.6 ÷ 0.07.', '180', 'Scale both values by 100 to get 1260 ÷ 7.')],
  ['equivalent-sets', ...reviewSelect('Select every expression equivalent to 6r + 24.',['6(r + 4)','3(2r + 8)'],['6(r + 24)','24r + 6'],'Both correct forms expand to six r plus twenty-four.')]
];
WEEK_WRITING['week15-class-review'] = {
  prompt: 'Invent a shopping situation for 4(3x + 2). Write two equivalent forms and use distribution or combining like terms to show why all three agree. Then explain why one matching input is insufficient to prove equivalence.',
  review: 'A complete response defines x, accounts for the repeated item and fixed cost, gives two valid equivalent expressions, and shows algebra that works for every input.'
};

DECEMBER_WEEK.subjects.SCI.topics.push('week15-aquatic-zones');
WEEK_TOPICS['week15-aquatic-zones'] = {
  title: 'Week 15 Science · ocean and freshwater zones',
  sourceScope: 'Chapter 4 Marine Ecosystems and Freshwater Ecosystems reading, including the chapter examples and review skills.',
  readings: [
    ['Marine ecosystems · Chapter 4', null, 'Trace the zones from shore to open ocean and then locate the ocean floor. Read the examples on reefs, estuaries, the Sargasso Sea and polar waters.'],
    ['Freshwater ecosystems · Chapter 4', null, 'Compare flowing water with standing water. Identify the three lake zones, then follow what happens as sediment builds up.']
  ],
  sections: [
    ['ocean-zones', 'Cross the ocean from shoreline to floor', 'The intertidal zone alternates between air exposure and water as the tides change. The neritic zone lies over the shallow continental shelf. The oceanic zone is beyond the shelf. The benthic zone is the floor, including shallow and deep areas. The thermocline is a layer where temperature drops quickly with depth.', 'A snail exposed at low tide is intertidal. A crab crawling along the ocean floor is benthic, even if it is in shallow water.'],
    ['ocean-habitats', 'Compare reefs, estuaries and open-ocean habitats', 'Coral animals build hard skeletons. Layers of skeletons provide habitat in many warm, shallow reefs. Estuaries mix river water and seawater, so salinity varies. Floating Sargassum provides shelter in the Sargasso Sea. Plankton help feed animals in polar waters.', 'A small animal that blends into floating brown algae can be harder for a predator to see. An animal in an estuary needs to tolerate changing salinity.'],
    ['lake-zones', 'Read the zones of a lake', 'The littoral zone is near shore and light reaches the bottom. The open-water zone extends away from shore where sunlight still reaches. The deep-water zone below it receives little or no sunlight. Organisms in deep water may feed on material that sinks from above.', 'Cattails rooted in lit soil point to the littoral zone. Floating producers far from shore need the sunlit open water.'],
    ['pond-change', 'Follow sediment, oxygen and wetland change', 'Wetlands store excess water and can lessen floods. Over time sediment and organic material may build up in a lake or pond. Decomposition can use dissolved oxygen. As edges become shallow, plants can spread, and a pond can become a wetland. Over time a wetland can develop into a forest.', 'Sediment can settle along shallow edges, where plants take root. Less dissolved oxygen can make conditions difficult for some fish before the pond fills in.']
  ],
  practice: ['Practice zones, habitats and changes', '#check/week15-aquatic-zones']
};

const aquaticZoneSkills = [
  decemberSkill('zones','Describe ocean zones','ocean-zones',[
    ['A tide pool is covered at high tide and exposed at low tide. Which zone is it in?','Intertidal',['Deep-water lake zone','Oceanic','Open-water lake zone'],'The changing tides cover and expose the shore.'],
    ['The continental shelf is still under shallow seawater beyond the shoreline. Which zone is above it?','Neritic',['Oceanic','Littoral lake zone','Deep freshwater zone'],'The neritic zone is over the continental shelf.'],
    ['Which name applies to the seafloor, even on a shallow shelf?','Benthic',['Oceanic only','Thermocline','Open water'],'Benthic refers to the bottom at any depth.'],
    ['Which zone is beyond the continental shelf?','Oceanic',['Intertidal','Littoral','Neritic'],'The oceanic zone begins beyond the shelf.']
  ]),
  decemberSkill('temperature','Interpret water temperature and light','ocean-zones',[
    ['A water profile stays warm at first, then temperature drops sharply. What is the steep-change layer called?','Thermocline',['Estuary','Littoral zone','Tide pool'],'A thermocline is a zone of rapid temperature change with depth.'],
    ['Which change makes photosynthesis harder as a diver goes deeper?','Less light reaches the diver.',['Gravity disappears.','The water always becomes fresh.','The diver receives more direct sunlight.'],'The amount of available light falls with depth.'],
    ['A graph drops from 19°C to 8°C between 100 and 250 meters. Which factor changed?','Temperature',['Salinity only','Precipitation','Wind direction'],'Degrees Celsius measure temperature.'],
    ['Which depth range best fits a thermocline?','The range where temperature changes most sharply',['Every place with identical temperature','The driest region on land','Anywhere with a freshwater stream'],'Identify the part of the profile where cooling is rapid.']
  ]),
  decemberSkill('habitats','Connect habitat features and adaptations','ocean-habitats',[
    ['Why can an animal that resembles floating Sargassum be harder to catch?','It blends into the algae.',['It stops tides.','It lowers the ocean salinity.','It no longer needs food.'],'Matching the background can reduce detection.'],
    ['What builds up over time to form many tropical coral reefs?','Skeletons left by coral animals',['Pine needles','Snowbanks','Layers of freshwater ice'],'New corals build on older skeletons.'],
    ['Which trait would help a fish in an estuary?','Tolerance for changing salt concentration',['A need for exactly one salt level','Dependence on dry soil','Inability to handle river water'],'Fresh and salt water mix and change the concentration.'],
    ['Which organisms support many polar ocean food webs?','Plankton',['Cactuses','Rainforest trees','Desert lizards'],'Plankton are food for many organisms in polar waters.']
  ]),
  decemberSkill('lakes','Distinguish three freshwater zones','lake-zones',[
    ['Light reaches the muddy lake floor close to shore. Which zone fits?','Littoral',['Benthic ocean floor','Oceanic','Deep-water zone'],'The littoral zone is shallow enough for light to reach the bottom.'],
    ['Plankton photosynthesize offshore in a lake. Which zone fits?','Sunlit open-water zone',['Deep-water zone','Intertidal ocean shore','Thermocline only'],'Open water receives sunlight away from the shore.'],
    ['Animals feed on dead material that sinks into a nearly dark lake layer. Which zone fits?','Deep-water zone',['Littoral zone','Shallow sunlit shelf','Intertidal zone'],'The deep zone lacks enough light for most photosynthesis.'],
    ['Where are rooted aquatic plants most likely to grow if they need light on the lake bottom?','Shallow shoreline water',['The darkest water beneath the open-water zone','Well above the lake with dry roots','In the deepest trench'],'Light can reach the bottom near the shore.']
  ]),
  decemberSkill('changes','Use evidence about pond change','pond-change',[
    ['Sediment collects in shallow pond edges year after year. What change does the chapter model predict?','Plants may grow farther toward the middle.',['The pond must grow deeper.','Every plant disappears at once.','Saltwater immediately moves in.'],'Shallow areas fill first, and plants take root in new soil.'],
    ['Decomposers break down extra leaves at the pond bottom. Which variable could fall?','Dissolved oxygen',['The number of minutes in a day','Gravity','Regional latitude'],'Decomposition can use oxygen dissolved in the water.'],
    ['After heavy rain, what can a nearby wetland do?','Hold some extra water and reduce flooding.',['Stop all rainfall.','Prevent every river from flowing.','Turn freshwater into seawater.'],'Wetlands can store water temporarily.'],
    ['Which sequence follows the chapter’s model?','Sediment settles, shallow soil forms, plants spread',['A forest always forms before sediment settles','The pond gets deeper as sediment builds','Wetlands can form only after seawater floods the pond'],'New soil from settled sediment can support plants.']
  ])
];
QUIZ_TOPICS.push('week15-aquatic-zones');
WEEK_SKILLS['week15-aquatic-zones'] = aquaticZoneSkills;
WEEK_GUIDED['week15-aquatic-zones'] = ['zones', ...mathWordChoices('Organisms on rocks are covered by the tide in the morning and in the air by noon. Which zone fits?', 'Intertidal',['Oceanic','Open-water lake zone','Deep-water lake zone'],'The changing tide exposes these organisms to air.')];
WEEK_RECALL['week15-aquatic-zones'] = [
  ['zones', ...mathWordChoices('A rocky shore is underwater only at higher tide. Identify the zone.', 'Intertidal',['Oceanic','Lake open water','Thermocline'],'The shore is regularly covered and exposed.')],
  ['temperature', ...mathWordChoices('Which layer shows the steepest temperature drop?', 'Thermocline',['Intertidal','Estuary','Littoral'],'Look for rapid change over a relatively small increase in depth.')],
  ['habitats', ...mathWordChoices('What kind of structure can generations of coral build?', 'A reef',['A desert dune','A freshwater glacier','A temperate grassland'],'The hard skeletons build up into a reef.')],
  ['lakes', ...mathWordChoices('What lake habitat has enough light on the bottom for rooted plants?', 'Littoral zone',['Deep-water zone','Oceanic zone','Thermocline'],'It is the shallow water near the shoreline.')],
  ['changes', ...mathWordChoices('A pond loses oxygen as organisms break down a thick layer of old leaves. Which process does this illustrate?', 'Decomposition',['Evaporation only','Glaciation','Tides'],'Decomposers can use dissolved oxygen.')]
];

const propertyNames = ['Multiplicative identity','Additive identity','Commutative property','Distributive property','Associative property'];
const assessedFormats = [
  {id:'review-properties',label:'Match equations to their properties',section:'distribute',
    variants:[
      mathWordMatch(propertyNames,['6 × 1 = 6','8 + 0 = 8','3 + 9 = 9 + 3','4(x + 8) = 4x + 32','(2 + 5) + 7 = 2 + (5 + 7)']),
      mathWordMatch(propertyNames,['13 × 1 = 13','0 + 15 = 15','2 × 7 = 7 × 2','7(2 + y) = 14 + 7y','(5 × 4) × 3 = 5 × (4 × 3)']),
      mathWordMatch(propertyNames,['1 × 24 = 24','19 + 0 = 19','10 + 4 + 6 = 4 + 6 + 10','3(5 − t) = 15 − 3t','(10 + 5) + 2 = 10 + (5 + 2)']),
      mathWordMatch(propertyNames,['32 × 1 = 32','0 + 82 = 82','6 × 2 = 2 × 6','8(3 + n) = 24 + 8n','(6 × 2) × 4 = 6 × (2 × 4)'])]},
  {id:'select-three',label:'Select three equivalent expressions',section:'distribute',variants:[
    reviewSelect('Select three expressions equivalent to 21m + 15m.',['36m','3(12m)','3(7m + 5m)'],['36','7m + 5m','21m + 15'],'Combine like terms or distribute to verify thirty-six m.'),
    reviewSelect('Select three expressions equivalent to 18q + 24q.',['42q','6(7q)','6(3q + 4q)'],['42','7q','18 + 24q'],'Check the sum and the variable in every choice.'),
    reviewSelect('Select three expressions equivalent to 17y + 23y.',['40y','5(8y)','2(9y + 11y)'],['40','8y','17y + 23'],'All three correct forms simplify to forty y.'),
    reviewSelect('Select three expressions equivalent to 12a + 36a.',['48a','4(12a)','4(3a + 9a)'],['48','12a','12a + 36'],'Each correct form simplifies to forty-eight a.')]},
  {id:'triangle-decimal',label:'Type triangle area as a decimal',section:'fraction-values',variants:[
    mathWordBlank('A triangle has base 5.6 cm and height 9 cm. Type its area in square centimeters.', '25.2', 'Half of 5.6 × 9 is 25.2.'),
    mathWordBlank('A triangle has base 8.4 m and height 7 m. Type its area in square meters.', '29.4', 'One-half of 58.8 is 29.4.'),
    mathWordBlank('A triangle has base 3.5 inches and height 12 inches. Type its area in square inches.', '21', 'One-half of 3.5 × 12 is 21.'),
    mathWordBlank('A triangle has base 6.4 cm and height 8 cm. Type its area in square centimeters.', '25.6', 'One-half of 51.2 is 25.6.')]},
  {id:'term-count',label:'Count terms through grouping and other operations',section:'fraction-values',variants:[
    mathWordBlank('How many top-level terms are in 5 ÷ 2 + (3 × 4) − 7 + 6 ÷ 3?', '4', 'Count the four parts separated by top-level plus or minus signs.'),
    mathWordBlank('How many top-level terms are in 3x² + 4(x − 7) − x + 10?', '4', 'The subtraction inside parentheses is part of the single term 4(x − 7).'),
    mathWordBlank('How many top-level terms are in 8 ÷ 3 − 4 + (3 + 5) × 2?', '3', 'The expression has three parts. The addition inside parentheses does not split a top-level term.'),
    mathWordBlank('How many top-level terms are in 2(4x − 7) + 5x − 1 + 8 ÷ 4?', '4', 'Read grouping and division as parts of individual terms.')]}
];
WEEK_SKILLS['week15-class-review'].push(...assessedFormats);
WEEK_TOPICS['week15-class-review'].sections.push(
  ['review-labels','Recognize properties, terms and quantities in the test format',
    'Adding zero is the additive identity. Multiplying by one is the multiplicative identity. Count only the terms separated by addition or subtraction outside grouping. In a select-three question, simplify and check every option before submitting.',
    'In 2(x − 7) + 3x − 4 there are three top-level terms before simplifying. The minus sign inside parentheses stays with the first term. To calculate a triangle’s area, find half the base times the height.']
);

WEEK_TOPICS['week15-india'].readings.push(
  ['Ancient India Magazine · scan pages 2–10', null, 'Look for the evidence used to reconstruct Indus cities. Separate details found in ruins from hypotheses about the cities’ decline.'],
  ['Ancient India Magazine · scan pages 11–18', null, 'Follow the account of Indo-Aryan migration, Sanskrit, oral traditions, social divisions and religious vocabulary. Use the last pages to review the names and places.']
);
WEEK_TOPICS['week15-india'].sections.push(
  ['magazine-cities','Use clues about Harappa and Mohenjo-Daro',
    'Farming along the Indus supported a surplus and specialized jobs. Harappa and Mohenjo-Daro show evidence of planned streets, public buildings, storage and craft work. Since scholars have not deciphered the Indus script, archaeology can answer some questions much better than others.',
    'A street grid and drains support a conclusion about city planning. They cannot tell you exactly what a seal inscription says.'],
  ['magazine-change','Compare hypotheses about decline and migration',
    'The reading describes changes in river flow and the supply of water as possible pressures on Indus settlements. It also describes the movement of Indo-Aryan people through mountain passes and later settlement in the Ganges region. A migration account does not by itself establish a single cause for the earlier cities’ decline.',
    'If a river no longer supplies enough water, crops and settlement can be affected. Look for evidence of the river’s old course before treating that explanation as certain.'],
  ['magazine-words','Connect Sanskrit, the Vedas and religious vocabulary',
    'Sanskrit is part of the Indo-European language family. Hymns and other teachings were passed down orally before written collections. The Vedas preserve early religious material. The reading names Indra, Brahma, Vishnu, Krishna, Rama and Shiva alongside the vocabulary of dharma and karma.',
    'A question about preserving hymns across generations points to oral tradition. A question about duties or conduct points to dharma.']
);

DECEMBER_WEEK.subjects.SCI.topics.push('week15-biotic-abiotic');
WEEK_TOPICS['week15-biotic-abiotic'] = {
  title: 'Week 15 Science · living and nonliving factors',
  sourceScope: 'Practice based on the supplied STEMscopedia reading and activities for Abiotic and Biotic Factors in Biomes.',
  readings: [
    ['Earth’s biomes and their conditions', null, 'Compare land and water habitats using water, light, salt, temperature, precipitation, soil and geology. Then explain how a living thing uses or responds to one of those conditions.'],
    ['Flamingo scene · observation', null, 'A flock of flamingos stands in shallow water with vegetation and hills behind it. Separate what you can observe from what you infer. You can see the birds and water. You cannot measure salt concentration from a photo.'],
    ['Eugene Odum · scientists in the spotlight', null, 'Odum helped make whole ecosystems a focus of ecology. Think about what we learn by following connections among organisms, physical conditions and human activities.']
  ],
  sections: [
    ['biotic-factors','Identify biotic, abiotic or both',
      'Biotic factors are living or once-living in this classroom reading. A bird, bacterial cells and a dead log count as biotic. Abiotic factors are nonliving physical or chemical conditions such as light, air, rock, water and temperature. An example can involve biotic factors, abiotic factors, or both.',
      'Sunlight warming water involves two abiotic factors. Two animals competing for a seed are interacting with biotic factors. A frog laying eggs in water involves both. A mushroom using a fallen tree involves living fungus and once-living wood.'],
    ['observations','Find evidence in a scene',
      'Describe the living and nonliving things you actually see before you explain their relationships. Look for what an organism is doing with a resource. Keep hypotheses about food, salt, depth and temperature separate from observations.',
      'In the flamingo scene the birds are biotic, water is abiotic, and plants behind them are biotic. The water is shallow enough where the birds stand. The photo alone cannot establish its salinity or the birds’ exact diet.'],
    ['habitat','Distinguish a habitat, niche and biome',
      'A habitat is where an organism normally lives and finds the living and nonliving resources it needs. Its niche is the role it has and how it uses those resources. A biome groups ecosystems with similar conditions. Similar conditions may favor similar adaptations in different places, even when the species differ.',
      'A pond can be a frog’s habitat. Eating insects and being food for predators are parts of its niche. Two deserts can both be dry and have different animal species.'],
    ['resources','Explain how resources and conditions affect life',
      'Plants and algae use light energy to make sugars from water and carbon dioxide and release oxygen. Soil supports roots and can hold moisture and minerals. Temperature affects which organisms can survive. Changes in daily light and temperature can cue migration, breeding or hibernation.',
      'A plant growing in bright light is interacting with a nonliving energy source. If a question only names birds flying, birds are the biotic factors. If it asks how shorter days cue those birds to migrate, the interaction involves both.'],
    ['biome-evidence','Use evidence to check a claim about a biome',
      'Freshwater has little dissolved salt. Marine ecosystems are salty, while estuaries mix river water and seawater. Very little precipitation identifies a desert, which can be hot or cold. Forest types vary with climate and tree cover. Grasslands are dominated by grasses, and tundra is generally cold, treeless and dry.',
      'A field with a thousand plants of one crop has high abundance of that crop. That alone does not show high biodiversity. To judge diversity, look at the variety of species present.'],
    ['ecosystem-system','Study whole ecosystems with Eugene Odum',
      'Ecosystem ecology asks how organisms and their physical surroundings interact as a system. Odum helped spread that way of studying nature. A systems approach can connect changes made by people to changes in habitats, resources and populations.',
      'A pond study can track light, nutrients, algae and fish together. Studying each part in isolation could miss how runoff changes the water, algae and fish.']
  ],
  practice: ['Practice biotic and abiotic interactions', '#check/week15-biotic-abiotic']
};

const classificationChoices = ['Abiotic only','Biotic only','Both biotic and abiotic'];
function factorVariants(id, label, examples) {
  return {id,label,section:'biotic-factors',variants:examples.map(([prompt, answer, why]) =>
    mathWordChoices('Classify the factors named: ' + prompt, classificationChoices[answer],
      classificationChoices.filter((_, i) => i !== answer), why))};
}
const suppliedScienceSkills = [
  factorVariants('heating','Classify changes involving air or water',[
    ['Sunlight warms a rock.',0,'The sunlight and rock are nonliving.'],
    ['Wind cools water at the pond surface.',0,'Air movement and water are abiotic.'],
    ['Sunlight warms the air over a lake.',0,'Light and air are both abiotic.'],
    ['Warm air moves across bare sand.',0,'Air and sand are abiotic.']
  ]),
  factorVariants('eggs','Classify organisms using water',[
    ['A salamander lays eggs in a pool.',2,'The salamander and eggs are biotic. The water is abiotic.'],
    ['A turtle swims through river water.',2,'The turtle is biotic and river water is abiotic.'],
    ['Mosquito larvae develop in standing water.',2,'Larvae are biotic and water is abiotic.'],
    ['A fish lays eggs in a stream.',2,'The fish and eggs are biotic. The stream water is abiotic.']
  ]),
  factorVariants('predation','Classify feeding interactions',[
    ['An owl catches a mouse.',1,'Both organisms are living.'],
    ['A fox hunts a rabbit.',1,'Both organisms are biotic.'],
    ['A heron catches a fish.',1,'The heron and fish are biotic factors.'],
    ['A hawk catches a squirrel.',1,'Both the predator and prey are living.']
  ]),
  factorVariants('deadwood','Classify living and once-living material',[
    ['A fungus grows on a fallen dead branch.',1,'The fungus is living and the branch was once alive.'],
    ['A beetle feeds on a dead log.',1,'The beetle and the once-living log are biotic.'],
    ['Bacteria break down dead leaves.',1,'Both the bacteria and the once-living leaves count as biotic here.'],
    ['A mushroom grows on a dead stump.',1,'The fungus and the once-living wood are biotic.']
  ]),
  factorVariants('light','Classify organisms using light',[
    ['Algae use sunlight to make sugars.',2,'Algae are biotic and sunlight is abiotic.'],
    ['A grass seedling grows using sunlight.',2,'The grass is biotic and light is abiotic.'],
    ['A lizard warms its body in sunlight.',2,'The lizard is biotic and sunlight is abiotic.'],
    ['A pond plant uses light for photosynthesis.',2,'The plant is living, and light is nonliving.']
  ]),
  factorVariants('season','Separate an organism from its seasonal cue',[
    ['Ducks fly together in a flock. Only the ducks are named as factors.',1,'Ducks are living. No abiotic factor is named.'],
    ['Shorter days cue cranes to migrate.',2,'The cranes are biotic and the change in daylight is abiotic.'],
    ['A drop in temperature cues bats to hibernate.',2,'Bats are living. Temperature is nonliving.'],
    ['Geese fly south together. Classify the geese alone.',1,'The geese themselves are biotic.']
  ]),
  factorVariants('rain','Classify rain and other water changes',[
    ['Rain falls onto a bare rock.',0,'Rain and rock are abiotic.'],
    ['Frozen water melts into a stream.',0,'Both forms of water are abiotic.'],
    ['Water vapor cools and forms droplets.',0,'The water and temperature change are abiotic.'],
    ['Rain runs down bare gravel.',0,'Rain and gravel are nonliving.']
  ]),
  factorVariants('rocks','Classify physical changes in earth materials',[
    ['Rain wears rock into small mineral pieces. No organisms are named.',0,'Rain and mineral rock are abiotic.'],
    ['A stream carries sand made from weathered rock.',0,'Water, sand and rock are abiotic.'],
    ['Freezing water widens a crack in a rock.',0,'Water and rock are nonliving.'],
    ['Wind breaks loose grains off bare rock.',0,'Wind and minerals are abiotic.']
  ]),
  decemberSkill('photo','Use observations without guessing','observations',[
    ['Flamingos stand in water in a photo. Which interaction is directly visible?','The flamingos are standing in the water.',['The water has ocean-level salt.','Every bird eats the same food.','The water temperature is 18°C.'],'The birds and water can be observed. Salinity, diet and exact temperature need further evidence.'],
    ['A wetland photo shows reeds and water. Which pair labels them correctly?','Reeds are biotic and water is abiotic.',['Both are biotic.','Both are abiotic.','Water is biotic and reeds are abiotic.'],'The reeds are organisms. The water is a nonliving part of the habitat.'],
    ['Which claim about a photographed flock would require a measurement?','The salt concentration of the water.',['The birds stand in water.','Some plants are in the background.','The scene contains birds.'],'Salinity cannot be measured just by looking.'],
    ['A photo shows a bird on a rock at a riverbank. What do you know from observation alone?','The bird is perched on a nonliving surface.',['The water downstream is saltwater.','The bird migrated from another continent.','The rock contains exactly ten minerals.'],'The visible position of the bird supports the claim.']
  ]),
  decemberSkill('habitat','Evaluate claims about habitats','habitat',[
    ['Agree or disagree: A usable habitat supplies living and nonliving resources an organism needs.','Agree. Food, water and other resources help an organism survive.',['Disagree. A habitat can only include water and air.','Disagree. Habitat means only the organism’s job.','Agree. Every organism needs the same resources.'],'Habitat includes the place and resources. Niche describes the role.'],
    ['Which distinction is accurate for a pond frog?','The pond is the habitat. Feeding on insects is part of the niche.',['The pond is the niche. Feeding on insects is the habitat.','The frog is abiotic.','The water is biotic because the frog uses it.'],'The habitat is where it lives. The niche includes what it does.'],
    ['Two deserts are both very dry. Why might their plant species differ?','Their geography and species histories can differ.',['All deserts have exactly the same species.','Low rainfall makes every plant genetically identical.','Similar abiotic conditions forbid different plants.'],'Similar abiotic conditions can favor similar traits without producing identical species.'],
    ['Which belongs to a squirrel’s niche?','Gathering seeds and serving as prey.',['The forest alone.','The latitude of the forest.','The temperature in degrees only.'],'A niche includes how the organism uses resources and interacts with others.']
  ]),
  decemberSkill('claims','Check tundra and biodiversity claims','biome-evidence',[
    ['A farmer has many plants of one crop. Does that alone demonstrate high biodiversity?','No. Biodiversity measures variety, not just the number of plants.',['Yes. More plants always mean more species.','Yes. One crop is as varied as many different species.','No. Farm plants are abiotic.'],'Individuals and species variety are different measurements.'],
    ['A student says tundra typically has tall trees and heavy rainfall. Which correction is best?','Tundra is generally cold, low in precipitation and treeless.',['Tundra is always warm and wet.','Tundra is defined by tall broadleaf trees.','Tundra is a marine zone.'],'Short plants are common where cold conditions limit tree growth.'],
    ['What helps explain why polar regions can include deserts?','Deserts are defined by low precipitation.',['Deserts are defined by high summer temperatures.','Snow automatically rules out a desert.','Deserts only occur near the equator.'],'Low precipitation can occur in hot or cold environments.'],
    ['One plot has 80 plants of one species. Another has 40 plants spread among ten species. Which has more plant species?','The plot with ten species.',['The plot with 80 plants.','The plots have the same species richness.','Plant counts alone cannot tell us whether ten species exceeds one.'],'Species richness counts different species rather than individuals.']
  ]),
  decemberSkill('odum','Recognize an ecosystem systems approach','ecosystem-system',[
    ['Which investigation best reflects Eugene Odum’s approach?','Compare pond light, algae, fish and nutrient inputs together.',['Measure only the length of one fish and ignore the rest of the pond.','List animal names without looking at their surroundings.','Treat rainfall as unrelated to ecosystems.'],'Odum emphasized how living and nonliving parts interact.'],
    ['Which question looks at an ecosystem as a system?','How does fertilizer runoff change water, algae and fish?',['What is the length of this pencil?','Which animal name is longest?','How many letters are in pond?'],'The ecosystem question follows a change through several connected parts.'],
    ['What does ecosystem ecology study?','Interactions among organisms and their physical surroundings.',['Species names by alphabetical order only.','Temperature without any connection to life.','Only organisms that live in deserts.'],'Ecosystem ecology studies the connections between biotic and abiotic components.'],
    ['What makes a pond study a systems study?','It connects changes in nutrients with changes in producers and consumers.',['It describes one species without its habitat.','It avoids measuring physical conditions.','It records the name of the pond only.'],'A systems study examines relationships among the parts.']
  ])
];
QUIZ_TOPICS.push('week15-biotic-abiotic');
WEEK_SKILLS['week15-biotic-abiotic'] = suppliedScienceSkills;
WEEK_GUIDED['week15-biotic-abiotic'] = ['deadwood', ...mathWordChoices('A living insect shelters in a fallen dead trunk. Which factors are present?', 'Biotic only',['Abiotic only','Both biotic and abiotic'],'The tree was alive and the insect is alive, so both named factors are biotic.')];
WEEK_RECALL['week15-biotic-abiotic'] = [
  ['eggs', ...mathWordChoices('A newt hides beneath pond water. Classify the factors.', 'Both biotic and abiotic',['Biotic only','Abiotic only'],'A living newt uses nonliving water.')],
  ['rocks', ...mathWordChoices('Ice breaks a mineral rock into pieces. Classify what is named.', 'Abiotic only',['Biotic only','Both biotic and abiotic'],'The ice and rock are abiotic.')],
  ['claims', ...mathWordChoices('Which observation shows more biodiversity: twelve kinds of wildflowers or two hundred plants of a single kind?', 'Twelve kinds of wildflowers',['Two hundred plants of one kind','Both show the same variety'],'Variety refers to the number of kinds here.')],
  ['habitat', ...mathWordChoices('Is a heron feeding on fish a description of its habitat or part of its niche?', 'Part of its niche',['Its habitat','An abiotic resource'],'Feeding describes what the heron does.')],
  ['odum', ...mathWordChoices('Which study follows Odum’s systems perspective?', 'Track plant cover, temperature and insect abundance together.',['Record the color of a single leaf only.','Ignore changes in the habitat.'],'It measures connected living and nonliving factors.')]
];

WEEK_TOPICS['week15-math-vocab'].sections.push(
  ['class-vocab','Remember the classroom distinctions',
    'Associative changes grouping, as in (ab)c = a(bc). Commutative changes order. A factor is multiplied or divides a number evenly in the whole-number sense. A multiple of a given whole number is its product with another whole number. Addition and subtraction outside parentheses separate the top-level terms of an expression.',
    'In 3(2x + 5) − 7, the two top-level terms are 3(2x + 5) and −7. In 6 × 4 = 24, 6 and 4 are factors, and 24 is a multiple of both.']
);

suppliedScienceSkills.push(
  decemberSkill('resources','Explain how conditions affect organisms','resources',[
    ['Which materials does a plant use to make sugars in photosynthesis?','Water and carbon dioxide, using light energy.',['Sand and oxygen only.','Only carbon dioxide, with no energy source.','Salt and wind only.'],'Plants use water, carbon dioxide and light energy to make sugars.'],
    ['Which trait helps a cactus survive in dry soil?','Storing water in its stem.',['Needing seawater around its roots.','Having roots that stay submerged.','Losing all stored water rapidly.'],'Stored water helps a cactus survive dry periods.'],
    ['Which feature may help a mammal survive cold winters?','Thicker fur that slows heat loss.',['An inability to stay warm.','A need for ocean salinity.','Less insulation in freezing weather.'],'Thicker fur helps trap air and reduce heat loss.'],
    ['Why can soil matter to a grass seedling?','It anchors roots and can supply water and minerals.',['It turns the seedling into an abiotic factor.','It makes sunlight unnecessary for all plants.','It determines what every animal eats.'],'Roots anchor the plant and take up water and minerals.']
  ]),
  decemberSkill('waters','Compare salinity and habitats','biome-evidence',[
    ['Which condition most directly distinguishes a freshwater lake from an ocean?','The amount of dissolved salt.',['Whether either has plants.','Whether both receive daylight.','Whether animals can swim there.'],'Fresh water has much less dissolved salt than ocean water.'],
    ['Why can water salinity change in an estuary?','Fresh river water mixes with seawater.',['Rock automatically removes all salt.','Rain always stops there.','Every organism adds the same amount of sugar.'],'An estuary receives water from sources with different salt concentrations.'],
    ['What do a cold polar desert and a hot desert have in common?','They both receive little precipitation.',['They both have hot summers.','They always have the same species.','They get the same amount of sunlight every day.'],'Desert classification is based on low precipitation.'],
    ['What is the usual salinity of a freshwater stream?','Low dissolved salt.',['The same as the open ocean.','Solid salt instead of liquid water.','Always higher than an estuary.'],'Freshwater generally contains little dissolved salt.']
  ])
);
