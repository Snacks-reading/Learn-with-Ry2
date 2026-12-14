'use strict';
const bioExtra=[
 [
  "Climate vs weather",
  "Weather is what happens today; climate is the usual pattern of weather over many years. Land biomes are identified by climate and typical organisms.",
  "A town has a cold day in July, but usually has warm summers. What describes its long-term pattern?",
  "Climate",
  "Weather",
  "Biodiversity",
  "Salinity",
  "A single day is weather; climate is the long-term pattern."
 ],
 [
  "Terrestrial and aquatic",
  "Terrestrial biomes are land regions; aquatic biomes include freshwater and marine environments.",
  "Which pair names the two broad biome categories?",
  "Terrestrial and aquatic",
  "Polar and alpine",
  "Marsh and swamp",
  "Producers and consumers",
  "Terrestrial refers to land; aquatic refers to water."
 ],
 [
  "Biodiversity",
  "Biodiversity means the variety of living organisms. Tropical rainforests have the highest biodiversity among the seven land biomes.",
  "Which word means variety of life?",
  "Biodiversity",
  "Permafrost",
  "Salinity",
  "Precipitation",
  "Biodiversity measures how many kinds of organisms occur."
 ],
 [
  "Disperse",
  "To disperse means to spread or scatter. Wind can disperse seeds across a meadow.",
  "A plant's seeds are carried away in different directions by wind. What happened?",
  "They dispersed",
  "They immigrated as a herd",
  "They froze as permafrost",
  "They decomposed immediately",
  "Dispersal spreads organisms or seeds to other locations."
 ],
 [
  "Emigrate",
  "Emigrate means move OUT of a location to live elsewhere. Remember E for exit.",
  "A herd leaves its usual region to settle somewhere else. From its original location, what did it do?",
  "Emigrated",
  "Immigrated",
  "Photosynthesized",
  "Hibernated",
  "Emigration is movement out of the original place."
 ],
 [
  "Immigrate",
  "Immigrate means move INTO a new location to live. A group moving from A to B emigrates from A and immigrates to B.",
  "A population arrives to live in a new habitat. From the new habitat's perspective, what is this?",
  "Immigration",
  "Emigration",
  "Precipitation",
  "Decomposition",
  "Immigration is movement into the destination."
 ],
 [
  "Keystone species",
  "A keystone species is one on which many other organisms depend. Losing it can strongly change the ecosystem.",
  "One animal disappears and many other populations change drastically. What term best describes its role?",
  "Keystone species",
  "Abiotic factor",
  "Thermocline",
  "Climograph",
  "A keystone species has an especially important effect on its community."
 ],
 [
  "Adaptations",
  "An adaptation is an inherited feature or behavior that helps an organism survive in its environment; camouflage, mimicry, and migration are examples. Prey describes an organism eaten by another, not an adaptation by itself.",
  "Which is an example of an adaptation?",
  "A stick insect resembling a twig",
  "A rainfall measurement",
  "A prey animal simply being eaten",
  "A temperature graph",
  "Mimicry and camouflage can reduce detection; prey is a relationship."
 ],
 [
  "Desert organisms",
  "Sparse plants compete for scarce water. A cactus, a lizard and bacteria are living components; sand, heat and sunlight are nonliving.",
  "Which group contains only biotic desert factors?",
  "Cacti, lizards and bacteria",
  "Sand, cactus and air",
  "Sunlight, lizard and rock",
  "Soil minerals, sand and water",
  "All three organisms are living; the other groups include nonliving material."
 ],
 [
  "Desert nocturnal behavior",
  "Many desert animals rest during the heat of the day and emerge at night, reducing overheating and water loss.",
  "Why might a desert mouse feed after sunset?",
  "Cooler conditions help conserve water",
  "The desert becomes a rainforest",
  "The mouse needs saltwater",
  "The daytime sun is its only food",
  "Activity during cool nights can reduce water loss."
 ],
 [
  "Desert plant roots",
  "Some desert plants have shallow spreading roots to absorb brief rain; others have deep roots to reach groundwater. Fleshy stems store water, and waxy surfaces limit water loss.",
  "Which trait helps a cactus survive drought?",
  "Water-storing stem with a waxy surface",
  "Thin leaves that lose water rapidly",
  "Roots that must remain submerged",
  "No ability to store water",
  "Storage and low evaporation help survival between rains."
 ],
 [
  "Desert temperature pattern",
  "Many hot deserts cool sharply at night because dry air and sparse clouds allow heat to escape; deserts are defined by low rainfall, not always high heat.",
  "Why can a hot desert become chilly after sunset?",
  "Little cloud cover and moisture retain less heat",
  "The ocean freezes every night",
  "Rainfall always rises at night",
  "Plants stop all evaporation worldwide",
  "Clear, dry conditions allow strong nighttime cooling."
 ],
 [
  "Desert animal structures",
  "Large jackrabbit ears release body heat. Some kangaroo rats obtain water from food; some desert animals become dormant or burrow during dry periods.",
  "How do large jackrabbit ears help in a hot desert?",
  "They release excess body heat",
  "They collect seawater",
  "They keep all heat inside",
  "They store soil nutrients",
  "Blood moving through large ears helps dissipate heat."
 ],
 [
  "Grassland names and soil",
  "Temperate grasslands are called prairies, steppes or pampas. Rich grassland soils support farming; bison and prairie dogs are typical animals.",
  "Which region best fits rich soil, grasses, bison and prairie dogs?",
  "Temperate grassland",
  "Polar tundra",
  "Coral reef",
  "Tropical rainforest",
  "The prairie is a temperate grassland; its fertile soils are often farmed."
 ],
 [
  "Savanna herbivores",
  "Savanna grasses feed large grazing animals such as zebras and wildebeests. Deep roots survive dry periods; baobab trees can store water in their trunks. Open land supports predators such as cheetahs.",
  "Why can savannas support large herds of grazing animals?",
  "Abundant grasses provide food",
  "Every tree remains frozen",
  "The vegetation is entirely underwater",
  "No animals compete for resources",
  "Grass is food for herbivores; predators also depend on them."
 ],
 [
  "Savanna drought",
  "In the dry season, savanna grasses may turn brown, but deep roots can remain alive until rain returns. Baobabs store water in thick trunks.",
  "Which feature helps a baobab during the dry season?",
  "Water stored in its trunk",
  "Permanent ice in its roots",
  "Saltwater from ocean tides",
  "Leaves that require daily flooding",
  "Stored water helps plants endure seasonal drought."
 ],
 [
  "Tundra vegetation",
  "Cold, short summers restrict growth. Polar tundra has permafrost beneath a shallow seasonal thaw; moss, lichens and short plants survive. Caribou, musk oxen and wolves are examples.",
  "Which plant form is well adapted to polar tundra?",
  "Low-growing shallow-rooted plants",
  "Tall trees with deep roots",
  "Floating coral",
  "Tropical vines needing year-round heat",
  "Only shallow surface soil thaws during the short summer."
 ],
 [
  "Polar and alpine comparison",
  "Both tundras are cold and treeless. Polar tundra occurs at high latitudes; alpine tundra occurs above the tree line. Permafrost is characteristic of polar tundra and may also occur in alpine tundra; it is not a universal difference.",
  "Which distinction reliably separates the two tundra types?",
  "Polar is near the poles; alpine is at high elevation",
  "Alpine is tropical ocean water",
  "Polar is a warm grassland",
  "Only alpine has short summers",
  "Location is the dependable distinction; permafrost can occur in both."
 ],
 [
  "Permafrost",
  "Permafrost is ground that stays frozen for at least two consecutive years. In polar tundra a thin surface layer may thaw each summer.",
  "What is the name for the frozen layer beneath seasonally thawed soil?",
  "Permafrost",
  "Canopy",
  "Thermocline",
  "Littoral zone",
  "Permafrost persists beneath the active layer."
 ],
 [
  "Taiga animals and plants",
  "Taiga (coniferous or boreal forest) is a vast northern forest biome dominated by cone-bearing evergreen trees. Moose, lynx, wolves, porcupines and birds live there; animals may migrate or hibernate.",
  "Pine and spruce grow in a region with long cold winters. Which biome is it?",
  "Taiga",
  "Savanna",
  "Desert",
  "Polar tundra",
  "Cone-bearing trees with waxy needles are typical of taiga."
 ],
 [
  "Deciduous forest seasons",
  "Temperate deciduous forests have four seasons. Trees such as oak and maple drop leaves, conserving water when conditions are cold or dry. Ferns and flowers grow under the canopy.",
  "Which clue points to a temperate deciduous forest rather than taiga?",
  "Broadleaf trees shed leaves in autumn",
  "Pine trees keep needles all year",
  "Nearly no vegetation or rainfall",
  "Permanent ice below shallow soil",
  "Deciduous trees shed leaves seasonally."
 ],
 [
  "Rainforest canopy",
  "The canopy is the upper layer made by treetops. Most rainforest animals live there; vines climb trees to reach light, and little sunlight reaches the forest floor.",
  "Where do most rainforest animals live according to the chapter?",
  "Canopy",
  "Permafrost layer",
  "Oceanic zone",
  "Desert burrow",
  "The dense, sunlit treetops provide food and shelter."
 ],
 [
  "Treeless biome comparison",
  "Tundra, desert and temperate grassland have relatively few trees for different reasons: cold, lack of water, and drought/fire/grazing respectively.",
  "Which group is made of generally treeless or sparsely wooded land biomes?",
  "Tundra, desert, temperate grassland",
  "Taiga, rainforest, deciduous forest",
  "Taiga, grassland, rainforest",
  "Deciduous forest, savanna, taiga",
  "Cold, drought and disturbance limit trees in the first group."
 ],
 [
  "Ocean and freshwater",
  "Oceans cover about 71% of Earth's surface and contain most of Earth's water. About 3% of Earth's water is freshwater, including ice and groundwater; rivers, lakes and ponds are freshwater habitats.",
  "Which habitat is marine rather than freshwater?",
  "Open ocean",
  "Pond",
  "River",
  "Freshwater marsh",
  "Ocean water contains dissolved salts; freshwater habitats have much less salt."
 ],
 [
  "Sunlight and producers",
  "Sunlight supplies most aquatic surface food webs. Algae and other producers convert light to chemical energy by photosynthesis; consumers obtain that energy by eating.",
  "What begins the usual energy pathway in a sunlit pond?",
  "Sunlight captured by algae",
  "Fish manufacturing sunlight",
  "Decomposers creating energy",
  "Salt creating food by itself",
  "Producers convert solar energy into food, then consumers transfer it."
 ],
 [
  "Marine abiotic factors",
  "Water temperature, depth and available light are three key nonliving conditions in marine habitats. Salinity also matters, especially in estuaries.",
  "Which group consists only of marine abiotic factors?",
  "Temperature, depth and sunlight",
  "Coral, fish and algae",
  "Whales, saltwater and seaweed",
  "Crabs, plankton and sunlight",
  "The three conditions are physical rather than living."
 ],
 [
  "Ocean surface and deep temperature",
  "In the chapter diagram the surface zone extends to roughly 300 m; temperature drops rapidly from about 300–700 m in the thermocline; the deep zone averages about 2°C. Depths vary in real oceans.",
  "Which layer is cold and below the thermocline?",
  "Deep zone",
  "Surface zone",
  "Intertidal zone",
  "Littoral zone",
  "Below the rapid temperature transition, deep water stays cold."
 ],
 [
  "Ocean temperature effect",
  "Warm-water corals and polar fish tolerate different temperatures. Whales may migrate to warmer waters to reproduce, and sudden temperature changes can harm some marine organisms.",
  "Why do some marine creatures occur only within particular temperature ranges?",
  "Their adaptations work best within those conditions",
  "All ocean animals require identical temperatures",
  "Temperature is a living organism",
  "Water depth has no effect on habitats",
  "Temperature affects survival, feeding and reproduction."
 ],
 [
  "Intertidal adaptations",
  "Rocky shore organisms attach with holdfasts or sticky substances. Clams and crabs withstand changing tides, wave action and exposure to air.",
  "Which adaptation keeps seaweed from being swept off rocks?",
  "A holdfast",
  "A cactus stem",
  "Permafrost",
  "A deep-water root",
  "Holdfasts attach algae to surfaces in strong waves."
 ],
 [
  "Deep sea energy",
  "Deep marine organisms may eat organic material sinking from above. Some bacteria near hydrothermal vents use chemical energy instead of sunlight; some deep-sea animals make light to attract prey or mates.",
  "How can organisms survive near a dark hydrothermal vent?",
  "Some bacteria use chemical energy to support food webs",
  "They all photosynthesize in total darkness",
  "They feed on permafrost",
  "There is no food or energy there",
  "Chemosynthetic bacteria support some deep-ocean communities."
 ],
 [
  "Estuary salt changes",
  "Tides and freshwater inflow continually change estuary salinity. Nutrients support plankton and animals that tolerate the variation.",
  "Where would a fish unable to tolerate changes in salinity be least suited?",
  "An estuary with fluctuating salt levels",
  "A stable-salinity marine aquarium",
  "A stable freshwater pond",
  "A constant-salinity lake",
  "Salt concentration changes frequently in an estuary."
 ],
 [
  "Sargasso Sea",
  "The Sargasso Sea is in the Atlantic Ocean. Floating mats of sargassum algae shelter organisms; similar colors or shapes help animals avoid predators.",
  "A fish resembles floating brown algae. What advantage does that give it?",
  "Camouflage from predators",
  "Ability to freeze soil",
  "Faster evaporation",
  "A way to turn salt into freshwater",
  "Blending with sargassum can reduce detection."
 ],
 [
  "Polar marine ecosystems",
  "Cold Arctic and Antarctic ocean waters contain nutrients that support plankton, which in turn feed fish, birds and mammals. Polar bears live in the Arctic, penguins predominantly in the Southern Hemisphere.",
  "What supports many food webs in icy marine waters?",
  "Nutrient-supported plankton",
  "Deciduous leaves falling from oak trees",
  "Desert cacti",
  "Permafrost alone",
  "Plankton supply food to many marine consumers."
 ],
 [
  "Ocean and climate",
  "Evaporation from oceans supplies water vapor for precipitation; ocean temperature and currents affect world climates and winds.",
  "How do oceans help supply rain on land?",
  "Water evaporates and later condenses and falls",
  "Salt evaporates into heavy rocks",
  "Deep-sea fish make clouds",
  "Coral reefs produce wind directly",
  "Evaporation transfers water into the atmosphere."
 ],
 [
  "Freshwater flow adaptations",
  "Water speed is a key abiotic factor in streams and rivers. Algae attach to rocks, tadpoles can grip surfaces, and insects shelter beneath rocks.",
  "What trait helps an animal survive in a fast rocky stream?",
  "A structure that grips onto rocks",
  "A needle coating for snow",
  "A large floating sail to catch currents",
  "A need for still water only",
  "Attachment prevents an organism from being swept downstream."
 ],
 [
  "Lake open-water zone",
  "Open water extends away from the littoral zone as far down as sunlight reaches. Photosynthetic plankton and fish such as bass and trout can live there.",
  "Where are photosynthetic plankton likely to thrive away from shore in a lake?",
  "Open-water zone",
  "Deep-water zone below sunlight",
  "Permafrost",
  "Benthic ocean vent",
  "The open-water zone receives enough light for photosynthesis."
 ],
 [
  "Lake deep-water zone",
  "The deep-water zone below the lighted part of a lake contains organisms that often feed on sinking remains, including bacteria, fungi and some fish.",
  "Why is photosynthesis limited in the deep-water zone?",
  "Sunlight does not reach it",
  "There is always too much sunlight",
  "All water is saltwater",
  "There is no organic matter",
  "Lack of light limits photosynthesis; sinking material supports consumers and decomposers."
 ],
 [
  "Wetlands flood control",
  "Wetlands soak up excess water during rain and snowmelt and help recharge underground water. Marshes are dominated by grasses and reeds; swamps by trees and shrubs.",
  "How does a wetland reduce flooding?",
  "It stores and absorbs excess water",
  "It creates more storm clouds",
  "It permanently blocks every river",
  "It turns freshwater into saltwater",
  "Water storage slows runoff and can replenish groundwater."
 ],
 [
  "Marsh vs swamp",
  "Freshwater marshes often contain reeds, grasses, turtles and frogs. Swamps contain woody plants such as cypress, willow and vines.",
  "Which habitat is dominated by reeds and grasses rather than trees?",
  "Marsh",
  "Swamp",
  "Taiga",
  "Coral reef",
  "Marshes are mainly nonwoody wetlands."
 ],
 [
  "Succession and oxygen",
  "As leaves and sediment collect in a pond, bacteria decompose organic material and use oxygen. Some fish cannot survive low oxygen. Shallow areas gradually fill, forming wetland and possibly eventually forest.",
  "How might decomposition cause some pond fish to die?",
  "Bacteria use dissolved oxygen needed by fish",
  "It increases oxygen without limit",
  "It creates permafrost",
  "It turns the pond into an ocean instantly",
  "Decomposition can lower oxygen concentrations and change the animal community."
 ],
 [
  "Climograph 1",
  "Long freezing winters, short mild summer and moderate rain. Compare the temperature line (°C) with the rainfall bars (cm). This is an illustrative climate pattern, not measured station data.",
  "Climograph 1: Which biome best matches this monthly climate pattern?",
  "Coniferous forest",
  "Tropical rainforest",
  "Desert",
  "Savanna",
  "Long freezing winters, short mild summer and moderate rain. These abiotic conditions best match coniferous forest."
 ],
 [
  "Climograph 2",
  "Four seasons and rain throughout the year. Compare the temperature line (°C) with the rainfall bars (cm). This is an illustrative climate pattern, not measured station data.",
  "Climograph 2: Which biome best matches this monthly climate pattern?",
  "Temperate deciduous forest",
  "Tundra",
  "Desert",
  "Tropical rainforest",
  "Four seasons and rain throughout the year. These abiotic conditions best match temperate deciduous forest."
 ],
 [
  "Climograph 3",
  "Very low precipitation throughout the year. Compare the temperature line (°C) with the rainfall bars (cm). This is an illustrative climate pattern, not measured station data.",
  "Climograph 3: Which biome best matches this monthly climate pattern?",
  "Desert",
  "Temperate deciduous forest",
  "Rainforest",
  "Savanna",
  "Very low precipitation throughout the year. These abiotic conditions best match desert."
 ],
 [
  "Climograph 4",
  "Moderate seasonal temperatures and less rain than a typical forest. Compare the temperature line (°C) with the rainfall bars (cm). This is an illustrative climate pattern, not measured station data.",
  "Climograph 4: Which biome best matches this monthly climate pattern?",
  "Temperate grassland",
  "Tropical rainforest",
  "Polar tundra",
  "Coral reef",
  "Moderate seasonal temperatures and less rain than a typical forest. These abiotic conditions best match temperate grassland."
 ],
 [
  "Climograph 5",
  "Warm all year with plentiful rainfall in every month. Compare the temperature line (°C) with the rainfall bars (cm). This is an illustrative climate pattern, not measured station data.",
  "Climograph 5: Which biome best matches this monthly climate pattern?",
  "Tropical rainforest",
  "Desert",
  "Tundra",
  "Taiga",
  "Warm all year with plentiful rainfall in every month. These abiotic conditions best match tropical rainforest."
 ],
 [
  "Climograph 6",
  "Warm year-round with distinct wet and dry seasons. Compare the temperature line (°C) with the rainfall bars (cm). This is an illustrative climate pattern, not measured station data.",
  "Climograph 6: Which biome best matches this monthly climate pattern?",
  "Savanna",
  "Tropical rainforest",
  "Temperate deciduous forest",
  "Tundra",
  "Warm year-round with distinct wet and dry seasons. These abiotic conditions best match savanna."
 ],
 [
  "Climograph 7",
  "Very cold temperatures, short cool summer, low precipitation. Compare the temperature line (°C) with the rainfall bars (cm). This is an illustrative climate pattern, not measured station data.",
  "Climograph 7: Which biome best matches this monthly climate pattern?",
  "Polar tundra",
  "Tropical rainforest",
  "Temperate deciduous forest",
  "Savanna",
  "Very cold temperatures, short cool summer, low precipitation. These abiotic conditions best match polar tundra."
 ],
 [
  "Temperate rainforest climate",
  "Temperate rainforests occur farther from the equator than tropical rainforests. The classroom deck describes long wet winters, short dry summers, 150–500 cm average annual precipitation and temperatures about 32–68°F.",
  "A forest has long rainy winters, short drier summers and mild temperatures. Which biome best matches?",
  "Temperate rainforest",
  "Tropical savanna",
  "Polar tundra",
  "Hot desert",
  "Temperate rainforests have mild temperatures and abundant precipitation, especially in winter."
 ],
 [
  "Temperate rainforest life",
  "Temperate rainforest plants include conifers, maples and ferns. Animals include salamanders, black bears, deer, raccoons and bald eagles.",
  "Which collection best matches a temperate rainforest in the classroom slides?",
  "Conifers, ferns and salamanders",
  "Cacti, kangaroo rats and scorpions",
  "Lichens, caribou and musk oxen",
  "Acacias, zebras and giraffes",
  "Moist temperate forests support ferns, trees and moisture-loving salamanders."
 ],
 [
  "Rainforest comparison",
  "Tropical rainforests are warm year-round, have exceptional biodiversity, and often have nutrient-poor soil because plants quickly take up nutrients. Temperate rainforests are cooler and farther from the equator.",
  "Which feature distinguishes tropical rainforest from temperate rainforest?",
  "Warmer conditions throughout the year",
  "Rain is completely absent",
  "Trees cannot grow",
  "All plants lose their leaves in winter",
  "Both receive abundant precipitation, but tropical rainforests are warmer year-round."
 ],
 [
  "Conifer needle adaptations",
  "Conifers produce seeds in cones. Their waxy needles reduce water loss and many remain green through winter.",
  "Why are wax-coated needles useful to a conifer?",
  "They limit water loss",
  "They attract grazing animals",
  "They absorb salt from seawater",
  "They make the ground permanently frozen",
  "A waxy coating helps retain moisture, including during cold conditions."
 ],
 [
  "Grassland tree limits",
  "Grasslands are widespread on every continent except Antarctica. In temperate grasslands, fire, drought and grazing limit trees and shrubs.",
  "What combination helps keep temperate grassland open?",
  "Fire, drought and grazing",
  "Heavy snowfall, tides and salt",
  "Ocean currents, waves and coral",
  "Permanent darkness and deep water",
  "These disturbances and dry periods inhibit most woody growth."
 ],
 [
  "Tundra tree line",
  "The tree line is the elevation above which trees cannot grow. Alpine tundra begins above the tree line on tall mountains; polar tundra occurs near the poles.",
  "A hiker climbs past the elevation where trees stop growing. Which biome may begin there?",
  "Alpine tundra",
  "Polar tundra",
  "Tropical rainforest",
  "Marine intertidal zone",
  "High mountain elevations above the tree line support alpine tundra."
 ]
];
const bioGraphs=[[[-10,-8,-3,3,9,14,16,14,9,3,-4,-9],[3,3,3,4,5,6,7,6,5,4,3,3]],[[4,6,10,15,20,25,28,27,22,16,10,6],[8,8,10,9,10,9,8,8,8,8,9,9]],[[7,10,15,21,27,33,38,36,31,22,14,8],[1,1,1,1,0,0,1,2,1,1,1,1]],[[0,2,7,13,18,23,25,24,18,12,6,1],[2,2,3,4,7,8,6,5,4,3,2,2]],[[26,26,27,27,28,27,27,27,26,26,26,26],[24,23,28,30,29,25,22,20,24,27,28,27]],[[25,26,27,28,28,27,26,26,27,28,27,25],[1,1,2,5,15,24,28,29,22,11,3,1]],[[-26,-24,-20,-12,-3,3,7,6,1,-8,-17,-23],[2,2,2,2,3,3,4,5,4,3,2,2]]];
function bioGraph(n){
 const [t,p]=bioGraphs[n-1], X=i=>55+i*25, Y=t=>155-(t+30)*1.9, P=p=>155-p*3.8;
 const labels=['J','F','M','A','M','J','J','A','S','O','N','D'];
 const axis=[-30,-10,10,30].map(v=>'<line x1="43" x2="344" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="#dce4ef"/><text x="37" y="'+(Y(v)+4)+'" text-anchor="end">'+v+'</text>').join('');
 const right=[0,10,20,30].map(v=>'<text x="351" y="'+(P(v)+4)+'">'+v+'</text>').join('');
 const bars=p.map((v,i)=>'<rect x="'+(X(i)-8)+'" y="'+P(v)+'" width="16" height="'+(155-P(v))+'" fill="#1879b8" opacity=".8"/>').join('');
 const dots=t.map((v,i)=>'<circle cx="'+X(i)+'" cy="'+Y(v)+'" r="2.4" fill="#b14422"/>').join('');
 let d=document.createElement('div');d.className='biome-climograph';d.style.cssText='max-width:530px;margin:12px 0';
 d.innerHTML='<svg viewBox="0 0 390 195" role="img" aria-label="Climograph '+n+'; monthly temperatures Celsius: '+t.join(', ')+'; monthly rainfall centimeters: '+p.join(', ')+'" style="width:100%;background:#fff;color:#22334b;border:1px solid #adc4d6;border-radius:8px"><g font-size="9.5" fill="#22334b"><text x="12" y="14">°C</text><text x="349" y="14">cm</text>'+axis+right+bars+'<polyline fill="none" stroke="#b14422" stroke-width="2.5" points="'+t.map((v,i)=>X(i)+','+Y(v)).join(' ')+'"/>'+dots+'<line x1="43" y1="155" x2="344" y2="155" stroke="#22334b"/>'+labels.map((v,i)=>'<text x="'+X(i)+'" y="168" text-anchor="middle">'+v+'</text>').join('')+'<rect x="70" y="178" width="10" height="8" fill="#1879b8"/><text x="84" y="185">Rainfall (cm)</text><line x1="200" x2="215" y1="182" y2="182" stroke="#b14422" stroke-width="2.5"/><text x="219" y="185">Temperature (°C)</text></g></svg>';
 return d;
}
// Clarify the classroom convention without changing existing question IDs or answer order.
const classroomAbiotic=bank.Science.find(r=>r[0]==='Abiotic');
if(classroomAbiotic)classroomAbiotic[1]='Abiotic factors are nonliving features such as light, temperature, water and mineral soil. In the classroom reading, biotic factors include living and once-living material: a dead tree is biotic; a rock is abiotic.';
bank.Science.push(...bioExtra,...[
 [
  "Biotic includes once-living things",
  "In the classroom reading, biotic factors include living and formerly living material. A fallen dead tree, a living squirrel and a seed are biotic; sunlight, water and rocks are abiotic.",
  "Which once-living material counts as biotic according to the assigned reading?",
  "A fallen dead tree",
  "A granite rock",
  "A puddle of rainwater",
  "Sunlight",
  "The dead tree once consisted of living cells. The other items were never living."
 ],
 [
  "Habitat and niche",
  "A habitat is the place an organism lives. Its niche is its role, including how it uses resources and interacts with other organisms.",
  "A pond is home to a frog that eats insects. Which describes its niche?",
  "Eating insects and interacting with the pond food web",
  "The geographic location of the pond",
  "The pond's water temperature alone",
  "The pond's depth alone",
  "A niche is the organism's role; a habitat is its home."
 ],
 [
  "Competition for limited resources",
  "Organisms compete when they need a resource in limited supply. Plants compete for soil nutrients, water and sunlight; animals can compete for food.",
  "Two seedlings are crowded beneath a tree, and both need light. What interaction is occurring?",
  "Competition for sunlight",
  "Emigration into water",
  "Predation between rocks",
  "Photosynthesis by soil",
  "Both seedlings need the same limited light resource."
 ],
 [
  "Abiotic and biotic dependence",
  "Abiotic conditions affect which organisms can survive. Light limits producer growth, and fewer producers may support fewer consumers.",
  "If a forest floor receives much less sunlight, which effect is most likely?",
  "Fewer plants may grow, reducing food for some animals",
  "All consumers make their own sunlight",
  "Plants no longer need any water",
  "More plants must grow because light is scarce",
  "Less light can limit photosynthesis and therefore food available to consumers."
 ],
 [
  "Same climate, different species",
  "Similar abiotic conditions do not guarantee identical species. Deserts on different continents can have different native organisms, even when both have low rainfall.",
  "Two deserts have similar temperatures and low rainfall but different native animals. Why is this possible?",
  "Similar abiotic factors can support different species in different places",
  "A biome must contain exactly the same species everywhere",
  "All deserts are necessarily identical",
  "Animals are abiotic factors",
  "Biomes share broad conditions, but native populations vary by region."
 ],
 [
  "Seasons as signals",
  "Changes in temperature and day length can signal migration, hibernation and reproduction. These environmental signals are abiotic.",
  "A bird starts migrating as autumn days become shorter. Which change is an abiotic signal?",
  "Reduced daylight",
  "A new predator species",
  "Competition with another bird",
  "A flock of other birds",
  "Day length is nonliving and changes with seasons."
 ],
 [
  "Soil and plants",
  "Soil provides nutrients, root space and water. Its moisture and texture influence which plants survive. Cacti conserve water, whereas many marsh grasses grow in wet soil.",
  "Why would a cactus be better suited to dry sandy soil than a marsh grass?",
  "It stores water and limits water loss",
  "It needs standing water every day",
  "Its roots cannot absorb water",
  "It needs permanent ice",
  "Water-conserving traits help cacti survive dry environments."
 ],
 [
  "Photosynthesis inputs",
  "Plants and algae use light energy, carbon dioxide and water to produce sugars, releasing oxygen. This connects abiotic resources to the biotic food web.",
  "Which resources are used by a green plant to make sugar?",
  "Light energy, carbon dioxide and water",
  "Fish, fungi and salt",
  "Sand, oxygen alone and rocks",
  "Only soil and darkness",
  "Photosynthesis uses light energy, water and carbon dioxide to make sugars; oxygen is released."
 ],
 [
  "Cold desert",
  "Deserts receive very little precipitation. Some are hot, others are very cold, including Antarctica's interior.",
  "An icy region gets very little rain or snow. Why can it be a desert?",
  "Deserts are defined by low precipitation, not heat",
  "Ice makes every environment a rainforest",
  "Deserts must contain cacti",
  "Deserts always have hot days",
  "Extremely low precipitation makes a region a desert even if temperatures are cold."
 ],
 [
  "Tundra survival behaviors",
  "Some tundra animals migrate to warmer areas, hibernate, or grow thicker fur during cold seasons. Low sturdy plants resist wind.",
  "Which adaptation helps a tundra mammal conserve body heat during winter?",
  "Growing thicker fur",
  "Losing all insulation",
  "Increasing exposed skin area",
  "Seeking a warm coral reef without migrating",
  "Thicker fur traps insulating air and reduces heat loss."
 ]
]);
bank.Science.push(...[
 [
  "Interaction: sun and air",
  "Sunlight adds energy to the air, raising its temperature. Both sunlight and air are abiotic.",
  "Sunshine warms the air. Which types of factors interact?",
  "Abiotic and abiotic",
  "Biotic and biotic",
  "Biotic and abiotic",
  "Neither factor exists",
  "Sunlight and air are both nonliving."
 ],
 [
  "Interaction: frogs and water",
  "Frogs are living organisms; water is nonliving. Frogs may use water as a habitat for their eggs.",
  "A frog lays eggs in pond water. Which types of factors interact?",
  "Biotic and abiotic",
  "Abiotic and abiotic",
  "Only abiotic factors",
  "Neither factor exists",
  "A frog is biotic and pond water is abiotic."
 ],
 [
  "Interaction: predator and prey",
  "Predators and prey are living organisms, so hunting is an interaction between biotic factors.",
  "A wolf hunts a deer. Which types of factors interact?",
  "Biotic and biotic",
  "Abiotic and abiotic",
  "Only abiotic factors",
  "Neither factor exists",
  "Both animals are living organisms."
 ],
 [
  "Interaction: decomposer and dead tree",
  "The classroom definition includes formerly living materials as biotic. Fungi feed on dead wood and recycle nutrients.",
  "A mushroom grows on a dead tree trunk. Which types of factors interact according to the reading?",
  "Biotic and biotic",
  "Abiotic and abiotic",
  "Only abiotic factors",
  "Neither factor exists",
  "The mushroom is living and the dead tree was once living."
 ],
 [
  "Interaction: plants and sunlight",
  "Plants are biotic and sunlight is abiotic. Light provides energy for photosynthesis.",
  "A plant uses sunlight to make sugar. Which types of factors interact?",
  "Biotic and abiotic",
  "Abiotic and abiotic",
  "Biotic and biotic",
  "Neither factor exists",
  "The plant is living and sunlight is nonliving."
 ],
 [
  "Interaction: migration cues",
  "Birds are biotic; seasonal cooling and changes in daylight are abiotic signals.",
  "Birds migrate when the weather grows colder. Which types of factors interact in this example?",
  "Biotic and abiotic",
  "Abiotic and abiotic",
  "Biotic and biotic",
  "Neither factor exists",
  "The birds are living, while temperature is nonliving."
 ],
 [
  "Interaction: precipitation",
  "Rain and mineral rock are abiotic factors. Water can change the shape of mineral surfaces over time.",
  "Rain falls on a bare rock. Which types of factors interact?",
  "Abiotic and abiotic",
  "Biotic and abiotic",
  "Biotic and biotic",
  "Neither factor exists",
  "Rainwater and mineral rock are both nonliving."
 ],
 [
  "Interaction: rock weathering",
  "Mineral rock breaks down through weathering, contributing to the mineral portion of soil. Soil may also contain living organisms and organic matter.",
  "A bare rock breaks into mineral soil particles due to wind. Which factors are involved in this example?",
  "Abiotic and abiotic",
  "Biotic and abiotic",
  "Biotic and biotic",
  "Neither factor exists",
  "Mineral particles and wind are nonliving; the example does not include organisms."
 ]
]);
const bioOriginalRender=render;
render=function(){
 bioOriginalRender();
 if(subject!=='Science')return;
 if(mode==='teach')for(const h of panel.querySelectorAll('h3')){let m=h.textContent.match(/^Climograph (\d+)$/);if(m)h.nextElementSibling.after(bioGraph(Number(m[1])))}
 else if(mode==='flashcards'||mode==='quiz board')for(const b of panel.querySelectorAll('button[aria-label]')){let m=b.getAttribute('aria-label').match(/^Climograph (\d+):/);if(m)b.before(bioGraph(Number(m[1])))}
 else if(mode==='focused checks'){const h=panel.querySelector('h3');let m=h?.textContent.match(/^Climograph (\d+):/);if(m)h.after(bioGraph(Number(m[1])))}
};
render();

// Guide-specific learning paths are separate from the existing bank and scores.
const guideLink=document.createElement('a');guideLink.href='teacher-guides.html#science';guideLink.textContent='Start teacher study guides (Science & Ancient India)';guideLink.style.cssText='display:block;padding:13px;margin:12px 0;background:#174d85;color:white;border-radius:10px;font-weight:700;text-decoration:none';document.querySelector('h1').after(guideLink);
