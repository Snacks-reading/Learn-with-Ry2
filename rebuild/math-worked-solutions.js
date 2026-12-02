'use strict';

const mathWorkedSteps = new Map();

function setMathSteps(topic, entries) {
  for (const [id, variants] of Object.entries(entries)) {
    const skill = WEEK_SKILLS[topic].find(item => item.id === id);
    variants.forEach((steps, i) => mathWorkedSteps.set(skill.variants[i][0], steps.split('|')));
  }
}

setMathSteps('week15-expressions', {
  orders:[
    'Evaluate the parentheses: 7 − 5 = 2.|Evaluate the power: 4² = 16.|Multiply before adding: 16 + 3 × 2 = 16 + 6 = 22.',
    'Find the power: 6² = 36.|Multiply: 3 × 5 = 15.|Subtract: 36 − 15 = 21.',
    'Inside the bars, 6 − 14 = −8.|The distance of −8 from zero is 8.|Work left to right: 20 − 8 + 2 = 12 + 2 = 14.',
    'Find 6 − 4 = 2 and 2³ = 8.|Multiply 5 × 2 = 10.|Add 8 + 10 = 18.'
  ],
  labels:[
    'Separate the terms: 9t², 2t and 7.|Look at the term with t². Its multiplier is 9.|Seven has no variable, so 7 is the constant.',
    'Identify each variable and its exponent.|Both 4x² and 9x² contain x to the second power.|The coefficients may differ. x and x² are unlike terms.',
    'Split at the addition and subtraction outside grouping.|The signed terms are 6a², −4b and 15.|Count them: three terms.',
    'Separate 5m and 12.|Five multiplies m, so it is a coefficient.|Twelve has no variable, so it is the constant.'
  ],
  translate:[
    'Write four times k as 4k.|“Seven less than” means subtract 7 from that amount.|The expression is 4k − 7.',
    'Write half of z as z ÷ 2.|Add 9 after taking half.|The expression is z ÷ 2 + 9.',
    'Write the sum as r + 8.|Keep that sum together in parentheses.|Multiply the entire sum by 3: 3(r + 8).',
    'Write five times w as 5w.|Take two away from that product.|The expression is 5w − 2.'
  ],
  substitute:[
    'Use triangle area = base × height ÷ 2.|Calculate 7.5 × 4 = 30.|Divide by 2: 30 ÷ 2 = 15 cm².',
    'Find both sales amounts: 9 × $1.50 = $13.50 and 8 × $2.25 = $18.00.|Add them: $13.50 + $18.00 = $31.50.|Subtract the fee: $31.50 − $7.00 = $24.50.',
    'Replace p with 4 and q with 9: 5(4) + 2(9).|Multiply: 20 + 18.|Add to get 38.',
    'Multiply the base by the height: 5.5 × 6 = 33.|Take half for a triangle: 33 ÷ 2 = 16.5 m².'
  ],
  schedule:[
    'List multiples of 8: 8, 16, 24, 32, 40, 48, 56.|List multiples of 14: 14, 28, 42, 56.|The first shared time is 56 seconds.',
    'List multiples of 6 up to 30: 6, 12, 18, 24, 30.|List multiples of 15: 15, 30.|The first shared day is day 30.',
    'Use the least common multiple: 10 = 2 × 5 and 16 = 2⁴, so 2⁴ × 5 = 80.|Split 80 minutes into 1 hour and 20 minutes.|Add to 2:15 to get 3:35.',
    'List multiples of 9: 9, 18, 27, 36, 45.|List multiples of 15: 15, 30, 45.|The first shared time is 45 minutes.'
  ],
  factor:[
    'The GCF of 24 and 36 is 12.|Divide both terms by 12: 24y ÷ 12 = 2y and 36 ÷ 12 = 3.|Write 12(2y + 3). Distribute to check it.',
    'Find the largest number that divides 42, 30 and 18 evenly.|They all divide by 6. The GCF of 30 and 18 is already 6, so no larger number can divide all three.|Make 6 kits with 7 ribbons, 5 tags and 3 clips in each.',
    'The GCF of 35 and 49 is 7.|Divide each term by 7: 35a ÷ 7 = 5a and 49 ÷ 7 = 7.|Write 7(5a + 7).',
    'The GCF of 27 and 45 is 9.|Divide both terms: 27m ÷ 9 = 3m and 45 ÷ 9 = 5.|Write 9(3m + 5). A factor of 3 gives an equivalent form, but 3 is smaller than the GCF.'
  ],
  equivalence:[
    'Distribute 5 to x and 2: 5x + 10 + 2x − 4.|Combine x terms: 5x + 2x = 7x.|Combine constants: 10 − 4 = 6. The result is 7x + 6.',
    'Substitute m = 0 in both expressions.|3(0) + 5 = 5, while 4(0) + 3 = 3.|The values differ, so agreement at m = 2 does not prove equivalence.',
    'Combine x² terms: 3x² + 2x² = 5x².|Combine x terms: 4x − x = 3x.|Combine constants: 6 + 1 = 7. The result is 5x² + 3x + 7.',
    'Distribute: 7(2 + q) = 14 + 7q.|Subtract 3q: 7q − 3q = 4q.|The result is 14 + 4q.'
  ],
  properties:[
    'Read the numbers in order: 8, 5, 2 on both sides.|Compare the parentheses: the left groups 8 and 5, the right groups 5 and 2.|A change in grouping is the associative property.',
    'Look for a multiplication that leaves the original number unchanged.|19 × 1 = 19.|Multiplying by 1 is the multiplicative identity. Adding 0 is the additive identity.',
    'Compare the order: 12 comes first on the left and 8 comes first on the right.|Both sums equal 20.|A change in order is the commutative property.',
    'Multiply 6 by each part of (4 + y).|6 × 4 = 24, and 6 × y = 6y.|6(4 + y) = 24 + 6y shows distribution.'
  ],
  decimal:[
    'Multiply both numbers by 10 so the divisor is whole: 6.24 ÷ 0.3 = 62.4 ÷ 3.|Divide: 62.4 ÷ 3 = 20.8.|Check: 20.8 × 0.3 = 6.24.',
    'Line up the decimal points: 51.70 − 3.86.|Subtract 3.00 to get 48.70, then subtract 0.80 to get 47.90.|Subtract the remaining 0.06 to get 47.84.',
    'Break 12 into 10 + 2.|8.04 × 10 = 80.40 and 8.04 × 2 = 16.08.|Add 80.40 + 16.08 = 96.48.',
    'Multiply both numbers by 10: 5.46 ÷ 0.7 = 54.6 ÷ 7.|Divide: 54.6 ÷ 7 = 7.8.|Check: 7.8 × 0.7 = 5.46.'
  ],
  matches:[
    'Distribute: 4(z + 5) = 4z + 20.|20 + 4z is the same sum in a different order.|z + z + z + z + 20 combines to 4z + 20 as well.',
    'Two items at x dollars cost 2x.|With the drink, one trip costs 2x + 4.|Repeat the entire trip cost three times: 3(2x + 4).',
    'Simplify the references to 10p + 6, 8p and 12p + 1.|Compare the coefficient and constant of each choice.|None of the references has both the coefficient 6 and the constant 6, so 6p + 6 has no match.',
    'One visit costs 3n + 5.|Two visits cost 2(3n + 5).|Distribute to get 6n + 10. Both forms represent the same total.'
  ],
  percent:[
    'Convert 2.5% to 2.5 ÷ 100 = 0.025.|Multiply 0.025 × 80 = 2.',
    'Convert 36% to 36 ÷ 100 = 0.36.|Multiply 0.36 × 25 = 9.',
    'Convert 1.6% to 1.6 ÷ 100 = 0.016.|Multiply 0.016 × 500 = 8.',
    'Convert 4.2% to 4.2 ÷ 100 = 0.042.|Multiply 0.042 × 50 = 2.1.'
  ]
});

