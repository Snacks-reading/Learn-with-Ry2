'use strict';

// Current classroom week: verified against the December 4 grade-six newsletter.
// Earlier week objects and stable question IDs remain intact for archive/progress use.
(function registerDecemberSevenWeek() {
  const question = (prompt, key, other, hint, ...work) => ({prompt, key, other, hint, work});
  const lesson = (title, steps, practice, assess) => ({title, steps, practice, assess});
  const skill = (id, label, section, variants) => ({
    id,
    label,
    section,
    variants: variants.map(([prompt, answer, wrong, why]) => [prompt, [answer, ...wrong].join('|'), why])
  });

  DECEMBER_WEEK.id = '2026-12-07';
  DECEMBER_WEEK.dates = 'December 7–11';
  DECEMBER_WEEK.subjects = {
    ELA: {title: 'Unit Two test and weekly spiral', detail: 'Essay and study guide Monday · Unit Two test Tuesday', topics: ['week16-ela-unit2']},
    MATH: {title: 'One-step equations', detail: 'Addition and subtraction equations quiz Thursday', topics: ['week16-equations']},
    SCI: {title: 'Biomes vocabulary and test preparation', detail: 'Vocabulary quiz Thursday · Study guide due Friday', topics: ['week16-biomes-review']},
    SS: {title: 'Ancient India', detail: 'Continue the unit and prepare for the test before winter break', topics: ['week15-india']},
    THEATER: {title: 'Theatre', detail: 'Continue the currently assigned classroom work', topics: ['week16-theatre-hold']}
  };
  DECEMBER_WEEK.datesToKnow = [
    ['Monday, December 7', 'Late start · Homeroom begins at 8:35 a.m. Central'],
    ['Monday, December 7 · end of class', 'ELA · Explanatory essay due', '#study/ELA/week16-ela-unit2'],
    ['Monday, December 7', 'ELA · Unit Two study guide due; weekly spiral assigned', '#study/ELA/week16-ela-unit2'],
    ['Tuesday, December 8', 'ELA · Unit Two test', '#check/week16-ela-unit2'],
    ['Thursday, December 10', 'Math · Addition and subtraction equations quiz', '#check/week16-equations'],
    ['Thursday, December 10', 'Science · Biome vocabulary quiz over 22 StudyMate terms', '#check/week16-biomes-review'],
    ['Friday, December 11', 'ELA · Weekly spiral due; Science · Biomes study guide due', '#practice'],
    ['Tuesday, December 15', 'Science · Biomes test', '#check/week16-biomes-review'],
    ['Before winter break · date not posted in the newsletter', 'Social Studies · First Ancient India unit test', '#study/SS/week15-india']
  ];

  Object.assign(WEEK_TOPICS, {
    'week16-ela-unit2': {
      title: 'Unit Two test preparation',
      sourceScope: 'Newsletter-verified skills: inference, figurative language, word meaning in context, explanatory writing, and a written spiral response. The assigned article and study guide were not recovered in this check, so the examples are original parallel practice.',
      readings: [],
      sections: [
        ['inference', 'Make an inference from several clues', 'An inference combines details from a text with what you already know. Name the clues first, then state the conclusion they support. Strong answers do not go beyond the evidence.', 'If a parent watches every game but struggles to understand why a child prefers a different sport, the details support an inference about a difference in experience or perspective.'],
        ['figurative', 'Interpret figurative language in context', 'A simile uses like or as. A metaphor compares directly. Personification gives human action to something nonhuman. Explain what the comparison suggests in that scene instead of only naming the device.', '“The silence built a wall between them” is a metaphor suggesting that the characters’ lack of communication separates them.'],
        ['context', 'Determine a word’s meaning in context', 'Read the sentence before and after the word. Look for a definition, example, contrast, cause, or result. Substitute your meaning and check that the sentence still makes sense.', 'If two people “reconcile” after they listen, apologize, and begin speaking again, reconcile means restore a friendly relationship.'],
        ['writing', 'Write an explanatory response', 'Answer the prompt with a focused claim. Use a specific detail from the named text and explain how it proves the claim. A written spiral response needs both evidence and reasoning.', 'Claim: Honest conversation narrows a generational divide. Evidence identifies what a character says or does. Commentary explains how that moment changes understanding.']
      ],
      practice: ['Open Unit Two skill practice', '#check/week16-ela-unit2']
    },
    'week16-equations': {
      title: 'One-step addition and subtraction equations',
      sourceScope: 'Newsletter-verified Grade 6 scope: solve one-step equations with whole and rational numbers by using inverse operations; quiz on addition and subtraction equations.',
      readings: [],
      sections: [
        ['meaning', 'Understand what an equation says', 'An equation states that two expressions have the same value. A solution is a value that makes the equation true. The goal is to isolate the variable while keeping both sides balanced.', 'For x + 7 = 19, the solution is 12 because 12 + 7 equals 19.'],
        ['inverse', 'Use an inverse operation', 'Addition and subtraction undo each other. Perform the same operation on both sides. Write the new equation, then check the result in the original.', 'For n − 4.5 = 8.2, add 4.5 to both sides: n = 12.7. Check: 12.7 − 4.5 = 8.2.'],
        ['rational', 'Solve with fractions and decimals', 'Keep place values aligned for decimals. For fractions, use equivalent fractions when needed. A negative number can be a valid solution.', 'For y + 3/4 = 1 1/2, subtract 3/4: y = 3/4.'],
        ['model', 'Write an equation from a situation', 'Choose a variable for the unknown. Translate the relationship before calculating. State the solution with its unit and check it against the situation.', 'A balance was $18.40 after a $6.75 deposit. If b + 6.75 = 18.40, then b = $11.65.']
      ],
      practice: ['Open equations practice', '#check/week16-equations']
    },
    'week16-biomes-review': {
      title: 'Biomes vocabulary and systems review',
      sourceScope: 'Newsletter-verified quiz over the 22 StudyMate terms and a Biomes test on December 15. Definitions and applications use the previously recovered Chapter 4 and StudyMate materials.',
      readings: [
        ['Chapter 4 · The Earth’s Ecosystems', null, 'Review land biomes, marine ecosystems, freshwater ecosystems, maps, climographs, salinity, sunlight and water movement.'],
        ['StudyMate · Unit 6 biome vocabulary', null, 'Recall all 22 assigned terms by definition, example and non-example.']
      ],
      sections: WEEK_TOPICS['week15-biomes'].sections,
      cards: WEEK_TOPICS['week15-biomes'].cards,
      practice: ['Open biome vocabulary and systems practice', '#check/week16-biomes-review']
    },
    'week16-theatre-hold': {
      title: 'Current Theatre rehearsal',
      sourceScope: 'No new Theatre direction was present in the December 4 grade-six newsletter, and the signed-in course could not be reopened during this check.',
      readings: [],
      sections: WEEK_TOPICS['week15-india'].sections.slice(0, 0),
      practice: ['Return to this week', '#week']
    }
  });

  const elaSkills = [
    skill('w16-ela-infer', 'Support an inference', 'inference', [
      ['A father studies soccer rules before his son’s match and later asks why a play mattered. What is best supported?', 'He is trying to understand his son’s interest.', ['He plans to stop attending games.','He already knows every rule.','The son dislikes both sports.'], 'His studying and question both show an effort to understand.'],
      ['Two characters disagree, but each repeats the other’s point before responding. What can you infer?', 'They are beginning to listen carefully.', ['They have ended the conversation.','They agree about every detail.','They are avoiding the topic.'], 'Restating another person’s idea is evidence of attentive listening.'],
      ['A son invites his father to another match after they argued about sports. What is best supported?', 'He still wants to share the experience with his father.', ['He has decided to stop playing.','He believes the argument solved every problem.','He wants his father to leave early.'], 'The invitation is evidence that the son wants continued connection.']
    ]),
    skill('w16-ela-figurative', 'Explain figurative language', 'figurative', [
      ['What does “The old argument was a knot between them” suggest?', 'The disagreement was difficult to untangle.', ['They were tying a rope.','The argument was very quiet.','They had forgotten the disagreement.'], 'A knot is hard to separate, so the metaphor emphasizes difficulty.'],
      ['“Understanding dawned on her” uses figurative language to show what?', 'She began to understand.', ['The sun physically entered the room.','She became more confused.','Morning ended suddenly.'], 'Dawn suggests the beginning of light, compared with the beginning of understanding.'],
      ['What does “His words opened a door” suggest in a conversation?', 'What he said created a new chance to communicate.', ['He repaired a wooden door.','He ended every discussion.','He spoke too quietly to hear.'], 'An open door represents a new opportunity.']
    ]),
    skill('w16-ela-context', 'Use context to define a word', 'context', [
      ['They were estranged for months, but a long conversation helped them become close again. What does estranged mean?', 'No longer close or friendly', ['Very athletic','Eager to celebrate','Exactly alike'], 'The contrast with becoming close again reveals the meaning.'],
      ['His dismissive shrug made her feel that her concern did not matter. What does dismissive mean?', 'Showing that something is unimportant', ['Carefully explained','Full of praise','Unable to move'], 'The result—feeling that the concern did not matter—is the clue.'],
      ['Their views diverged: one wanted tradition, while the other wanted change. What does diverged mean?', 'Moved in different directions', ['Became identical','Were hidden from view','Ended without discussion'], 'The contrasting positions show that the views separated.']
    ]),
    skill('w16-ela-write', 'Connect evidence and explanation', 'writing', [
      ['Which sentence is commentary rather than evidence?', 'By asking a sincere question, the father shows that he values his son’s experience.', ['The father asks why the final play mattered.','The article is about a father and son.','The final play occurs near the end.'], 'Commentary explains what a detail demonstrates.'],
      ['Which response structure is strongest?', 'Claim, specific text evidence, and explanation of how the evidence supports the claim', ['Opinion only','Two quotations with no explanation','Summary with no answer to the prompt'], 'An explanatory response must connect evidence to the answer.'],
      ['Which sentence best explains evidence that two characters finally listen to each other?', 'Their willingness to restate each other’s ideas shows that they are replacing assumptions with understanding.', ['They talk near the end of the text.','The conversation contains several sentences.','Both characters are in the same scene.'], 'The answer interprets what the action demonstrates.']
    ])
  ];

  const mathSkills = [
    skill('w16-math-add', 'Solve addition equations', 'inverse', [
      ['Solve x + 13 = 28.', '15', ['41','-15','2'], 'Subtract 13 from both sides and check 15 + 13 = 28.'],
      ['Solve a + 4.75 = 12.3.', '7.55', ['17.05','8.45','6.55'], 'Align the decimals and subtract 4.75 from 12.30.'],
      ['Solve b + 2.6 = -1.9.', '-4.5', ['4.5','0.7','-0.7'], 'Subtract 2.6 from both sides: -1.9 - 2.6 = -4.5.']
    ]),
    skill('w16-math-sub', 'Solve subtraction equations', 'inverse', [
      ['Solve n − 9 = 16.', '25', ['7','-25','144'], 'Add 9 to both sides and check 25 − 9 = 16.'],
      ['Solve p − 2.8 = -1.1.', '1.7', ['-3.9','-1.7','3.9'], 'Add 2.8 to both sides: -1.1 + 2.8 = 1.7.'],
      ['Solve q − 5.25 = 3.6.', '8.85', ['1.65','-8.85','9.15'], 'Add 5.25 to both sides and align decimal places.']
    ]),
    skill('w16-math-rational', 'Solve rational-number equations', 'rational', [
      ['Solve y + 2/3 = 5/6.', '1/6', ['7/6','1/3','3/6'], 'Rewrite 2/3 as 4/6, then subtract.'],
      ['Solve z − 1 1/4 = 2 1/2.', '3 3/4', ['1 1/4','3 1/4','1 3/4'], 'Add 1 1/4 to both sides.'],
      ['Solve r + 5/8 = 1 1/4.', '5/8', ['15/8','3/8','1 7/8'], 'Rewrite 1 1/4 as 10/8, then subtract 5/8.']
    ]),
    skill('w16-math-model', 'Model and check a situation', 'model', [
      ['After spending $7.25, Maya has $18.50. Which equation represents her starting amount s?', 's − 7.25 = 18.50', ['s + 7.25 = 18.50','18.50 − s = 7.25','7.25 − s = 18.50'], 'The starting amount is reduced by the spending.'],
      ['A temperature rose 6.5 degrees to 12 degrees. What was the starting temperature?', '5.5 degrees', ['18.5 degrees','-5.5 degrees','6.5 degrees'], 'Use t + 6.5 = 12 and subtract 6.5.'],
      ['A tank lost 3.75 liters and now holds 8.5 liters. How much did it hold before?', '12.25 liters', ['4.75 liters','11.25 liters','5.25 liters'], 'Use v - 3.75 = 8.5 and add 3.75.']
    ])
  ];

  const scienceSkills = WEEK_SKILLS['week15-biomes'].map((item, index) => ({
    ...item,
    id: 'w16-sci-' + index + '-' + item.id
  }));

  function register(topicId, skills) {
    if (!QUIZ_TOPICS.includes(topicId)) QUIZ_TOPICS.push(topicId);
    WEEK_SKILLS[topicId] = skills;
    WEEK_GUIDED[topicId] = [skills[0].id, ...skills[0].variants[0]];
    WEEK_RECALL[topicId] = Array.from({length: 5}, (_, index) => {
      const item = skills[index % skills.length];
      return [item.id, ...item.variants[index % item.variants.length]];
    });
  }
  register('week16-ela-unit2', elaSkills);
  register('week16-equations', mathSkills);
  register('week16-biomes-review', scienceSkills);
  WEEK_WRITING['week16-ela-unit2'] = {
    prompt: 'Using the named text supplied by your teacher, explain how one character begins to understand another person’s perspective. Include a specific detail and explain what it shows.',
    review: 'Check for a focused claim, an accurate detail from the assigned text, and reasoning that connects the detail to perspective. Do not replace the named text with the parallel practice examples.'
  };
  WEEK_WRITING['week16-equations'] = {
    prompt: 'Write a one-step equation for this situation and solve it: After a withdrawal of $8.60, an account has $23.45. Explain how your inverse operation keeps the equation balanced.',
    review: 'A correct response uses b − 8.60 = 23.45, adds 8.60 to both sides, gives b = 32.05, and checks the original equation.'
  };

  CLASSROOM_WEEK.ELA = [{
    id: 'unit-two',
    title: 'Unit Two · Inference, language and written explanation',
    lessons: [
      lesson('Build a supported inference',
        ['Collect at least two relevant details.', 'State what those details suggest together.', 'Check that your conclusion does not claim more than the text supports.'],
        question('A parent begins learning the rules of a child’s favorite sport and asks thoughtful questions. What is best supported?', 'The parent is trying to understand the child’s perspective.', ['The parent wants the child to quit.','The parent has always preferred that sport.'], 'Use both actions as evidence.'),
        question('Which answer uses evidence correctly?', 'The repeated questions show that the speaker is curious and willing to learn.', ['The speaker is definitely the best parent.','The story is interesting.'], 'Choose a conclusion tied directly to a detail.')),
      lesson('Interpret figurative language',
        ['Identify the two things being compared.', 'Decide what quality the comparison emphasizes.', 'Explain how that meaning fits the scene.'],
        question('“Their disagreement became a wall.” What does the metaphor suggest?', 'The disagreement separated them.', ['They built a real wall.','They agreed immediately.'], 'Think about what a wall does between people.'),
        question('Why is naming “metaphor” alone incomplete?', 'The response must also explain what the comparison means in context.', ['Every metaphor has the same meaning.','Figurative language cannot affect tone.'], 'The test skill is interpretation, not only identification.')),
      lesson('Use context and write an explanation',
        ['Look for nearby definitions, contrasts, examples, causes and results.', 'Write a claim that answers the prompt.', 'Use a specific detail from the assigned text, then explain how it proves the claim.'],
        question('After months of silence, the conversation reconciled them. What does reconciled mean?', 'Restored a friendly relationship', ['Made them compete','Kept them apart'], 'The contrast with months of silence is the clue.'),
        question('Which part tells why the evidence matters?', 'Commentary or reasoning', ['The title only','A repeated quotation with no explanation'], 'Reasoning connects the detail to the claim.'))
    ]
  }];

  CLASSROOM_WEEK.MATH = [{
    id: 'equations',
    title: 'One-step addition and subtraction equations',
    lessons: [
      lesson('Keep both sides balanced',
        ['Read the equal sign as “has the same value as.”', 'Use the inverse operation on both sides.', 'Substitute the solution into the original equation to check.'],
        question('Solve x + 8 = 21.', '13', [], 'Subtract 8 from both sides.', 'x + 8 − 8 = 21 − 8.', 'The check is 13 + 8 = 21.'),
        question('Solve n − 6 = 14.', '20', [], 'Add 6 to both sides.', 'n − 6 + 6 = 14 + 6.', 'The check is 20 − 6 = 14.')),
      lesson('Solve with decimals and fractions',
        ['Align decimal place values before adding or subtracting.', 'Use equivalent fractions with a common denominator.', 'A negative or fractional value can be a valid solution.'],
        question('Solve a + 3.65 = 10.2.', '6.55', [], 'Write 10.20 before subtracting.', '10.20 − 3.65 = 6.55.'),
        question('Solve y − 3/4 = 1/2.', '1 1/4', [], 'Add 3/4 to both sides.', '1/2 + 3/4 = 2/4 + 3/4 = 5/4.')),
      lesson('Model a word problem',
        ['Name the unknown and its unit.', 'Translate the change into addition or subtraction.', 'Solve, label the answer, and check it in the situation.'],
        question('A balance increased by $4.50 to $17.25. Which equation fits the original balance b?', 'b + 4.50 = 17.25', ['b − 4.50 = 17.25','17.25 + 4.50 = b'], 'The original amount increased.'),
        question('Solve that equation for b.', '12.75', [], 'Subtract the increase from the final balance.', '17.25 − 4.50 = 12.75.'))
    ]
  }];

  const existingBiomeUnit = CLASSROOM_WEEK.SCI.find(unit => unit.id === 'biomes');
  const existingVocabularyUnit = CLASSROOM_WEEK.SCI.find(unit => unit.id === 'vocabulary');
  const existingWaterUnit = CLASSROOM_WEEK.SCI.find(unit => unit.id === 'water');
  CLASSROOM_WEEK.SCI = [existingVocabularyUnit, existingBiomeUnit, existingWaterUnit].filter(Boolean);
  CLASSROOM_WEEK.SS = CLASSROOM_WEEK.SS.filter(unit => unit.id === 'indus' || unit.id === 'caste');

  const priorTheatre = CLASSROOM_WEEK.THEATER;
  CLASSROOM_WEEK.THEATER = priorTheatre;

  // The source review is administrative and intentionally appears only on the source page.
  appendCurrentSourceReview = function appendDecemberSevenSourceReview(main) {
    const section = add(main, 'section', undefined, 'panel');
    add(section, 'h2', 'December 7–11 source coverage');
    link(section, 'Read the source coverage record', 'rebuild/DECEMBER-07-SOURCES.md');
    const notes = [
      ['ELA', 'The December 4 newsletter confirms the essay, study guide, Unit Two test, assigned article title, skill focus and weekly spiral. The Schoology study guide, assigned article, spiral questions and test were not opened because the WCS session redirected to ClassLink.'],
      ['Math', 'The newsletter confirms one-step equations with whole and rational numbers, inverse operations, and a Thursday quiz on addition and subtraction equations. Exact Schoology worksheets and publisher exercises remain unavailable.'],
      ['Science', 'The newsletter confirms the 22-term StudyMate quiz, study-guide deadline and Biomes test date. The 22 terms, Chapter 4 biome teaching and systems practice were previously recovered; the new study-guide questions were not available.'],
      ['Social Studies', 'The newsletter confirms continued Ancient India study and a first unit test before winter break, but gives no exact test date. Previously recovered India teaching remains current; unrecovered webquest links and map images are still gaps.'],
      ['Theatre', 'No Theatre update appears in the grade-six newsletter. The signed-in course could not be reopened, so the prior rehearsal material remains available but is not claimed as a newly verified assignment.']
    ];
    for (const [subject, note] of notes) {
      const row = add(section, 'section', undefined, 'source-row');
      add(row, 'h3', subject);
      add(row, 'p', note);
    }
  };
})();
