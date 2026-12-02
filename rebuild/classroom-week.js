'use strict';

// Question choices begin with the key. The renderer rotates their display order.
const cq = (prompt, key, other, hint, ...work) => ({prompt, key, other, hint, work});
const cl = (title, steps, practice, assess) => ({title, steps, practice, assess});

const CLASSROOM_WEEK = {
  MATH: [
    {id:'multiply', title:'IXL · Multiply using the distributive property', lessons:[
      cl('Break apart a factor',
        ['Choose a friendly number close to a factor. Write 38 as 40 − 2.', 'Keep the other factor outside parentheses: 7 × 38 = 7(40 − 2).', 'Multiply both parts: 7 × 40 − 7 × 2 = 280 − 14 = 266.'],
        cq('Rewrite 6 × 49 using 50 − 1.', '6 × 50 − 6 × 1', ['6 × 50 − 1','6 × 50 + 6 × 1'], 'Draw one arrow from 6 to each part.', 'Write 49 as 50 − 1.', 'Multiply both 50 and 1 by 6, then subtract.'),
        cq('Use 30 + 4 to find 8 × 34. Type the product.', '272', [], 'Multiply both parts by 8 before adding.', '8 × 30 = 240 and 8 × 4 = 32.', '240 + 32 = 272.')),
      cl('Choose the missing partial product',
        ['To multiply 9 × 26, break 26 into 20 + 6.', 'The partial products are 9 × 20 and 9 × 6. Both have a factor of 9.', 'Add 180 + 54 to get 234. Check that 234 is a little more than 180.'],
        cq('Which partial product is missing? 5 × 47 = 5 × 40 + ___.', '5 × 7', ['7','5 × 4'], 'What must be added to 40 to get 47?', '47 = 40 + 7.', 'The 5 multiplies the 7 as well as the 40.'),
        cq('Complete 4 × 58 = 4 × 60 − ___ with the missing number.', '8', [], 'How far below 60 is 58?', '58 = 60 − 2.', 'The missing partial product is 4 × 2 = 8.'))
    ]},
    {id:'factor', title:'IXL · Factor variable expressions using the distributive property', lessons:[
      cl('Factor the greatest common factor',
        ['In 18x + 24, find the greatest factor shared by 18 and 24. It is 6.', 'Divide both terms: 18x ÷ 6 = 3x and 24 ÷ 6 = 4.', 'Write 6(3x + 4). Distribute 6 to both terms to check.'],
        cq('Factor 16m + 28 using the greatest common factor.', '4(4m + 7)', ['4(4m + 28)','2(8m + 14)','4(7m + 4)'], 'Find the largest number dividing both 16 and 28.', 'The greatest common factor is 4.', '16m ÷ 4 = 4m and 28 ÷ 4 = 7.', 'Write 4(4m + 7).'),
        cq('Which expression fully factors 30p + 18?', '6(5p + 3)', ['3(10p + 6)','6(5p + 18)','6(3p + 5)'], 'Check the largest common factor and divide both terms.', 'GCF(30,18) = 6.', '30p ÷ 6 = 5p and 18 ÷ 6 = 3.', 'Use 6(5p + 3).')),
      cl('Keep the sign after you factor',
        ['Start with 20r − 12. Both coefficients share a greatest factor of 4.', 'Divide 20r by 4 and −12 by 4. The results are 5r and −3.', 'Write 4(5r − 3). Multiply back to check the negative term.'],
        cq('Which is 36n − 24 fully factored?', '12(3n − 2)', ['12(3n + 2)','6(6n − 4)','12(3n − 24)'], 'Divide the negative term by the GCF too.', 'GCF(36,24) = 12.', '36n ÷ 12 = 3n and −24 ÷ 12 = −2.', 'Write 12(3n − 2).'),
        cq('Which is 42x − 28 fully factored?', '14(3x − 2)', ['14(3x + 2)','7(6x − 4)','14(3x − 28)'], 'Keep the subtraction when you divide 28.', 'GCF(42,28) = 14.', '42x ÷ 14 = 3x and −28 ÷ 14 = −2.', 'Write 14(3x − 2).'))
    ]},
    {id:'checkpoint', title:'IXL · Checkpoint: Expressions with Variables', lessons:[
      cl('Name each part and read properties',
        ['An expression has no equals sign. In 5x² + 3x − 2, the signed terms are 5x², 3x and −2. Coefficients multiply variables. −2 is a constant.', 'Like terms have identical variable parts and powers. In 5x², 5 is the coefficient, x is the base of the power and 2 is the exponent. Factors multiply, and a multiple is the product of a number and a whole number.', 'Commutative switches order. Associative regroups. Multiplying by 1 or adding 0 uses identity. Distributive multiplies a factor by each term inside parentheses.'],
        cq('Which term can combine with −2x²?', '7x²', ['7x','7','7x³'], 'Match the letter and the power.', '−2x² and 7x² share the variable part x².', 'Add their signed coefficients: −2 + 7 = 5, so they combine to 5x².'),
        cq('What property is shown by (a + b) + c = a + (b + c)?', 'Associative property', ['Commutative property','Distributive property','Identity property'], 'Follow the order of the letters, then look at the parentheses.', 'The letters stay in order.', 'The parentheses group different terms, which shows the associative property.')),
      cl('Translate words into an expression',
        ['“The product of 4 and a number n” is 4n.', '“Three fewer than” tells you to take 3 away from that product.', 'Write 4n − 3. With n = 2, the words mean three fewer than eight, or five.'],
        cq('Write seven less than twice m.', '2m − 7', ['7 − 2m','2(m − 7)','7m − 2'], 'First write twice m. What are you taking away from it?', 'Twice m is 2m.', 'Take away 7 to get 2m − 7.'),
        cq('Write five more than one-half of p.', 'p/2 + 5', ['(p + 5)/2','5p + 2','p/2 − 5'], 'Take half of p, then increase the result.', 'Half of p is p ÷ 2.', 'Add 5 to write p/2 + 5.')),
      cl('Substitute, then evaluate',
        ['Replace every variable with its value. If n = 3, then 2n² + 4 = 2(3²) + 4.', 'Calculate the power before multiplying: 3² = 9.', 'Multiply 2 × 9, then add 4 to get 22.'],
        cq('Find 4a − 3 when a = 5.', '17', [], 'Write 4 × 5 before subtracting.', '4(5) − 3 = 20 − 3.', '20 − 3 = 17.'),
        cq('Evaluate 3p² + 2 for p = 4.', '50', [], 'Square 4 before you multiply by 3.', '4² = 16.', '3 × 16 + 2 = 48 + 2 = 50.'))
    ]},
    {id:'matching', title:'Handout · Matching Equivalent Expressions', lessons:[
      cl('Match both columns after simplifying',
        ['Column A has 3(x + 2) and 5x + 4. The standard forms are 3x + 6 and 5x + 4.', 'Column B has 6 + 3x, x + x + x + 6, and 4(x + 1). They simplify to 3x + 6, 3x + 6, and 4x + 4.', 'The first row matches two choices. The second has no match. Compare the coefficient, power and constant for each row.'],
        cq('Select every match for 4(t + 2).', ['4t + 8','8 + t + t + t + t'], ['4t + 2','2(t + 4)'], 'Open the parentheses and compare each choice separately.', '4(t + 2) = 4t + 8.', 'Four copies of t plus 8 give the same expression. The other coefficients or constants differ.'),
        cq('Select every match for 12y + 6.', ['6(2y + 1)','5y + 7y + 6'], ['3(4y + 6)','12(y + 6)'], 'Expand or combine in each choice, then check both terms.', '6(2y + 1) = 12y + 6.', '5y + 7y + 6 = 12y + 6. The last two expressions have different constants.')),
      cl('Prove a match and write a situation',
        ['If 6x + 8 has no match, build one by factoring: 6x + 8 = 2(3x + 4).', 'Create another by splitting a term: 6x + 8 = 3x + 3x + 8. Distribute or combine to prove each match for every x.', 'For 2(3x + 4), imagine two visits. Each visit includes three items at x dollars and a $4 fee. The whole per-visit cost is repeated.'],
        cq('Which situation matches 3(2p + 5)?', 'Three orders, each with two $p items and a $5 fee', ['Two orders, each with three $p items and a $5 fee','Three orders with a single $5 fee total','Five orders, each with two $p items'], 'Read the outside number as the number of repeats.', 'Each order costs 2p + 5.', 'Three copies give 3(2p + 5).'),
        cq('Which pair always equals 10z + 15?', '5(2z + 3) and 6z + 4z + 15', ['5(2z + 15) and 6z + 4z + 15','5(2z + 3) and 10(z + 15)','5(3z + 2) and 6z + 4z + 15'], 'Check both alternatives by simplifying them.', '5(2z + 3) expands to 10z + 15.', '6z + 4z + 15 combines to 10z + 15.'))
    ]},
    {id:'test-review', title:'Handout · Expressions Test Review', lessons:[
      cl('Powers, fractions and operation order',
        ['(2/3)³ means (2/3)(2/3)(2/3) = 8/27. The parentheses make the whole fraction the base.', 'Simplify grouped parts first. Evaluate powers next. Multiply and divide left to right, then add and subtract left to right.', 'In (1/2)² + (4 × 3 − 5), the grouped value is 7 and the power is 1/4. The sum is 7¼.'],
        cq('Write (3/4)(3/4)(3/4) as a power.', '(3/4)³', ['3/4³','(3/4) × 3','(3/4)²'], 'Count the repeated factors and keep the fraction together.', 'The repeated factor is 3/4.', 'It appears three times, so use (3/4)³.'),
        cq('Evaluate (1/2)² + (6 × 2 − 3).', '9¼', ['9½','15¼','¼'], 'Work inside the parentheses, then square the fraction.', '(6 × 2 − 3) = 12 − 3 = 9.', '(1/2)² = 1/4. Add to get 9¼.')),
      cl('Substitute into formulas and divide by fractions',
        ['Replace all letters with the values supplied. For a triangle with b = 4.5 and h = 6, A = ½ × 4.5 × 6.', 'Multiply 4.5 × 6 = 27, then take half. The area is 13.5 square units.', 'When dividing by a fraction, multiply by its reciprocal. For 9 ÷ (3/4), calculate 9 × (4/3) = 12.'],
        cq('Find the area of a triangle with base 7.2 and height 5. Type the number.', '18', [], 'Multiply base × height, then take half.', '7.2 × 5 = 36.', '36 ÷ 2 = 18 square units.'),
        cq('Evaluate z ÷ y when z = 6 and y = 3/5.', '10', [], 'Turn division by 3/5 into multiplication by 5/3.', '6 ÷ (3/5) = 6 × (5/3).', '30 ÷ 3 = 10.')),
      cl('Use a price table and answer the full question',
        ['Each row needs quantity × price. Eight $1.50 items bring in $12. Four $2.25 items bring in $9.', 'Add to get $21 in sales. A $5 cost reduces net earnings to $16.', 'Check whether the question asks for revenue, net earnings, change or the difference between two totals.'],
        cq('A booth sells 6 items at $2 and 4 at $1.50, then pays a $5 fee. Type the net in dollars.', '13', [], 'Find the subtotal for each item before subtracting the fee.', '6 × 2 = 12 and 4 × 1.50 = 6.', '12 + 6 − 5 = 13.'),
        cq('A shop sells 5 pins at $2.40 each and 3 cards at $1.60 each. Its fee is $4. Type its net.', '12.8', [], 'Add the two sales totals, then subtract one fee.', '5 × 2.40 = 12 and 3 × 1.60 = 4.80.', '12 + 4.80 − 4 = 12.80.')),
      cl('Choose GCF or LCM and finish the problem',
        ['Use GCF for the greatest number of identical groups with nothing left. GCF of 24 and 36 is 12. Each of 12 groups gets 2 and 3 items.', 'Use LCM for repeating events. Multiples of 6 start 6, 12, 18, 24. Multiples of 8 start 8, 16, 24. The first common repeat is 24 minutes.', 'When asked for a clock time, add the interval to the start time. For earnings, multiply kits by price.'],
        cq('Make the greatest number of identical kits with 18 clips and 30 cards. Each kit sells for $4. Type total earnings.', '24', [], 'First find the greatest number of kits.', 'GCF(18,30) = 6 kits.', '6 × $4 = $24.'),
        cq('Two timers start together at 2:10 and ring every 8 and 12 minutes. When do both next ring?', '2:34', ['2:22','2:30','2:58'], 'Find the first number that is a multiple of 8 and 12.', '8, 16, 24 and 12, 24 both reach 24 first.', '2:10 plus 24 minutes is 2:34.')),
      cl('Use a counterexample and check your test work',
        ['Equivalent expressions produce the same result at every allowed input.', 'The expressions 3x + 4 and 2x + 6 both give 10 when x = 2. At x = 0 they give 4 and 6.', 'One different result disproves equivalence. For reflection, point to the exact first step to repair, then redo it and check with a second method.'],
        cq('Which input disproves equivalence of 4n + 1 and 3n + 3?', 'n = 0', ['n = 2','Both are always equal','Testing a value can never help'], 'At n = 0, compare the constant terms.', 'The first expression gives 1 and the second gives 3.', 'One unequal result disproves equivalence.'),
        cq('A solution says 5(x − 3) = 5x − 3. Which first step needs repair?', 'Multiply the −3 by 5 as well', ['Add 5 to x','Switch subtraction to addition','Set x equal to 3'], 'The factor outside parentheses reaches both terms.', '5 × x = 5x and 5 × (−3) = −15.', 'The correct expansion is 5x − 15.'))
    ]},
    {id:'computation', title:'Handout · Computation 15', lessons:[
      cl('Divide decimals using place value',
        ['For 5.4 ÷ 0.06, multiply both numbers by 100. The divisor becomes 6 and the dividend becomes 540.', 'Divide 540 ÷ 6 = 90. Multiplying both original numbers by the same factor keeps the quotient the same.', 'When the divisor is already a whole number, keep the decimal aligned. For 6.42 ÷ 2, divide to get 3.21.'],
        cq('Evaluate 8.4 ÷ 0.7.', '12', [], 'Scale both numbers by 10.', '8.4 ÷ 0.7 = 84 ÷ 7.', '84 ÷ 7 = 12.'),
        cq('Evaluate 12.6 ÷ 0.03.', '420', [], 'Use the same power of ten on both numbers.', 'Multiply both by 100 to get 1260 ÷ 3.', '1260 ÷ 3 = 420.')),
      cl('Find a percent of a number',
        ['Percent means per hundred. 2.5% = 2.5 ÷ 100 = 0.025.', '“Of” means multiply. For 2.5% of 80, calculate 0.025 × 80.', 'The answer is 2. Check: 1% is 0.8 and 2.5 copies of 0.8 make 2.'],
        cq('Find 3.5% of 40.', '1.4', [], 'Write 3.5% as 0.035 before multiplying.', '3.5 ÷ 100 = 0.035.', '0.035 × 40 = 1.4.'),
        cq('Find 0.8% of 250.', '2', [], 'A percent less than 1 becomes a decimal less than 0.01.', '0.8 ÷ 100 = 0.008.', '0.008 × 250 = 2.')),
      cl('Use absolute value inside a computation',
        ['Start with 18 − |4 − 9|. Compute 4 − 9 = −5.', 'Absolute value asks for distance from zero. |−5| = 5.', 'Now apply the outside operation: 18 − 5 = 13.'],
        cq('Evaluate 22 − |3 − 10|.', '15', [], 'Find the distance from zero of the number between the bars.', '3 − 10 = −7 and |−7| = 7.', '22 − 7 = 15.'),
        cq('Evaluate 3 × 7 − |5 − 14|.', '12', [], 'Find the absolute value and the product separately.', '|5 − 14| = |−9| = 9 and 3 × 7 = 21.', '21 − 9 = 12.')),
      cl('Add, subtract and multiply decimals',
        ['For addition and subtraction, line up decimal points so place values match. For 8.1 − 2.46, write 8.10 − 2.46 = 5.64.', 'Use trailing zeros as placeholders. For 5.4 + 0.125, write 5.400 + 0.125 = 5.525.', 'For 4.35 × 12, multiply 435 × 12 = 5220. Two decimal places give 52.20.'],
        cq('Evaluate 7.05 + 0.386.', '7.436', [], 'Write 7.050 so the thousandths line up.', 'Match each decimal place.', '7.050 + 0.386 = 7.436.'),
        cq('Evaluate 5.24 × 15.', '78.6', [], 'Multiply 524 × 15, then account for two decimal places.', '524 × 10 + 524 × 5 = 5240 + 2620 = 7860.', 'Place the decimal two positions from the right: 78.60.'))
    ]}
  ],
  ELA: [{
    id:'spiral', title:'Spiral Review · Hatshepsut',
    passage:[
      'In ancient Egypt, royal power normally passed to men. When Thutmose II died, his heir Thutmose III was still a child. Hatshepsut first helped govern and ultimately held the title of pharaoh. Some monuments show her with a ceremonial beard, a familiar sign of royal authority.',
      'Egypt prospered under her leadership. The government supported trade, artists created works for public spaces, and builders completed major monuments. An expedition to Punt brought goods back to Egypt. These accomplishments provide evidence of the reach and resources of her government.',
      'Years later, some images of Hatshepsut were cut away and some statues were destroyed. Historians have proposed different motives for this damage. The surviving temples, carvings and other objects still help historians reconstruct her reign.'
    ],
    lessons:[
      cl('Use nearby clues to figure out a word',
        ['Read the whole sentence and the ones beside it. In “Workers cleared the wreckage after the wall was demolished,” the wreckage is a clue that the wall was destroyed.', 'Try your meaning in the sentence and check whether it keeps the idea and tone.', 'A word that sounds similar can mean something different. Use the evidence in the sentence.'],
        cq('A policy obstructed her path to power. It kept her from advancing. What does obstructed mean?', 'Blocked', ['Helped','Decorated','Expanded'], 'Use the clue “kept her from advancing.”', 'Someone who is kept from advancing is blocked.', 'Blocked fits both sentences.'),
        cq('The carvings deteriorated over time, leaving their outlines worn and hard to see. What does deteriorated mean?', 'Became damaged or worse', ['Became clearer','Were carefully restored','Were moved to a new place'], 'The result was worn, hard-to-see outlines.', 'The outlines became harder to see because the carvings wore down.', 'The closest meaning is became damaged or worse.')),
      cl('Use commas with an introduction or extra description',
        ['An introductory transition gets a comma: “In fact, the monuments survived.”', 'Extra information that renames a person takes a pair of commas: “Thutmose III, the young heir, later ruled Egypt.”', 'Remove the middle phrase. “Thutmose III later ruled Egypt” still works. Both commas belong when the phrase is in the middle.'],
        cq('Which sentence is punctuated correctly?', 'Later, the temple became a source of evidence.', ['Later the temple, became a source of evidence.','Later the temple became, a source of evidence.','Later the temple became a source of evidence.'], 'Find the introductory word and keep the subject with its verb.', 'Later introduces the sentence.', 'Place a comma after Later.'),
        cq('Which sentence correctly sets off extra information?', 'Hatshepsut, an Egyptian ruler, sent traders abroad.', ['Hatshepsut an Egyptian ruler, sent traders abroad.','Hatshepsut, an Egyptian ruler sent traders abroad.','Hatshepsut an Egyptian ruler sent, traders abroad.'], 'Remove “an Egyptian ruler” and check what remains.', '“Hatshepsut sent traders abroad” works alone.', 'Use a comma before and after the extra phrase.')),
      cl('Identify a paragraph’s job, the main idea and the best summary',
        ['For a paragraph’s job, ask what its details show together. Paragraph 2 connects trade, art and building to the strength of Hatshepsut’s reign.', 'For main idea, ask what all three paragraphs explain. They trace how Hatshepsut became pharaoh, what she achieved and how evidence of her reign survived.', 'A summary keeps those big ideas and leaves out minor examples and personal opinions.'],
        cq('Why does paragraph 2 mention both trade and building?', 'To show different accomplishments during her reign', ['To explain who damaged her statues','To describe the ceremony for becoming pharaoh','To argue that all rulers traded with Punt'], 'Find the idea that covers both details.', 'Trade and building are two different accomplishments.', 'Together they show why the reign mattered.'),
        cq('Which is the best summary of the passage?', 'Hatshepsut gained power despite tradition, led a prosperous Egypt and left evidence of her reign that survived later damage.', ['Egypt traded with Punt, bringing goods home.','Monument builders sometimes carved rulers with beards.','Hatshepsut governed Egypt because every pharaoh had to be a woman.'], 'Choose the answer that covers the beginning, middle and end.', 'The main events are rise to power, accomplishments and surviving evidence.', 'The first summary covers all three without adding an opinion.')),
      cl('Write a thesis and explain what evidence proves',
        ['Read what the question asks you to explain. A thesis gives a specific answer in one sentence. Example: “Hatshepsut strengthened Egypt by expanding trade and supporting major building projects.”', 'A concrete detail is a fact from a passage. Example: The expedition to Punt brought goods to Egypt.', 'Commentary explains why the fact supports the claim. Example: Organizing long-distance trade brought goods into Egypt and showed her government could use its resources to build relationships abroad.'],
        cq('Which is commentary for the detail that her government completed major monuments?', 'Organizing large building projects showed that her government could coordinate workers and resources.', ['Many monuments were completed.','Hatshepsut was a pharaoh.','The detail is interesting and really good.'], 'Explain what the building projects show about the government.', 'The detail tells what happened.', 'The commentary explains why it matters to the claim about effective leadership.'),
        cq('Which thesis best answers how her leadership affected Egypt?', 'Hatshepsut strengthened Egypt by supporting trade and organizing large building projects.', ['I will talk about history.','Hatshepsut was Egypt’s best ruler ever.','An expedition went to Punt.'], 'Give one clear claim with two reasons the passage supports.', 'Trade and building are both in the passage.', 'The sentence directly answers how her leadership affected Egypt.'))
    ],
    writing:[
      'Write one thesis that explains two ways Hatshepsut’s leadership affected Egypt. Then write one sentence of commentary that explains how the expedition to Punt supports your thesis.',
      'Check your thesis for a claim and two distinct supportable reasons. Check your commentary for a clear explanation of why the expedition demonstrates leadership. Model: Hatshepsut strengthened Egypt by growing trade and directing major building projects. Organizing the voyage to Punt showed that her government could build trade relationships that brought resources back to Egypt.'
    ]
  }],
  SCI: [
    {id:'factors', title:'STEMscopedia · Abiotic and biotic factors', reading:'week15-biotic-abiotic', lessons:[]},
    {id:'biomes', title:'Chapter 4 and StudyMate · Land biomes and terms', reading:'week15-biomes', lessons:[]},
    {id:'water', title:'Chapter 4 · Marine and freshwater ecosystems', reading:'week15-aquatic-zones', lessons:[]}
  ],
  SS: [
    {id:'indus', title:'Ancient India · Magazine, webquest and bellwork', reading:'week15-india', lessons:[
      cl('Locate the river and read evidence from the cities',
        ['Trace the Indus from the Tibetan Plateau through the mountain region and present-day Pakistan to the Arabian Sea. River water and fertile sediments helped farming.', 'Harappa and Mohenjo-Daro were major settlements. Streets, wells, drains and brick buildings show planning and shared infrastructure. Mohenjo-Daro contains the structure often called the Great Bath.', 'Separate what was found from what it suggests. A covered drain is evidence. Keeping dirty water away from homes is a supported possibility.'],
        cq('What finding best supports the claim that a city was planned?', 'Streets meeting in an organized grid', ['One piece of jewelry','One undeciphered symbol','One broken pot'], 'Look for a pattern across part of the city.', 'A repeated street layout shows coordination.', 'One movable object offers weaker evidence of city planning.'),
        cq('What can covered drains most directly help historians explain?', 'How residents handled wastewater', ['The exact words of their laws','Who ruled every neighborhood','Why every resident left'], 'Think about what a drain carries away.', 'Drains moved wastewater.', 'This is evidence about sanitation and planning.')),
      cl('Connect farming, daily life and trade',
        ['River farming supported people and created surplus that helped support crafts and trade. Artifacts such as beads and pottery show skilled work and daily needs.', 'Weights and seals are clues about trade. Weights could measure quantities. Seals may have marked goods or identified people connected with them.', 'Historians cannot read the Indus script with certainty. Compare multiple kinds of archaeological evidence before making a claim.'],
        cq('Which objects best support trade by measured quantity?', 'A set of standardized weights', ['A deep drainage trench','A street grid','A stone stairway'], 'Think about what can measure how much someone is buying.', 'Standard weights let people compare quantities.', 'They provide a stronger trade clue than roads or stairs alone.'),
        cq('Which claim about Indus seals is best supported?', 'Some may have marked goods or identities.', ['Every seal is a readable price tag.','Every seal was a coin of fixed value.','A seal proves a city had no trade.'], 'Use cautious language when the writing cannot be read with certainty.', 'Seals are evidence of markings.', 'Their exact messages and uses remain uncertain.')),
      cl('Explain a possible cause of the Indus cities’ decline',
        ['Start with a possible environmental change, such as a shifting river or less reliable rainfall.', 'Connect it to the next step: less dependable water makes farming and maintaining a large city more difficult.', 'Explain why people could move to smaller settlements. The decline of cities does not show that all the people vanished or that one cause is settled.'],
        cq('Which chain best explains how a river shift could contribute to decline?', 'Less access to water → harder farming → some people relocate', ['Less water → guaranteed higher harvests','A new river course → every city expands','A river shifts → the script immediately becomes readable'], 'Follow the resource people depended on.', 'Farms and cities needed a dependable water supply.', 'Reduced access could lead people to relocate.'),
        cq('Which answer best meets the bellwork prompt?', 'Changes in rainfall or river flow may have strained farming and encouraged people to move.', ['There is proof every inhabitant disappeared in one day.','A single artifact proves an invasion.','The cities declined because there were no rivers nearby.'], 'Use a plausible cause and say how it affected people.', 'Water changes are a plausible hypothesis.', 'A cause-and-effect explanation links water, farming and settlement.')),
      cl('Connect migration, Sanskrit and oral tradition',
        ['The magazine describes Indo-Aryan migration through mountain passes and settlement farther east over time.', 'Sanskrit is an Indo-European language. Oral tradition means people preserved knowledge by speaking, listening and memorizing.', 'The Vedas preserve early religious hymns and teachings. A migration story does not by itself establish why earlier Indus cities declined.'],
        cq('How were early hymns kept alive before written collections?', 'Oral tradition', ['Drainage systems','A bronze currency','A compass rose'], 'What can people pass on by speaking and memorizing?', 'Spoken repetition preserves teachings across generations.', 'This is oral tradition.'),
        cq('Which source preserves early religious hymns and teachings?', 'The Vedas', ['The classroom caste diagram','Indus street plans','A modern political map'], 'Match the type of record to the type of information.', 'The Vedas contain hymns and religious material.', 'A map or street plan records different information.'))
    ]},
    {id:'caste', title:'Handout · Caste system and beliefs', lessons:[
      cl('Read the historical groups and their roles',
        ['In the four-division model, Brahmins were priests or teachers. Kshatriyas were rulers or warriors.', 'Vaishyas included farmers and merchants. Shudras were associated with labor and service.', 'Dalit communities were excluded from the four divisions and faced discrimination. The chart presents a historical hierarchy imposed on people.'],
        cq('In the classroom model, which group included warriors?', 'Kshatriyas', ['Vaishyas','Brahmins','Shudras'], 'Pair warriors with rulers in the chart.', 'The chart pairs rulers and warriors with Kshatriyas.'),
        cq('Which group is described as outside the four divisions?', 'Dalit communities', ['Brahmins','Kshatriyas','Vaishyas'], 'Find the people described separately from the four named groups.', 'Dalit communities were excluded from the four divisions and faced discrimination.')),
      cl('Distinguish duty, consequences and rebirth',
        ['Dharma can mean duty or right conduct. Karma connects actions with consequences.', 'Reincarnation refers to rebirth. Some historical accounts used these ideas to explain or justify social expectations.', 'When reading a source, identify what that source says. Historical religious beliefs and legal or social rules are different kinds of evidence.'],
        cq('Which idea most directly refers to doing one’s duty?', 'Dharma', ['Karma','Reincarnation','Oral tradition'], 'Find the word for duty or right conduct.', 'Dharma can refer to duty and conduct.'),
        cq('Which pair is accurate?', 'Karma: actions and consequences; reincarnation: rebirth', ['Karma: rebirth; reincarnation: city planning','Dharma: river flow; karma: road building','Reincarnation: occupation; dharma: rebirth'], 'Identify the concept of being born again first.', 'Reincarnation means rebirth.', 'Karma links actions and consequences.'))
    ]},
    {id:'egypt', title:'Project · Ancient Egypt museum exhibit', reading:'week15-egypt-project', lessons:[
      cl('Use the rubric to check your visual',
        ['Find your chosen option and read its specific directions before finalizing the visual. Different products ask for different features.', 'Point to each visible detail and name the fact it demonstrates. For a geography model, connect cities, waterways and landforms to the map key and directions.', 'The visual and in-class description each earn up to 50 points. Bring the desk-sized visual and rubric as directed.'],
        cq('What makes a geography exhibit easier to check against the rubric?', 'Clear labels, legend, scale and compass rose that match the model', ['A large poster title alone','A drawing with no way to identify waterways','Only a paragraph with no visual'], 'Think about how another person reads a map.', 'The legend, scale and compass rose explain the symbols, distance and direction.'),
        cq('Which step best improves any exhibit?', 'Check all requirements for the one option and label evidence of specific facts.', ['Switch to the option with the most decoration.','Use the same checklist for every option.','Start the plaque before reading the prompt.'], 'Each option has a different product and set of requirements.', 'Match the finished product to the requirements of its own option.')),
      cl('Prepare the in-class museum description',
        ['Name the artifact or topic and give its purpose. Choose specific facts that answer each part of your option prompt.', 'Explain why each fact matters. If a model shows a river, connect it to a use such as farming or travel.', 'Use the length and format for your option. The general rubric describes a developed paragraph, while the mummy option specifies two paragraphs.'],
        cq('Which detail connects a visual to a historical explanation?', 'The Nile supplied water and fertile soil, supporting farming near its banks.', ['The Nile is blue on my model.','My model is made from cardboard.','Egypt was interesting.'], 'Choose a detail that explains why the feature mattered.', 'Water and fertile soil help explain where people farmed.'),
        cq('What should you do if your chosen option has a different description format?', 'Follow the requirements on that option’s slide.', ['Ignore the option’s length requirement.','Write labels in place of the description.','Use only the directions for the map.'], 'Read the common rubric and the directions specific to your project.', 'The option’s slide gives the exact requirements for that exhibit.'))
    ]}
  ],
  THEATER: [{
    id:'mime', title:'Music for Mimes · Rehearsal',
    lessons:[
      cl('Show an object with consistent size, place and weight',
        ['Pick one invisible object and decide where it sits. Focus your eyes on a specific point before reaching.', 'Keep your hands the same distance apart each time you pick it up. Keep its starting location fixed.', 'Show resistance with the whole body. Bend and brace for a heavy object, and move more easily with a light one.'],
        cq('How can you make an invisible heavy box clearer?', 'Keep its size fixed and show effort with your knees, arms and breath.', ['Change its size at every lift.','Move the box without ever looking at it.','Say “It is heavy” instead of moving.'], 'Help the audience see both shape and weight.', 'Consistent hand placement shows size.', 'Whole-body effort shows the weight.'),
        cq('You place an invisible cup on a shelf, then pick it up again. What should match?', 'Its location, height and size', ['The speed of the music only','Only your facial expression','The cup should change size'], 'An audience remembers where you left the cup.', 'Reaching to the same point and shaping your hand the same way keeps the illusion consistent.')),
      cl('Use a music cue and rehearse a clear ending',
        ['Listen for a beat, a pause or a change in energy in your classroom track. Pick one cue you can reliably hear.', 'Give the mime a beginning, action and ending. Decide exactly what your body changes when the cue happens.', 'Try it once slowly, then with music. Ask an observer what object and action they could infer. Adjust one unclear movement.'],
        cq('The music stops suddenly. Which movement uses that cue clearly?', 'Freeze at the instant the sound stops.', ['Start moving before the music begins.','Change every movement at random.','Continue with the exact same motion after the stop.'], 'Choose a clear change tied to the sound.', 'A freeze at the pause makes music and action easy to connect.'),
        cq('After a run, your observer could not tell what you were carrying. What should you change first?', 'Make the hand shape and weight cue more consistent.', ['Add more unrelated movements.','Speak the name of the object.','Replace the ending with a random gesture.'], 'Work on the clue that tells the audience what the object is.', 'Consistent shape, placement and effort make the object readable.'))
    ],
    performance:'Mime a heavy object from pickup to placement. Repeat with a lighter object. Ask an observer to identify each weight, then make one movement clearer. Run the scene again with a pause or accent as a cue.'
  }]
};

