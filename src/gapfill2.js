/* ===== v4.8 syllabus gap fixes and fuller notes for thin lessons (from the Jan 2027 syllabus audit) ===== */
(function(){
const P=[
/* ---------- Chemistry 0620 ---------- */
["chem","11",2,{table:1},`<h4>Uses of the fractions</h4>
<p>Each fraction is useful for a different job. Learn one use for every fraction, from the top of the column to the bottom.</p>
<table><tr><th>Fraction</th><th>Main use</th></tr>
<tr><td>Refinery gas</td><td>Gas used for heating and cooking (bottled gas)</td></tr>
<tr><td>Gasoline (petrol)</td><td>Fuel used in cars</td></tr>
<tr><td>Naphtha</td><td>Chemical feedstock: the raw material for making plastics, medicines and other chemicals</td></tr>
<tr><td>Kerosene (paraffin)</td><td>Jet fuel for aircraft</td></tr>
<tr><td>Diesel oil (gas oil)</td><td>Fuel used in diesel engines (lorries, buses, tractors, trains)</td></tr>
<tr><td>Fuel oil</td><td>Fuel used in ships and home heating systems</td></tr>
<tr><td>Lubricating oil</td><td>Lubricants, waxes and polishes</td></tr>
<tr><td>Bitumen</td><td>Making roads and waterproofing roofs</td></tr></table>
<div class="ex"><b>Worked example</b>Which fraction is used as a chemical feedstock, and what does that mean? Naphtha. A feedstock is a raw material that is turned into other chemicals, such as plastics and medicines, rather than being burned as a fuel.</div>
<div class="key"><b>Memory trick</b>From the top: <b>R</b>efinery gas, <b>G</b>asoline, <b>N</b>aphtha, <b>K</b>erosene, <b>D</b>iesel, <b>F</b>uel oil, <b>L</b>ubricating oil, <b>B</b>itumen: "<b>R</b>eal <b>G</b>irls <b>N</b>ever <b>K</b>eep <b>D</b>irty <b>F</b>aces, <b>L</b>et's <b>B</b>athe".</div>
<h4>Fossil fuels are non-renewable</h4>
<p>Coal, natural gas and petroleum formed over millions of years from the remains of plants and sea creatures. We use them far faster than they form, so they will run out. Burning them also releases carbon dioxide, a greenhouse gas. This is why fractions such as naphtha are valuable for making materials, not only for burning.</p>`],
["chem","12",5,{after:"Nitrate ions, NO"},`<h4>Sulfite ions, SO<sub>3</sub><sup>2−</sup></h4>
<p>Add a few drops of <b>acidified aqueous potassium manganate(VII)</b> to the sample. If sulfite ions are present, the solution changes from <b>purple to colourless</b>.</p>
<p>Sulfite is a reducing agent, so it reduces the purple manganate(VII) ions. Sulfate ions do not do this, so the test tells sulfite apart from sulfate.</p>
<div class="key"><b>Exam tip</b>Give both colours: "purple to colourless". Writing only "it decolourises" may not get the mark, and never say "clear" when you mean colourless.</div>`,"prepend"],
["chem","7",2,{after:"fully ionised"},`<div class="key"><b>Syllabus wording</b>A <b>strong acid</b> is an acid that is <b>completely dissociated</b> in aqueous solution. A <b>weak acid</b> is an acid that is <b>partially dissociated</b> in aqueous solution. "Dissociated" and "ionised" mean the same here: the acid molecules split up to release H<sup>+</sup> ions. Use the word "dissociated" in definitions.</div>`],
["chem","11",1,{},`<h4>Drawing a displayed formula step by step</h4>
<ol><li>Count the carbons from the stem (eth = 2, prop = 3 ...) and draw them in a row joined by single bonds.</li><li>Add the functional group: C=C for an alkene, –O–H for an alcohol, –COOH drawn as C with =O and –O–H for an acid.</li><li>Give every carbon four bonds by adding hydrogens.</li><li>Check: count each atom and compare with the molecular formula.</li></ol>
<div class="ex"><b>Worked example</b>Draw ethanoic acid, CH<sub>3</sub>COOH. Two carbons. The first carbon has three H atoms. The second carbon has a double bond to one O and a single bond to an O–H. Check: C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>, with every carbon showing four bonds.</div>
<h4>What type of compound is it?</h4>
<table><tr><th>Clue</th><th>Type of compound</th><th>Example</th></tr>
<tr><td>Name ends in <b>-ane</b>, formula fits C<sub>n</sub>H<sub>2n+2</sub></td><td>Alkane</td><td>propane, C<sub>3</sub>H<sub>8</sub></td></tr>
<tr><td>Name ends in <b>-ene</b>, formula fits C<sub>n</sub>H<sub>2n</sub>, C=C in the displayed formula</td><td>Alkene</td><td>butene, C<sub>4</sub>H<sub>8</sub></td></tr>
<tr><td>Name ends in <b>-ol</b>, –OH group</td><td>Alcohol</td><td>ethanol, C<sub>2</sub>H<sub>5</sub>OH</td></tr>
<tr><td>Name ends in <b>-oic acid</b>, –COOH group</td><td>Carboxylic acid</td><td>propanoic acid, C<sub>2</sub>H<sub>5</sub>COOH</td></tr>
<tr><td>Name is "…yl …oate", –COO– link</td><td>Ester</td><td>ethyl ethanoate, CH<sub>3</sub>COOCH<sub>2</sub>CH<sub>3</sub></td></tr></table>
<h4>Functional groups decide the reactions</h4>
<p>All alkenes decolourise bromine water because they all have C=C. All carboxylic acids fizz with carbonates because they all have –COOH. The length of the chain changes physical properties such as boiling point, but the functional group decides the chemical reactions.</p>
<div class="ex"><b>Worked example</b>Is C<sub>6</sub>H<sub>12</sub> saturated or unsaturated? It fits C<sub>n</sub>H<sub>2n</sub> (2 × 6 = 12), so it is an alkene. It contains a C=C bond, so it is unsaturated.</div>`],
["chem","11",7,{},`<h4>Addition and condensation polymerisation compared (Extended)</h4>
<table><tr><th></th><th>Addition</th><th>Condensation</th></tr>
<tr><td>Monomers</td><td>One type, containing C=C</td><td>Usually two types, each with a functional group at both ends</td></tr>
<tr><td>Other products</td><td>None: only the polymer forms</td><td>A small molecule, usually water, at every link</td></tr>
<tr><td>Link in the chain</td><td>C–C</td><td>Amide –CONH– or ester –COO–</td></tr>
<tr><td>Examples</td><td>poly(ethene), poly(propene), PVC</td><td>nylon, PET, proteins</td></tr></table>
<h4>Why plastics are hard to get rid of</h4>
<p>The properties that make plastics useful also make disposal difficult. Plastics are <b>strong, light, cheap and unreactive</b>, so they last for hundreds of years. Microorganisms cannot break them down (non-biodegradable), so they stay in landfill sites and build up in rivers and oceans, where animals swallow or get tangled in them and small pieces (microplastics) enter food chains. Burning releases carbon dioxide, and some plastics give toxic gases such as hydrogen chloride from PVC.</p>
<div class="ex"><b>Worked example</b>Give two advantages and one disadvantage of recycling plastics. Advantages: saves crude oil (the raw material) and reduces plastic waste in landfill and oceans. Disadvantage: plastics must be collected and sorted by type, which costs money and energy.</div>`],
/* ---------- Biology 0610 ---------- */
["bio","20",3,{after:"Sustaining fish stocks"},`<h4>Conserving forests and fish: the syllabus methods</h4>
<table><tr><th>Method</th><th>Forests</th><th>Fish stocks</th></tr>
<tr><td><b>Education</b></td><td>Teach loggers and buyers about sustainable wood</td><td>Teach fishermen the laws and consumers which fish are sustainable</td></tr>
<tr><td><b>Protected areas</b></td><td>National parks and reserves where logging is banned</td><td>Marine protected areas where fishing is banned, so stocks can recover</td></tr>
<tr><td><b>Quotas</b></td><td>A limit on the number of trees that may be felled</td><td>A limit on the mass of each species that may be caught each year</td></tr>
<tr><td><b>Replanting / restocking</b></td><td>Plant a new tree for each tree cut</td><td>Release young fish bred in hatcheries</td></tr>
<tr><td><b>Closed seasons</b></td><td>–</td><td>No fishing during the breeding season</td></tr>
<tr><td><b>Net type and mesh size</b></td><td>–</td><td>Nets with a large mesh let young, small fish escape so they can grow and breed</td></tr>
<tr><td><b>Monitoring</b></td><td>Certification schemes track where wood comes from</td><td>Inspectors check catches and boats</td></tr></table>
<div class="key"><b>Exam tip</b>Always explain <b>why</b> a method works. For mesh size: "young fish escape, reach breeding age and reproduce, so the population is maintained".</div>`],
["bio","19",2,{after:"root nodules"},`<div class="ex"><b>Example</b>Bacteria called <b>Rhizobium</b> live in the <b>root nodules of legumes</b> such as beans, peas, groundnuts and clover. They fix nitrogen gas into ammonium compounds that the plant uses to make amino acids and proteins, and the plant gives the bacteria sugars. This is why farmers grow legumes to make soil more fertile.</div>`,"after-p"],
["bio","7",3,{after:"Digestion of starch and protein in detail"},`<h4>Bile and emulsification (Extended)</h4>
<p>Bile is made in the liver, stored in the gall bladder and released into the duodenum. It has no enzymes. It <b>emulsifies</b> fats and oils, breaking large droplets into many tiny droplets. This gives a much <b>larger surface area</b> for lipase to act on, so fats are digested faster.</p>
<div class="key"><b>Exam tip</b>Bile does two jobs: it emulsifies fats (a physical change) and, because it is alkaline, it neutralises stomach acid. It does not digest fats itself.</div>`,"prepend"],
["bio","7",3,{},`<h4>Where each enzyme works best</h4>
<table><tr><th>Region</th><th>pH</th><th>Enzymes acting</th></tr>
<tr><td>Mouth</td><td>about 7</td><td>Salivary amylase</td></tr>
<tr><td>Stomach</td><td>about 2 (acid)</td><td>Pepsin (a protease)</td></tr>
<tr><td>Duodenum and ileum</td><td>about 8 (slightly alkaline)</td><td>Pancreatic amylase, trypsin, lipase; maltase on the epithelium</td></tr></table>
<h4>Structure of a villus (Extended)</h4>
<ul><li>Finger-like folds, about 1 mm long, on the inner wall of the small intestine.</li><li>A surface layer of epithelium <b>one cell thick</b>, with <b>microvilli</b> on each cell.</li><li>A dense <b>capillary network</b> just under the epithelium.</li><li>A central <b>lacteal</b>, a lymph vessel.</li></ul>
<div class="ex"><b>Worked example</b>Explain how the villus is adapted for absorption. Villi and microvilli give a large surface area. The thin epithelium gives a short diffusion distance. A good blood supply carries absorbed food away, keeping a steep concentration gradient.</div>`],
["bio","9",3,{},`<h4>Identifying blood cells in photomicrographs (Extended)</h4>
<table><tr><th>Cell</th><th>What to look for</th></tr>
<tr><td>Red blood cell</td><td>The most numerous; biconcave disc, paler in the centre; <b>no nucleus</b></td></tr>
<tr><td>Phagocyte</td><td>Larger cell; <b>lobed</b> nucleus; granular cytoplasm</td></tr>
<tr><td>Lymphocyte</td><td>About the size of a red cell; <b>large round nucleus</b> that fills most of the cell; little cytoplasm</td></tr>
<tr><td>Platelets</td><td>Tiny fragments between the cells, with no nucleus</td></tr></table>
<h4>Fighting infection: who does what</h4>
<ul><li><b>Phagocytes</b> move to the infection, engulf pathogens and digest them with enzymes.</li><li><b>Lymphocytes</b> make antibodies that stick to pathogens, destroying them or marking them for phagocytes.</li><li><b>Platelets</b> start clotting so pathogens cannot enter through a wound.</li></ul>
<div class="ex"><b>Worked example</b>Suggest why the number of white blood cells rises during an infection. More phagocytes and lymphocytes are made to engulf pathogens and produce antibodies against them.</div>`],
["bio","10",2,{},`<h4>The immune response step by step (Extended)</h4>
<ol><li>A pathogen enters the body. Its antigens have a specific shape.</li><li>A lymphocyte with the matching receptor recognises the antigen.</li><li>That lymphocyte divides to make many identical lymphocytes, which release antibodies with a <b>complementary</b> shape.</li><li>Antibodies bind to the antigens. They destroy the pathogen directly or mark it so phagocytes engulf it.</li><li><b>Memory cells</b> stay in the blood. A second infection gives a faster, bigger antibody response, so the person does not become ill.</li></ol>
<div class="ex"><b>Worked example</b>A graph shows antibody levels after a first and a second dose of a vaccine. Explain the difference. The second response is faster and larger because memory cells from the first dose recognise the antigen at once and quickly make many antibodies.</div>
<div class="key"><b>Exam tip</b>A vaccine contains weakened or dead pathogens, or their antigens, <b>not</b> antibodies. A baby's protection from breast milk is passive because the antibodies were made by the mother.</div>`],
/* ---------- Biology 9700 ---------- */
["alevel","1",7,{after:"Prokaryotic cells are often described"},`<div class="key"><b>Syllabus points</b>A typical bacterium is <b>unicellular</b> (one cell is the whole organism) and is about <b>1–5 µm</b> in diameter, compared with about 10–100 µm for eukaryotic cells. Other features to name: a <b>cell wall containing peptidoglycan</b> (murein), circular DNA, 70S ribosomes, and sometimes plasmids, a capsule, pili and flagella.</div>`,"after-p"],
["alevel","19",1,{},`<h4>Where the gene comes from (syllabus 19.1.3)</h4>
<p>A gene to be transferred into an organism can be obtained in three ways:</p>
<ul><li><b>Extracted from the DNA of a donor organism</b>, by cutting it out with restriction enzymes.</li><li><b>Made from mRNA</b> using <b>reverse transcriptase</b>: mRNA for the protein (plentiful in cells that make that protein) is copied into complementary DNA (cDNA). cDNA has no introns, so bacteria can express it.</li><li><b>Synthesised chemically from nucleotides</b>: if the amino acid sequence or base sequence is known, a machine joins nucleotides in the right order to build the gene. Codons can be chosen to suit the host, and sticky ends or promoters can be added at the same time.</li></ul>
<div class="ex"><b>Worked example</b>Suggest one advantage of making a gene chemically rather than extracting it. No need to find the gene in the donor's genome; the gene has no introns; its sequence can be altered, for example to add restriction sites or codons the host uses efficiently.</div>`]
];
function findLesson(k,u,j){const S=(typeof SUBJ!=="undefined")&&SUBJ[k];if(!S)return null;const U=S.units.find(x=>String(x.n)===String(u));return U&&U.lessons&&U.lessons[j-1]}
let n=0;
P.forEach(([k,u,j,opt,html,mode])=>{
  const l=findLesson(k,u,j);if(!l||typeof l.notes!=="string")return;
  const tag='<!--g2:'+u+'.'+j+':'+n+'-->';n++;
  if(l.notes.indexOf(tag)>=0)return;
  html=tag+html;
  if(opt.table){const m=l.notes.indexOf('<div class="key"><b>Exam tip</b>Learn one use');if(m>=0){l.notes=l.notes.slice(0,m)+html+l.notes.slice(m);return}}
  if(opt.after){const i=l.notes.indexOf(opt.after);if(i>=0){
    if(mode==="prepend"){const h=l.notes.lastIndexOf("<h4",i);if(h>=0){l.notes=l.notes.slice(0,h)+html+l.notes.slice(h);return}}
    if(mode==="after-p"){const e=l.notes.indexOf("</p>",i),e2=l.notes.indexOf("</ul>",i);const c=[e<0?1e9:e+4,e2<0?1e9:e2+5];const end=Math.min(c[0],c[1]);if(end<1e9){l.notes=l.notes.slice(0,end)+html+l.notes.slice(end);return}}
    const h=l.notes.indexOf("<h4",i+opt.after.length);if(h>=0){l.notes=l.notes.slice(0,h)+html+l.notes.slice(h);return}
  }}
  l.notes+=html;
});
})();