setMathSteps('week15-class-review', {
  'write-power':[
    'Identify the repeated factor: 2/9.|Count three copies. Put 3 in the exponent and keep the fraction together: (2/9)³.',
    'The repeated factor is 3/8.|Four copies make (3/8)⁴. The exponent goes outside the parentheses.',
    'Put 5/7 in parentheses so both the numerator and denominator are part of the base.|Two copies make (5/7)².',
    'The repeated factor is 4/11.|Write three copies as (4/11)³.'
  ],
  'multiple-powers':[
    'Expand 4³ as 4 × 4 × 4.|4 × 4 = 16, and 16 × 4 = 64.|Mark the expanded product and 64. The product 4 × 3 is 12, and 3⁴ is 81.',
    'Expand (2/5)² as (2/5)(2/5).|Multiply the numerators and denominators: (2 × 2)/(5 × 5) = 4/25.|Mark the repeated product and 4/25.',
    'Expand 3⁴ as 3 × 3 × 3 × 3.|Group the factors as 9 × 9 = 81.|Mark both forms. The product 3 × 4 is 12, and 4³ is 64.',
    'Expand (3/7)² as (3/7)(3/7).|Multiply both parts: (3 × 3)/(7 × 7) = 9/49.|Mark the repeated product and 9/49.'
  ],
  'fraction-sub':[
    'Substitute x = 3/4: 9 ÷ (3/4).|Multiply by the reciprocal: 9 × 4/3 = 36/3.|Divide: 36/3 = 12.',
    'Square the fraction: (1/2)² = 1/4.|Evaluate the group: 4 × 3 − 2 = 12 − 2 = 10.|Add: 10 + 1/4 = 10.25.',
    'Write 1 1/2 as 1.5 and substitute: 10(1.5) + 3.|Multiply first: 15 + 3.|Add to get 18.',
    'Substitute n = 2/3: 6 ÷ (2/3).|Multiply by the reciprocal: 6 × 3/2 = 18/2.|Divide to get 9.'
  ],
  cost:[
    'Multiply quantity by price: 16 × $1.25 = $20 and 6 × $2.50 = $15.|Add revenue: $20 + $15 = $35.|Subtract the $9 fee: $35 − $9 = $26.',
    'Model cards as 7(2.50) and pens as 4(1.25).|Add those sales amounts and subtract the fee.|Write 7(2.50) + 4(1.25) − 6.',
    'Find each product: 8 × $3.25 = $26 and 12 × $0.75 = $9.|Add revenue: $26 + $9 = $35.|Subtract the fee: $35 − $10 = $25.',
    'Find each product: 20 × $1.40 = $28 and 8 × $2.25 = $18.|Add revenue: $28 + $18 = $46.|Subtract the fee: $46 − $11 = $35.'
  ],
  groups:[
    'The GCF of 35, 21 and 14 is 7, so there are 7 kits.|The question asks for revenue, so multiply the number of kits by the price.|7 × $6 = $42.',
    'List multiples of 9: 9, 18, 27, 36, 45.|List multiples of 15: 15, 30, 45.|Add the first shared interval to the start: 2:20 + 45 minutes = 3:05.',
    'The GCF of 28, 42 and 56 is 14, so make 14 bundles.|Divide each item count by 14: 28 ÷ 14 = 2, 42 ÷ 14 = 3, and 56 ÷ 14 = 4.|Each bundle has 2 clips, 3 cards and 4 labels.',
    'Find the first common multiple: 6 × 4 = 24, 8 × 3 = 24 and 12 × 2 = 24.|The only earlier positive multiple of 12 is 12, which is not a multiple of 8.|All three repeat together after 24 minutes.'
  ],
  expand:[
    'Rewrite 48 as 50 − 2.|Distribute 7 to both numbers: 7 × 50 − 7 × 2.|Subtract 350 − 14 = 336.',
    'Multiply 9 by 8 to get 72.|Multiply 9 by s to get 9s.|Add the products: 72 + 9s.',
    'Rewrite $2.95 as $3 − $0.05.|Six packs cost 6 × $3 − 6 × $0.05 = $18 − $0.30 = $17.70.|Subtract the cost from $20: $2.30 remains.',
    'Rewrite 39 as 40 − 1.|Distribute: 6 × 40 − 6 × 1 = 240 − 6.|Subtract to get 234.'
  ],
  'factor-variable':[
    'Choose the GCF of 42 and 56: 14.|Divide 42x by 14 to get 3x and 56 by 14 to get 4.|Write 14(3x + 4). A factor of 7 is common but smaller than the GCF.',
    'Choose the GCF of 32 and 24: 8.|Divide 32a by 8 to get 4a and −24 by 8 to get −3.|Write 8(4a − 3). Keep the subtraction sign.',
    'Choose the GCF of 27 and 45: 9.|Divide both terms: 27b ÷ 9 = 3b, and 45 ÷ 9 = 5.|Write 9(3b + 5).',
    'Choose the GCF of 18 and 12: 6.|Divide each term by 6 to get 3n and 2.|Write 6(3n + 2).'
  ],
  'equivalent-sets':[
    'Expand the target: 5(z + 2) = 5z + 10.|10 + 5z reorders the same terms. The five separate z terms also combine to 5z.|Keep those two choices. 5z + 2 has the wrong constant, and 10z + 5 has the wrong coefficient and constant.',
    'Use the target parts: 2x², 7x and −3.|The reordered form has all three. In the longer form, x² + x² = 2x² and 3x + 4x = 7x.|Keep both. The other choices change the variable terms or the sign of 3.',
    'Expand the target: 3(4 + 2m) = 12 + 6m.|The first correct form is already expanded. 6(m + 2) expands to 6m + 12.|Keep those two forms. Look for both coefficient 6 and constant 12.',
    'Expand 4(k − 2) to 4k − 8.|Combine 2k + 2k in −8 + 2k + 2k to get 4k − 8.|Keep both forms. 4(k − 8) gives 4k − 32 and 8 − 4k has opposite signs.'
  ],
  counterexample:[
    'Test n = 0: 3(0) + 8 = 8 and 5(0) + 4 = 4.|The values differ, so n = 0 is a counterexample.|At n = 2 both are 14, which only proves they agree at that input.',
    'Replace x with zero in both expressions.|4(0) − 7 = −7, while 7 − 4(0) = 7.|The expressions differ. Reversing subtraction can change the result.',
    'Distribute 3 across x and 5.|3(x + 5) = 3x + 15 at every value of x.|An agreement at just one value would not prove equivalence.',
    'Compare the values at the one tested input.|A match proves agreement at that input only.|To prove equivalence, use algebra that works for all inputs. A single different result disproves it.'
  ],
  'decimal-division':[
    'Multiply both by 10: 6.72 ÷ 0.4 = 67.2 ÷ 4.|Divide: 67.2 ÷ 4 = 16.8.',
    'Multiply both by 100: 0.72 ÷ 0.06 = 72 ÷ 6.|Divide: 72 ÷ 6 = 12.',
    'Multiply both by 10: 17.55 ÷ 0.3 = 175.5 ÷ 3.|Divide: 175.5 ÷ 3 = 58.5.',
    'Multiply both by 100: 9.36 ÷ 0.08 = 936 ÷ 8.|Divide: 936 ÷ 8 = 117.'
  ],
  'decimal-add':[
    'Align decimals: 5.7 = 5.700.|Add the fractional parts: 0.700 + 0.086 = 0.786.|Add the whole part 5 to get 5.786.',
    'Line up the places: 0.360 + 14.028.|Add 0.360 + 0.028 = 0.388.|Add the whole part 14 to get 14.388.',
    'Line up the decimal points: 3.046 + 11.490.|Add the whole parts to get 14. Add the fractional parts to get 0.536.|Combine them: 14.536.',
    'Write 5.17 as 5.170 to line up the places.|The whole parts add to 14, and 0.025 + 0.170 = 0.195.|Combine them: 14.195.'
  ],
  'decimal-sub':[
    'Write 32.4 as 32.40.|Subtract 5.00 to get 27.40.|Subtract 0.86 to get 26.54.',
    'Write 3.74 as 3.740.|Subtract 3.000 from 28.005 to get 25.005.|Subtract 0.740 to get 24.265.',
    'Write 19.06 as 19.060.|Subtract 0.700 to get 18.360.|Subtract the remaining 0.085 to get 18.275.',
    'Write 7.7 as 7.70.|Subtract 3.00 to get 4.70.|Subtract 0.89 to get 3.81.'
  ],
  'decimal-multiply':[
    'Break 13 into 10 + 3.|Calculate 6.4 × 10 = 64 and 6.4 × 3 = 19.2.|Add 64 + 19.2 = 83.2.',
    'Break 17 into 10 + 7.|Calculate 8.06 × 10 = 80.60 and 8.06 × 7 = 56.42.|Add 80.60 + 56.42 = 137.02.',
    'Break 16 into 10 + 6.|Calculate 5.04 × 10 = 50.40 and 5.04 × 6 = 30.24.|Add 50.40 + 30.24 = 80.64.',
    'Break 24 into 20 + 4.|Calculate 0.85 × 20 = 17 and 0.85 × 4 = 3.4.|Add 17 + 3.4 = 20.4.'
  ],
  percent:[
    'Convert 3.6% to 0.036.|Multiply 0.036 × 50 = 1.8.',
    'Convert 44% to 0.44.|Multiply 0.44 × 75 = 33.',
    'Convert 0.8% to 0.008.|Multiply 0.008 × 500 = 4.',
    'Convert 2.2% to 0.022.|Multiply 0.022 × 250 = 5.5.'
  ],
  'absolute-value':[
    'Inside the bars, 5 − 12 = −7.|The absolute value is 7.|Subtract: 26 − 7 = 19.',
    'Inside the bars, 13 − 2 = 11, so the absolute value is 11.|Multiply 3 × 8 = 24.|Subtract 24 − 11 = 13.',
    'Inside the bars, 8 − 14 = −6.|The absolute value is 6.|Add 4 + 6 = 10.',
    'Inside the bars, 4 − 15 = −11.|The absolute value is 11.|Subtract 30 − 11 = 19.'
  ],
  'select-three':[
    'Combine the target terms: 21m + 15m = 36m.|Check 3(12m) = 36m and 3(7m + 5m) = 3(12m) = 36m.|Select those three forms. The number 36 alone drops the variable.',
    'Combine the target terms: 18q + 24q = 42q.|Check 6(7q) = 42q and 6(3q + 4q) = 6(7q) = 42q.|Select those three forms. 18 is a constant in 18 + 24q.',
    'Combine the target terms: 17y + 23y = 40y.|Check 5(8y) = 40y and 2(9y + 11y) = 2(20y) = 40y.|Select those three forms. 8y alone has a different coefficient.',
    'Combine the target terms: 12a + 36a = 48a.|Check 4(12a) = 48a and 4(3a + 9a) = 4(12a) = 48a.|Select those three forms. The number 48 alone drops the variable.'
  ],
  'triangle-decimal':[
    'Use area = base × height ÷ 2.|5.6 × 9 = 50.4.|50.4 ÷ 2 = 25.2 square centimeters.',
    'Use area = base × height ÷ 2.|8.4 × 7 = 58.8.|58.8 ÷ 2 = 29.4 square meters.',
    'Use area = base × height ÷ 2.|3.5 × 12 = 42.|42 ÷ 2 = 21 square inches.',
    'Use area = base × height ÷ 2.|6.4 × 8 = 51.2.|51.2 ÷ 2 = 25.6 square centimeters.'
  ],
  'term-count':[
    'Split only at plus or minus signs outside grouping.|The parts are 5 ÷ 2, (3 × 4), −7 and 6 ÷ 3.|Count four terms. Division and multiplication do not split them.',
    'Keep 4(x − 7) together as one top-level term.|The parts are 3x², 4(x − 7), −x and 10.|Count four terms.',
    'Ignore the plus inside (3 + 5) when splitting.|The parts are 8 ÷ 3, −4 and (3 + 5) × 2.|Count three terms.',
    'Keep everything inside 2(4x − 7) together.|The parts are 2(4x − 7), 5x, −1 and 8 ÷ 4.|Count four terms.'
  ]
});