function classroomScienceLessons(unit, sections, skills) {
  const topic = WEEK_TOPICS[unit.reading];
  const bySection = new Map(topic.sections.map(([id, title, text, example]) => [id, [title, text, example]]));
  unit.lessons = skills.map(skill => {
    const [section, text, example] = bySection.get(skill.section);
    const fromVariant = ([prompt, choices, rationale]) => {
      const [key, ...other] = choices.split('|');
      return cq(prompt, key, other, 'Review the worked example for ' + section.toLowerCase() + '.', rationale);
    };
    return cl(skill.label, [text, example].flat(), fromVariant(skill.variants[0]), fromVariant(skill.variants[1]));
  });
}

const [factorScience, biomeScience, waterScience] = CLASSROOM_WEEK.SCI;
for (const unit of [factorScience, biomeScience, waterScience]) {
  classroomScienceLessons(unit, WEEK_TOPICS[unit.reading].sections, WEEK_SKILLS[unit.reading]);
}

const scienceWords = biomeScience.lessons.filter(lesson => lesson.title.startsWith('Recall '));
biomeScience.lessons = biomeScience.lessons.filter(lesson => !lesson.title.startsWith('Recall '));
const scienceDefinitions = new Map(WEEK_TOPICS['week15-biomes'].cards);
const scienceVocabulary = scienceWords.filter(lesson => lesson.title !== 'Recall Abiotic factor');
for (const lesson of scienceVocabulary) {
  const term = lesson.title.slice(7);
  const meaning = scienceDefinitions.get(term);
  if (meaning) lesson.steps = [term + ' means ' + meaning + '.', ...lesson.steps.slice(1)];
}
CLASSROOM_WEEK.SCI.push({
  id:'vocabulary', title:'StudyMate · Unit 6 biome vocabulary', lessons:scienceVocabulary,
  cards:[...scienceDefinitions].filter(([term]) => term !== 'Abiotic factor')
});

const mathWords = [
  ['Associative property','regrouping addends or factors','(2 + 3) + 4 = 2 + (3 + 4)'],
  ['Base','the number or term raised to a power','In 6³, the base is 6'],
  ['Coefficient','the number multiplying a variable part','In 7x, 7 is the coefficient'],
  ['Commutative property','changing the order of addends or factors','3 × 5 = 5 × 3'],
  ['Constant','a term with no variable','In 4x + 9, 9 is a constant'],
  ['Distributive property','multiplying a factor by every term inside parentheses','4(2 + x) = 8 + 4x'],
  ['Exponent','the number that counts the repeated factors in a whole-number power','In 6³, the exponent is 3'],
  ['Expression','a grouping of numbers, variables and operations without an equals sign','4x + 3 is an expression'],
  ['Factor','a number or expression that is multiplied, or a whole number that divides evenly','In 4 × 6 = 24, 4 and 6 are factors'],
  ['Identity property','adding zero or multiplying by one without changing the value','7 + 0 = 7 and 7 × 1 = 7'],
  ['Like terms','terms with the same variable parts and exponents','3x² and −2x² are like terms'],
  ['Multiple','a product of a whole number and another whole number','24 is a multiple of 6'],
  ['Terms','parts of an expression separated by addition or subtraction','The terms of 5x − 7 are 5x and −7'],
  ['Variable','a symbol that stands for a number','In 4n, n is the variable']
];
CLASSROOM_WEEK.MATH.splice(3, 0, {
  id:'vocabulary', title:'StudyMate · Expressions vocabulary',
  cards:mathWords,
  lessons:mathWords.map(([term, definition, example], i) => {
    const other = mathWords.filter(([word]) => word !== term);
    return cl(term, [example, 'Say the word, then explain the example using your own words.'],
      cq('Match the definition “' + definition + '” to its term.', term, [0,4,8].map(n => other[(i+n) % other.length][0]), 'Use the example above to identify what the word does.', term + ' means ' + definition + '.', example + '.'),
      cq('Fill in the blank with the term that fits. ' + definition[0].toUpperCase() + definition.slice(1) + '.', term, [], 'Think of a familiar example from the flashcards.', term + ' means ' + definition + '.', example + '.'));
  })
});