[
  [WEEK_GUIDED['week15-expressions'][1], 'Evaluate the parentheses: 6 − 4 = 2.|Evaluate the power: 2³ = 8.|Multiply 5 × 2 = 10, then add 8 + 10 = 18.'],
  [DECEMBER_GUIDED_REPAIR['week15-expressions'][0], 'Evaluate 8 − 5 = 3 and 3² = 9.|Multiply 4 × 3 = 12.|Add 9 + 12 = 21.'],
  [WEEK_GUIDED['week15-class-review'][1], 'Rewrite 29 as 30 − 1.|Multiply both terms by 8: 8 × 30 − 8 × 1.|That gives 240 − 8 = 232.'],
  ...[
    'Substitute p = 2/3: 12 ÷ (2/3).|Multiply by the reciprocal: 12 × 3/2 = 36/2.|Divide to get 18.',
    'Write 49 as 50 − 1.|Distribute: 9 × 50 − 9 × 1 = 450 − 9.|Subtract to get 441.',
    'Find the GCF of 24 and 36.|24 = 2³ × 3 and 36 = 2² × 3², so the common prime factors give 2² × 3 = 12.|Make 12 identical groups, each with 2 blue and 3 red tiles.',
    'Multiply both numbers by 100: 12.6 ÷ 0.07 = 1260 ÷ 7.|Divide: 1260 ÷ 7 = 180.',
    'Distribute in 6(r + 4): 6r + 24.|Distribute in 3(2r + 8): 6r + 24.|Those two match the target. The other choices expand to 6r + 144 or switch the coefficient and constant.'
  ].map((steps, i) => [WEEK_RECALL['week15-class-review'][i][1], steps])
].forEach(([prompt, steps]) => mathWorkedSteps.set(prompt, steps.split('|')));