const casteReading = CLASSROOM_WEEK.SS.find(unit => unit.id === 'caste');
casteReading.lessons.push(cl('Compare the India and Egypt social structures',
  ['The India reading uses the term varna for the four broad divisions. It retells a creation account in which roles come from different parts of Brahma’s body. Treat that account as a historical explanation for the hierarchy.', 'The assigned comparison asks what the two societies had in common. Both grouped people by roles, with religious leaders and rulers above many workers, and both depended on people doing specialized work.', 'For a difference, India’s assigned reading emphasizes rules about birth, work, marriage and contact, and exclusion of Dalit communities. Egyptian society is usually shown with a pharaoh at the top and separate groups such as scribes. A good comparison names one supported similarity and one supported difference.'],
  cq('Which is a similarity supported by both classroom models?', 'Each connects social position to roles such as religious leadership, rule or labor.', ['Each has a pharaoh above four varnas.','Each has the same group names.','Each places all occupations on one level.'], 'Look for roles that appear in both societies even when the names differ.', 'Both distinguish leadership and specialized work.', 'The names and exact organization of the groups are different.'),
  cq('Which is a supported difference between the two classroom diagrams?', 'The Egyptian model shows a pharaoh, while the India reading describes four varnas and groups excluded from them.', ['Both diagrams show the same Egyptian rulers.','The India reading gives everyone the same social role.','The Egyptian diagram uses Brahmins as the title of a pharaoh.'], 'Find a term unique to each model.', 'Pharaoh is an Egyptian title.', 'The four varnas and exclusion of Dalit communities are features discussed in the India reading.')));
casteReading.readingNote = 'Read the four-group model, then explain how duties, occupation and social rules were connected in the historical source. For your notebook, make your own labeled diagram. Include the people described outside the four groups. Use the comparison lesson to check one similarity and one difference with Egypt.';

// Keep the handout sequence together as a second applied check.
const matchingMath = CLASSROOM_WEEK.MATH.find(unit => unit.id === 'matching');
matchingMath.lessons.push(cl('Handle a row with no match',
  ['Simplify each column-B option before choosing. For 8p + 1, the options 4(2p + 1) and 8(1 + p) give 8p + 4 and 8p + 8.', 'Neither option has constant 1, so record no match for that row.', 'Create one by splitting 8p as 5p + 3p. The expression 5p + 3p + 1 combines to 8p + 1.'],
  cq('Column A has 9k + 4. Column B has 3(3k + 4), 4 + 8k and 4(2k + 1). Which matches?', 'No match', ['3(3k + 4)','4 + 8k','4(2k + 1)'], 'Compare the coefficient and constant after simplifying each choice.', 'The three choices simplify to 9k + 12, 8k + 4 and 8k + 4.', 'None has both coefficient 9 and constant 4.'),
  cq('Column A has 6v + 5. Column B has 2(3v + 5), 5 + 5v and 3(2v + 1). Which matches?', 'No match', ['2(3v + 5)','5 + 5v','3(2v + 1)'], 'Check both the coefficient and the constant.', 'The choices simplify to 6v + 10, 5v + 5 and 6v + 3.', 'None simplifies to 6v + 5.')));