function mathSolutionSteps(question) {
  const worked = mathWorkedSteps.get(question.prompt);
  if (worked) return worked;
  if (question.format?.type === 'matching') return question.format.prompts.map((clue, i) => clue + ' → ' + question.options[i] + '.');
  const term = question.options[question.answer];
  const vocabulary = WEEK_TOPICS['week15-math-vocab'].cards;
  const definition = vocabulary.find(([word]) => word.toLowerCase() === term.toLowerCase())?.[1];
  const clue = question.prompt.match(/^Which term describes (.+)\?$/)?.[1];
  if (clue && definition) return ['Focus on ' + clue + '.', 'Use the definition: ' + definition + '.', 'That makes the answer ' + term + '.'];
  if (question.skill.id === 'base-notation' || question.skill.id === 'placed-three') {
    return ['Look at where the number is printed in the expression.', question.rationale, 'That position identifies the answer: ' + term + '.'];
  }
  if (question.skill.id.startsWith('words-') || question.skill.id.startsWith('vocab-')) {
    const questionDefinition = vocabulary.find(([, meaning]) => meaning === term);
    const word = questionDefinition?.[0] ?? (definition ? term : question.rationale.split(' means ')[0]);
    const example = vocabularyGroups.flat().indexOf(word);
    const steps = [question.rationale];
    if (example >= 0) steps.push('Check the term in an example: ' + mathWordExamples[example] + '.');
    steps.push('Match that meaning or role to the answer: ' + term + '.');
    return steps;
  }
  return [question.rationale, 'Result: ' + term + '.'];
}

function mathResponseReview(question, value, raw) {
  if (value === question.answer) return [];
  const kind = question.format?.type;
  if (kind === 'matching') {
    return (raw ?? []).flatMap((choice, i) => choice === i ? [] : [
      'For “' + question.format.prompts[i] + ',” you matched ' + question.options[choice]
      + '. The clue fits ' + question.options[i] + '.'
    ]);
  }
  if (kind === 'select-all') {
    const selected = raw ?? [];
    const missing = question.options.slice(0, question.format.count).filter((_, i) => !selected.includes(i));
    const extra = selected.filter(i => i >= question.format.count).map(i => question.options[i]);
    return [
      ...(missing.length ? ['Equivalent forms you missed: ' + missing.join(' and ') + '.'] : []),
      ...(extra.length ? ['These choices have a different value or simplify to different terms: ' + extra.join(' and ') + '.'] : [])
    ];
  }
  const chosen = kind === 'blank' ? raw : question.options[value];
  return chosen === undefined ? [] : [
    'Your answer: ' + chosen + '.',
    'Compare it with the worked result, ' + question.options[question.answer] + ', and check the first step where your work differs.'
  ];
}