matchingMath.writing = [
  'Make two expressions that always equal 12x + 8. Show why each works. Then write a shopping situation that matches one of your expressions.',
  'Model: 4(3x + 2) distributes to 12x + 8. The form 7x + 5x + 8 combines to 12x + 8. A situation for 4(3x + 2) is four identical orders. Each has three x-dollar items and a $2 fee.'
];

const cqPairs = (pairs, why) => ({
  prompt:'Match each clue to a term.', key:pairs.map(([term]) => term), other:[], clues:pairs.map(([, clue]) => clue),
  hint:'Match the clues you know first, then check the remaining ones.',
  work:[...pairs.map(([term, clue]) => clue + ' → ' + term), why]
});
for (const subject of ['MATH','SCI']) {
  const unit = CLASSROOM_WEEK[subject].find(entry => entry.id === 'vocabulary');
  for (let start = 0; start < unit.cards.length; start += 4) {
    const group = unit.cards.slice(start, start + 4);
    const examples = group.map(([term, meaning, example]) => [term, example || 'Which term describes ' + meaning.toLowerCase() + '?']);
    unit.lessons.push(cl('Match vocabulary set ' + (start / 4 + 1),
      group.map(([term, meaning, example]) => [term + ' means ' + meaning, example].filter(Boolean).join('. ')),
      cqPairs(group, 'Look for the detail that makes each definition unique.'),
      cqPairs(examples.map(([term, clue], i) => [term, group[i][2] ? clue.replace(new RegExp(term, 'ig'), '___') : clue]), 'Check each clue against the role or meaning of the word.')));
  }
}

const CLASSROOM_STORAGE = 'learn-with-ry-classroom-week-2026-11-30';

function classroomProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(CLASSROOM_STORAGE));
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

function classroomNext(progress) {
  for (const [subject, units] of Object.entries(CLASSROOM_WEEK)) {
    for (const unit of units) {
      const record = progress[subject + '/' + unit.id];
      if (unit.lessons.some((_, index) => !record?.guided[index]?.done)) return [subject, unit.id, 'learn-next'];
      if (unit.lessons.some((_, index) => !record?.assessment[index]?.done)
          || (unit.writing && !record?.writing) || (unit.performance && !record?.performanceDone)) {
        return [subject, unit.id, 'assess-next'];
      }
    }
  }
  return null;
}

function renderClassroomFlow(main) {
  const next = classroomNext(classroomProgress());
  if (next) {
    renderClassroomWeek(main, ...next);
    return;
  }
  intro(main, 'November 30–December 4', 'Schoolwork complete', 'You finished this week’s guided practice and assessments in Learn With Ry.');
  link(main, 'See your first-try results', '#progress', 'button');
  link(main, 'Review a lesson', '#week', 'button secondary');
}

function renderClassroomWeek(main, subjectId, unitId, phase) {
  const units = CLASSROOM_WEEK[subjectId];
  const subject = DECEMBER_WEEK.subjects[subjectId];
  if (!subject || !units) {
    link(main, 'Choose a subject', '#week', 'button');
    return;
  }
  const subjectRoute = '#study/' + subjectId;
  link(main, unitId ? '← ' + SUBJECTS[subjectId].name : '← This week', unitId ? subjectRoute : '#week', 'back-link');
  const base = '#class/' + subjectId + '/';
  const unit = units.find(entry => entry.id === unitId);
  if (!unit) {
    intro(main, SUBJECTS[subjectId].name, subject.title, 'Choose an assignment. Learn the steps, try with feedback, then check what you can do on your own.');
    const list = add(main, 'div', undefined, 'subject-list');
    units.forEach(entry => {
      const card = add(list, 'article', undefined, 'panel');
      add(card, 'h2', entry.title);
      add(card, 'p', entry.lessons.length + ' short lessons');
      link(card, 'Open ' + entry.title, base + entry.id, 'button');
    });
    readingText = subject.title + '. ' + units.map(entry => entry.title).join('. ');
    return;
  }
  const route = base + unit.id;
  function addPassage() {
    if (!unit.passage) return;
    const passage = add(main, 'section', undefined, 'panel');
    add(passage, 'h2', 'Read · Hatshepsut’s reign');
    unit.passage.forEach(paragraph => add(passage, 'p', paragraph));
    listen(passage, 'Read the passage aloud', unit.passage);
  }
  const recordId = subjectId + '/' + unit.id;
  const progress = classroomProgress();
  const record = progress[recordId] ??= {guided:{}, assessment:{}};
  const completed = index => record.guided[index]?.done;
  const ready = unit.lessons.every((_, index) => completed(index));
  const sequence = phase === 'learn-next' || phase === 'assess-next';
  const assess = (phase === 'assess' || phase === 'assess-next') && ready;
  if (sequence) {
    const all = Object.entries(CLASSROOM_WEEK).flatMap(([name, group]) => group.map(entry => name + '/' + entry.id));
    add(main, 'p', 'Assignment ' + (all.indexOf(recordId) + 1) + ' of ' + all.length, 'eyebrow');
  }
  intro(main, SUBJECTS[subjectId].name, unit.title);
  const status = add(main, 'p', '', 'muted');
  status.setAttribute('role', 'status');
  function save() {
    try {
      localStorage.setItem(CLASSROOM_STORAGE, JSON.stringify(progress));
    } catch {
      status.textContent = 'This browser could not save your work. Keep this page open to continue.';
    }
  }
  let assessmentLink;
  const actions = add(main, 'nav', undefined, 'lesson-actions');
  actions.hidden = sequence;
  actions.setAttribute('aria-label', 'Assignment steps');
  link(actions, 'Learn and practice', route, 'button secondary');
  const locked = add(actions, 'p', 'Finish the guided questions to open the independent assessment.');
  locked.hidden = ready;
  if (ready) assessmentLink = link(actions, 'Independent assessment', route + '/assess', 'button');

  function listen(parent, label, words) {
    const button = add(parent, 'button', label, 'secondary');
    button.type = 'button';
    button.onclick = () => speak(words.join('. '));
  }
  function showWork(parent, q) {
    const correct = Array.isArray(q.key) ? q.key.join(', ') : q.key;
    add(parent, 'h4', 'Worked answer');
    add(parent, 'p', correct);
    const steps = add(parent, 'ol');
    q.work.forEach(line => add(steps, 'li', line));
    listen(parent, 'Read the answer and steps', [correct, ...q.work]);
  }
  function showQuestion(parent, q, state, number, onComplete, independent) {
    const area = add(parent, 'section', undefined, 'feedback');
    const key = Array.isArray(q.key) ? q.key : [q.key];
    const options = q.other.length ? [...key, ...q.other] : [];
    if (options.length) {
      const shift = [1, 3, 2, 0, 2, 1, 0][number % 7] % options.length;
      options.push(...options.splice(0, shift));
    }
    const normalize = value => value.trim().toLowerCase().replace(/[.?!]$/, '').replace(/[-’']/g, ' ').replace(/\s+/g, ' ');
    const gradeText = value => /^\d+(\.\d+)?$/.test(q.key)
      ? /^\d+(\.\d+)?$/.test(value.trim()) && Number(value) === Number(q.key)
      : [q.key, q.key.replace(/s$/i, '')].some(term => normalize(value) === normalize(term));
    function draw() {
      area.replaceChildren();
      add(area, 'h4', independent ? 'Assessment question' : 'Guided practice');
      const fields = add(area, 'fieldset');
      add(fields, 'legend', q.prompt);
      if (key.length > 1 && !q.clues) add(fields, 'p', 'Select all that apply.');
      listen(area, 'Read question and choices', [q.prompt, ...(q.clues ?? []), ...options, ...(q.clues ? key.slice().sort() : [])]);
      const feedback = add(area, 'div');
      feedback.setAttribute('role', 'status');
      if (state.first !== undefined) add(feedback, 'p', 'Your first answer: ' + state.first.join(', '));
      if (state.done) {
        const latest = state.second ?? state.first;
        if (state.second) add(feedback, 'p', 'Your second answer: ' + latest.join(', '));
        add(feedback, 'p', state.lastCorrect ? 'Correct.' : 'Compare your answer with the steps below.');
        if (q.clues && !state.lastCorrect) {
          q.clues.forEach((clue, i) => {
            if (latest[i] !== key[i]) add(feedback, 'p', 'For “' + clue + '” you chose ' + latest[i] + '.');
          });
        }
        showWork(area, q);
        return;
      }
      if (state.first !== undefined) add(feedback, 'p', 'Try one more time. ' + q.hint);
      const controls = options.map(option => {
        const label = add(fields, 'label', undefined, 'practice-choice');
        const input = add(label, 'input');
        input.type = key.length > 1 ? 'checkbox' : 'radio';
        input.name = recordId + '-' + number;
        input.value = option;
        add(label, 'span', option);
        return input;
      });
      const matches = q.clues?.map(clue => {
        const label = add(fields, 'label', clue + ' ');
        const select = add(label, 'select');
        add(select, 'option', 'Choose a term').value = '';
        key.slice().sort().forEach(term => { add(select, 'option', term).value = term; });
        return select;
      });
      const typed = options.length || matches ? null : add(add(fields, 'label', 'Your answer'), 'input');
      if (typed) {
        typed.type = 'text';
        if (/^\d+(\.\d+)?$/.test(q.key)) typed.inputMode = 'decimal';
      }
      const check = add(area, 'button', state.first === undefined ? 'Check answer' : 'Check second attempt', 'button');
      check.type = 'button';
      check.onclick = () => {
        const selected = matches ? matches.map(input => input.value).filter(Boolean) : typed ? [typed.value.trim()].filter(Boolean) : controls.filter(input => input.checked).map(input => input.value);
        if (!selected.length || (matches && selected.length !== matches.length)) {
          add(feedback, 'p', matches ? 'Choose a term for each clue first.' : 'Enter or select an answer first.');
          return;
        }
        const correct = typed ? gradeText(selected[0])
          : selected.length === key.length && key.every((part, i) => matches ? selected[i] === part : selected.includes(part));
        if (state.first === undefined) {
          state.first = selected;
          state.firstCorrect = correct;
        } else state.second = selected;
        state.lastCorrect = correct;
        state.done = correct || Boolean(state.second);
        save();
        draw();
        area.querySelector('h4').tabIndex = -1;
        area.querySelector('h4').focus();
        if (state.done) onComplete();
      };
      if (typed) typed.addEventListener('keydown', event => { if (event.key === 'Enter') check.click(); });
    }
    draw();
  }

  if (assess) {
    if (!Array.isArray(record.order)) {
      record.order = shuffled(unit.lessons.map((_, index) => index));
      save();
    }
    const pending = record.order.find(index => !record.assessment[index]?.done);
    if (!sequence || pending !== undefined) addPassage();
    const result = add(main, 'p', '', 'panel');
    result.setAttribute('role', 'status');
    const update = () => {
      const finished = Object.values(record.assessment).filter(state => state.done);
      const score = finished.filter(state => state.firstCorrect).length;
      result.textContent = finished.length === unit.lessons.length
        ? score + ' of ' + unit.lessons.length + ' correct on the first try.'
        : finished.length + ' of ' + unit.lessons.length + ' questions complete.';
    };
    function advance(parent, label, destination) {
      const button = link(parent, label, destination, 'button');
      if (location.hash === destination) button.onclick = event => { event.preventDefault(); render(); };
    }
    for (const [position, index] of record.order.entries()) {
      if (sequence && index !== pending) continue;
      const lesson = unit.lessons[index];
      const card = add(main, 'article', undefined, 'panel lesson-section');
      add(card, 'h2', 'Question ' + (position + 1) + ' of ' + unit.lessons.length);
      const state = record.assessment[index] ??= {};
      showQuestion(card, lesson.assess, state, position + 30, () => {
        update();
        if (sequence) advance(card, 'Continue', route + '/assess-next');
      }, true);
    }
    update();
    if (sequence && pending !== undefined) return;
    if (unit.writing) {
      const card = add(main, 'section', undefined, 'panel');
      add(card, 'h2', 'Write your response');
      add(card, 'p', unit.writing[0]);
      const input = add(add(card, 'label', 'Your response'), 'textarea');
      input.rows = 5;
      input.value = record.writing ?? '';
      if (sequence && record.writing) advance(card, 'Next assignment', '#class/flow');
      const review = add(card, 'div');
      const button = add(card, 'button', 'Save and compare with the model', 'button');
      button.onclick = () => {
        if (!input.value.trim()) {
          review.textContent = 'Write your response first.';
          return;
        }
        record.writing = input.value;
        save();
        review.replaceChildren();
        add(review, 'p', unit.writing[1]);
        add(review, 'p', 'Compare your response with the model. This writing is for self-review.');
        if (sequence) advance(review, 'Next assignment', '#class/flow');
      };
    }
    if (unit.performance) {
      const card = add(main, 'section', undefined, 'panel');
      add(card, 'h2', 'Perform and check');
      add(card, 'p', unit.performance);
      listen(card, 'Read performance directions', [unit.performance]);
      if (sequence && !record.performanceDone) {
        const button = add(card, 'button', 'I finished the performance check', 'button');
        button.onclick = () => {
          record.performanceDone = true;
          save();
          button.remove();
          advance(card, 'See my results', '#class/flow');
        };
      }
    }
    if (sequence && !unit.writing && (!unit.performance || record.performanceDone)) {
      advance(main, classroomNext(progress) ? 'Next assignment' : 'See my results', '#class/flow');
    }
    return;
  }

  addPassage();
  if ((!sequence || !completed(0)) && unit.readingNote) add(main, 'p', unit.readingNote, 'panel');
  if (unit.reading) {
    renderEmbeddedWeekReading(main, unit.reading, true);
    if (sequence && completed(0)) main.lastElementChild.open = false;
  }
  if (unit.id === 'egypt' && (!sequence || !completed(0))) {
    const options = add(main, 'details', undefined, 'panel');
    add(options, 'summary', 'Project requirements by option');
    for (const [, title, requirements] of WEEK_TOPICS['week15-egypt-project'].sections.slice(1)) {
      add(options, 'h3', title);
      const list = add(options, 'ul');
      requirements.forEach(requirement => add(list, 'li', requirement));
      listen(options, 'Read ' + title.toLowerCase() + ' requirements', requirements);
    }
  }
  if (unit.cards) {
    const cards = add(main, 'details', undefined, 'panel');
    add(cards, 'summary', 'Flashcards');
    unit.cards.forEach(([word, meaning, example]) => {
      const card = add(cards, 'details');
      add(card, 'summary', word);
      add(card, 'p', [meaning, example].filter(Boolean).join('. ') + '.');
    });
  }
  if (!sequence && unit.lessons.length > 4) {
    const outline = add(main, 'details', undefined, 'panel');
    add(outline, 'summary', 'Jump to a lesson');
    const items = add(outline, 'ol');
    for (const [index, lesson] of unit.lessons.entries()) {
      link(add(items, 'li'), lesson.title, route + '/lesson-' + index);
    }
  }
  const finish = add(main, 'div');
  const nextLesson = unit.lessons.findIndex((_, index) => !completed(index));
  function updateGuided() {
    finish.replaceChildren();
    const count = unit.lessons.filter((_, index) => completed(index)).length;
    add(finish, 'p', count + ' of ' + unit.lessons.length + ' guided questions complete.');
    if (count === unit.lessons.length) {
      locked.hidden = true;
      assessmentLink ??= link(actions, 'Independent assessment', route + '/assess', 'button');
      link(finish, 'Start independent assessment', route + (sequence ? '/assess-next' : '/assess'), 'button');
    } else if (sequence && completed(nextLesson)) {
      const next = route + '/learn-next';
      const button = link(finish, 'Next lesson', next, 'button');
      if (location.hash === next) button.onclick = event => { event.preventDefault(); render(); };
    }
  }
  for (const [index, lesson] of unit.lessons.entries()) {
    if (sequence && index !== nextLesson) continue;
    const card = add(main, 'article', undefined, 'panel lesson-section');
    const heading = add(card, 'h2', lesson.title);
    heading.id = 'classroom-lesson-' + index;
    heading.tabIndex = -1;
    const steps = add(card, 'ol');
    lesson.steps.forEach(step => add(steps, 'li', step));
    listen(card, 'Read the teaching steps', lesson.steps);
    const state = record.guided[index] ??= {};
    main.insertBefore(card, finish);
    showQuestion(card, lesson.practice, state, index, updateGuided, false);
  }
  updateGuided();
  readingText = [unit.title, ...(unit.passage ?? []), ...unit.lessons.flatMap(lesson => [lesson.title, ...lesson.steps])].join('. ');
}

const CLASSROOM_TOPIC_ROUTES = {
  'week15-expressions':['MATH','test-review'],
  'week15-class-review':['MATH','test-review'],
  'week15-math-vocab':['MATH','vocabulary'],
  'week15-biomes':['SCI','biomes'],
  'week15-biotic-abiotic':['SCI','factors'],
  'week15-aquatic-zones':['SCI','water'],
  'week15-egypt-project':['SS','egypt'],
  'week15-india':['SS','indus']
};

function renderClassroomProgress(main) {
  add(main, 'h1', 'This week’s progress');
  add(main, 'p', 'Guided practice and first-try assessment results on this device.');
  const latest = classroomProgress();
  for (const [subject, units] of Object.entries(CLASSROOM_WEEK)) {
    const group = add(main, 'section', undefined, 'panel');
    add(group, 'h2', SUBJECTS[subject].name);
    for (const unit of units) {
      const record = latest[subject + '/' + unit.id];
      const total = unit.lessons.length;
      const graded = Object.values(record?.assessment ?? {}).filter(entry => entry.done);
      const guided = Object.values(record?.guided ?? {}).filter(entry => entry.done).length;
      const correct = graded.filter(entry => entry.firstCorrect).length;
      link(group, unit.title, '#class/' + subject + '/' + unit.id);
      add(group, 'p', guided + ' of ' + total + ' guided complete. ' +
        (graded.length ? correct + ' correct on the first try across ' + graded.length + ' of ' + total + ' assessment questions.' : 'Assessment pending.'));
    }
  }
  link(main, 'Earlier practice records for this week', '#week-history', 'button secondary');
  link(main, 'Prior weeks', '#archive', 'button secondary');
}
