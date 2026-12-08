export type SpecimenQuestion = {
  id: string;
  name: string;
  kind: "Mineral" | "Igneous rock" | "Sedimentary rock" | "Metamorphic rock";
  image: string;
  source: string;
  alt: string;
  hints: string[];
  clue: string;
  fact: string;
  visualNote: string;
};

export const specimens: SpecimenQuestion[] = [
  {
    id: "quartz",
    name: "Quartz",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Quartz_Br%C3%A9sil.jpg",
    source: "https://en.wikipedia.org/wiki/Quartz",
    alt: "Clear, glassy quartz crystals clustered together",
    hints: [
      "A single mineral made of silicon and oxygen, with the formula SiO₂.",
      "It has a hardness of 7 on the Mohs scale and no cleavage; it breaks with curved, shell-like fractures.",
      "Its crystals commonly form six-sided prisms ending in pointed tips.",
    ],
    clue: "Hardness 7, no cleavage, and six-sided prisms with pointed terminations.",
    fact: "Quartz is one of Earth's most abundant minerals. Tiny quartz grains are a major ingredient in many sands and in sandstone.",
    visualNote: "Look for glassy translucence and crisp crystal faces.",
  },
  {
    id: "pyrite",
    name: "Pyrite",
    kind: "Mineral",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Pyrite_-_Huanzala_mine%2C_Huallanca%2C_Bolognesi%2C_Ancash%2C_Peru.jpg/3840px-Pyrite_-_Huanzala_mine%2C_Huallanca%2C_Bolognesi%2C_Ancash%2C_Peru.jpg",
    source: "https://en.wikipedia.org/wiki/Pyrite",
    alt: "Brassy metallic pyrite crystals on a dark mineral matrix",
    hints: [
      "An iron sulfide mineral with the chemical formula FeS₂.",
      "Its metallic luster and pale brass-yellow color can resemble gold, but it is much harder and more brittle.",
      "Well-formed crystals are often cubes, sometimes with fine parallel striations on their faces.",
    ],
    clue: "Cubic crystals may show parallel striations; its streak is greenish-black.",
    fact: "Pyrite's name comes from the Greek word for fire: striking it against steel can produce sparks.",
    visualNote: "A brassy shine is a clue, but crystal shape helps confirm it.",
  },
  {
    id: "granite",
    name: "Granite",
    kind: "Igneous rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/71/Bianco_Sardo_Granit_mit_polierter_Oberfl%C3%A4che.jpg",
    source: "https://en.wikipedia.org/wiki/Granite",
    alt: "Polished light granite showing interlocking grains of several minerals",
    hints: [
      "A coarse-grained intrusive igneous rock, cooled slowly beneath Earth's surface.",
      "Its interlocking grains are usually rich in quartz and feldspar, often with visible mica or amphibole.",
      "A light-colored, speckled appearance is common; individual mineral grains are visible to the naked eye.",
    ],
    clue: "Quartz and feldspar form visible interlocking grains, evidence of slow cooling underground.",
    fact: "Granite's visible crystals grew as magma cooled slowly underground, giving minerals time to form sizable grains.",
    visualNote: "Notice the mosaic of interlocking grains rather than one uniform crystal.",
  },
  {
    id: "obsidian",
    name: "Obsidian",
    kind: "Igneous rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/17/Lipari-Obsidienne_%285%29.jpg",
    source: "https://en.wikipedia.org/wiki/Obsidian",
    alt: "Dark, glossy obsidian volcanic glass with sharp curved edges",
    hints: [
      "A volcanic glass formed when silica-rich lava cools so quickly that crystals scarcely have time to grow.",
      "It has a glassy luster and breaks with conchoidal, curved fractures that can create very sharp edges.",
      "It is usually dark, though trace elements and tiny inclusions can make some specimens brown, gray, or patterned.",
    ],
    clue: "Volcanic glass with no visible crystals; it breaks in sharp, curved conchoidal fractures.",
    fact: "Because obsidian fractures into exceptionally sharp edges, it has been shaped into cutting tools for thousands of years.",
    visualNote: "A smooth, reflective surface and curved fracture are strong clues.",
  },
  {
    id: "basalt",
    name: "Basalt",
    kind: "Igneous rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Basalt_12_%2848674276333%29.jpg",
    source: "https://en.wikipedia.org/wiki/Basalt",
    alt: "Dark, fine-grained basalt volcanic rock",
    hints: [
      "A mafic extrusive igneous rock, commonly formed from low-viscosity lava at or near the surface.",
      "It is typically dark gray to black and fine-grained because it cools relatively quickly.",
      "Its main minerals are commonly plagioclase feldspar and pyroxene; olivine may also be present.",
    ],
    clue: "A dark, fine-grained extrusive rock dominated by plagioclase and pyroxene.",
    fact: "Basalt makes up most of the oceanic crust and forms many of the broad lava plateaus found on land.",
    visualNote: "Its dark color and fine texture contrast with the large grains in granite.",
  },
  {
    id: "amethyst",
    name: "Amethyst",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Amatista_Laye_2.jpg",
    source: "https://en.wikipedia.org/wiki/Amethyst",
    alt: "Purple amethyst quartz crystals with pointed crystal faces",
    hints: [
      "A purple variety of quartz; trace iron and natural irradiation give it its color.",
      "It has a hardness of 7 on the Mohs scale, a white streak, and no cleavage.",
      "Its luster is glassy, and it breaks with curved, shell-like fractures.",
    ],
    clue: "Purple quartz: hardness 7, no cleavage, and a hexagonal crystal system.",
    fact: "Amethyst is quartz colored purple by trace iron and natural radiation. Heating some amethyst can turn it yellow-orange, like citrine.",
    visualNote: "Look for violet color in the pointed faces of quartz crystals.",
  },
  {
    id: "malachite",
    name: "Malachite",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/55/Malachite%2C_Zaire.jpg",
    source: "https://en.wikipedia.org/wiki/Malachite",
    alt: "Banded green malachite mineral specimen",
    hints: [
      "A copper carbonate hydroxide mineral with the formula Cu₂CO₃(OH)₂.",
      "Its streak is light green and its hardness is about 3.5–4 on the Mohs scale.",
      "It often has silky or glassy luster, curved green bands, and one perfect cleavage direction.",
    ],
    clue: "A green copper carbonate; dilute acid produces effervescence and the streak is pale green.",
    fact: "Malachite's vivid green bands form as copper-rich water deposits the mineral in layers. It has been treasured as an ornamental stone for thousands of years.",
    visualNote: "Look for nested bands in several shades of green.",
  },
  {
    id: "sulfur",
    name: "Sulfur",
    kind: "Mineral",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Sulfur_-_El_Desierto_mine%2C_San_Pablo_de_Napa%2C_Daniel_Campos_Province%2C_Potos%C3%AD%2C_Bolivia.jpg/3840px-Sulfur_-_El_Desierto_mine%2C_San_Pablo_de_Napa%2C_Daniel_Campos_Province%2C_Potos%C3%AD%2C_Bolivia.jpg",
    source: "https://en.wikipedia.org/wiki/Sulfur",
    alt: "Bright yellow native sulfur mineral specimen",
    hints: [
      "A native element, usually bright yellow, with a pale yellow streak.",
      "It is very soft (about 1.5–2.5 on the Mohs scale) and has a resinous to greasy luster.",
      "Brittle sulfur breaks unevenly and commonly forms near volcanic vents and hot springs.",
    ],
    clue: "A native element with a pale yellow streak, resinous luster, and Mohs hardness near 2.",
    fact: "Pure sulfur is odorless. The rotten-egg smell near some hot springs comes from hydrogen sulfide gas, not from sulfur itself.",
    visualNote: "Its saturated yellow color is a strong first clue.",
  },
  {
    id: "halite",
    name: "Halite",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/89/Halit_%28NaCl%29_-_Kopalnia_soli_Wieliczka%2C_Polska.jpg",
    source: "https://en.wikipedia.org/wiki/Halite",
    alt: "Clear and white cubic halite rock salt crystals",
    hints: [
      "The mineral form of sodium chloride (NaCl), commonly known as rock salt.",
      "It has a white streak, a hardness of 2.5, and dissolves readily in water.",
      "Three perfect cleavage directions meet at right angles, so broken pieces often look cubic.",
    ],
    clue: "Three perfect cleavage directions meet at 90°; the mineral is water-soluble.",
    fact: "Halite forms when salty water evaporates and leaves its dissolved salt behind. Thick deposits can record ancient seas and salt lakes that disappeared long ago.",
    visualNote: "Look for clear cubic crystals and square-edged breaks.",
  },
  {
    id: "talc",
    name: "Talc",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/91/Talc-177589.jpg",
    source: "https://en.wikipedia.org/wiki/Talc",
    alt: "Pale green and white talc mineral specimen",
    hints: [
      "A magnesium silicate mineral with the formula Mg₃Si₄O₁₀(OH)₂.",
      "It is the softest mineral on the Mohs scale, with a hardness of 1.",
      "Its pale streak, perfect sheet-like cleavage, and soapy or greasy feel are distinctive.",
    ],
    clue: "Mohs hardness 1, perfect basal cleavage, and a distinctly soapy feel.",
    fact: "Talc is the softest mineral on the Mohs scale, rating 1. Its slippery, plate-like particles give talc-rich rocks such as soapstone their smooth feel.",
    visualNote: "Pale color and a soft, almost soapy feel point toward talc.",
  },
  {
    id: "tigers-eye",
    name: "Tiger's Eye",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/be/Tiger%27s_eye.jpg",
    source: "https://en.wikipedia.org/wiki/Tiger%27s_eye",
    alt: "Golden-brown tiger's eye stone with a bright band of reflected light",
    hints: [
      "A golden-brown variety of quartz with parallel fibers that create a shifting band of light.",
      "It has a hardness of about 7 on the Mohs scale, a white streak, and no cleavage.",
      "Its luster can look silky; the moving bright band is called chatoyancy.",
    ],
    clue: "Parallel fibrous structure creates chatoyancy; hardness is near 7 with no cleavage.",
    fact: "Tiger's eye seems to have a band of light that moves as the stone turns. That cat-eye effect, called chatoyancy, comes from light reflecting off aligned fibers inside the quartz.",
    visualNote: "Look for a narrow, silky band that appears to move across the surface.",
  },
  {
    id: "pumice",
    name: "Pumice",
    kind: "Igneous rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Pumice_%28GeoDIL_number_-_50%29.jpg",
    source: "https://en.wikipedia.org/wiki/Pumice",
    alt: "Pale, porous pumice volcanic rock full of gas-bubble holes",
    hints: [
      "A volcanic rock made when gas-rich lava cools rapidly and traps countless bubbles.",
      "Its frothy, glassy texture is called vesicular; the tiny cavities make it unusually lightweight.",
      "It can float on water at first, though it may sink after the pores become waterlogged.",
    ],
    clue: "A glassy volcanic rock with abundant vesicles and unusually low density.",
    fact: "Pumice is so full of trapped gas bubbles that some pieces float. Large floating pumice rafts can even travel across the ocean after volcanic eruptions.",
    visualNote: "The many small holes give this rock its remarkably light, foamy look.",
  },
  {
    id: "bismuth",
    name: "Bismuth",
    kind: "Mineral",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Bismuth_crystals_and_1cm3_cube.jpg/3840px-Bismuth_crystals_and_1cm3_cube.jpg",
    source: "https://en.wikipedia.org/wiki/Bismuth",
    alt: "Iridescent stair-step bismuth crystals beside a small metal cube",
    hints: [
      "A native metallic element that is brittle and often has a silvery-white to pinkish color.",
      "It is relatively soft, around 2–2.5 on the Mohs scale, and has a gray streak.",
      "Its distinctive stepped crystals can show bright rainbow colors from a thin surface oxide.",
    ],
    clue: "A brittle native metal that forms hopper-like stair-step crystals with an oxide tarnish.",
    fact: "Bismuth's rainbow stair-step crystals get their colors from a thin oxide layer that bends and reflects light. The terraces form as the crystal grows more quickly at its edges.",
    visualNote: "Look for blocky, stair-stepped crystals with an iridescent surface.",
  },
  {
    id: "fluorite",
    name: "Fluorite",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0d/3192M-fluorite1.jpg",
    source: "https://en.wikipedia.org/wiki/Fluorite",
    alt: "Purple and green fluorite crystals with clear cubic faces",
    hints: [
      "Calcium fluoride (CaF₂), which can appear purple, green, yellow, or colorless.",
      "It has a hardness of 4 on the Mohs scale and a white streak.",
      "Four perfect cleavage directions break into octahedral shapes; some specimens glow under ultraviolet light.",
    ],
    clue: "Four perfect cleavage directions produce octahedral fragments; hardness is 4.",
    fact: "Fluorite gave fluorescence its name: some specimens glow under ultraviolet light. The glow varies because of trace elements and other imperfections in the crystal.",
    visualNote: "Color bands and smooth, geometric crystal faces are useful clues.",
  },
  {
    id: "limestone",
    name: "Limestone",
    kind: "Sedimentary rock",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/ElTorcal0408.jpg/3840px-ElTorcal0408.jpg",
    source: "https://en.wikipedia.org/wiki/Limestone",
    alt: "Weathered pale limestone formations in a rocky landscape",
    hints: [
      "A sedimentary rock made mostly of calcite, often with visible shell or fossil fragments.",
      "Many layers form as calcium-carbonate remains and lime mud build up on ancient seafloors.",
      "Calcite-rich limestone fizzes when a drop of dilute acid is applied.",
    ],
    clue: "A calcite-rich sedimentary rock that fizzes strongly in dilute hydrochloric acid.",
    fact: "Some limestone is made from the accumulated shells and skeletons of marine organisms. Over time, heat and pressure can transform limestone into marble.",
    visualNote: "Look for pale layers, fossils, or shapes carved by water and weather.",
  },
  {
    id: "sandstone",
    name: "Sandstone",
    kind: "Sedimentary rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/af/USDA_Mineral_Sandstone_93c3955.jpg",
    source: "https://en.wikipedia.org/wiki/Sandstone",
    alt: "Rough sandstone showing visible sand-sized grains",
    hints: [
      "A clastic sedimentary rock made of sand-sized grains cemented together.",
      "Its grains may be held by silica, calcite, or iron-rich minerals, so colors and hardness vary.",
      "Cross-bedded layers can preserve the shapes of ancient dunes or water currents.",
    ],
    clue: "Clastic grains between 0.0625 and 2 mm are cemented together in visible beds.",
    fact: "The angled layers in cross-bedded sandstone can record the direction ancient wind or water moved sand across a dune or riverbed.",
    visualNote: "Its gritty surface and visible grains distinguish it from finer mudstone.",
  },
  {
    id: "shale",
    name: "Shale",
    kind: "Sedimentary rock",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Shale_formation%2C_Marble_Canyon%2C_Kootenay_National_Park%2C_British_Columbia%2C_2025-07-11.jpg/3840px-Shale_formation%2C_Marble_Canyon%2C_Kootenay_National_Park%2C_British_Columbia%2C_2025-07-11.jpg",
    source: "https://en.wikipedia.org/wiki/Shale",
    alt: "Thinly layered gray shale formation in a canyon wall",
    hints: [
      "A fine-grained clastic sedimentary rock formed from compacted clay and mud.",
      "It often splits into thin, flat sheets along closely spaced layers, a property called fissility.",
      "Its tiny grains usually cannot be seen without magnification; many beds formed in quiet water.",
    ],
    clue: "Very fine mud-sized grains and fissility let this rock split into thin sheets.",
    fact: "Shale's fine-grained layers can preserve fossils and delicate impressions. The mud settled slowly in places where water was calm enough for tiny particles to sink.",
    visualNote: "Thin, flat layers and very fine grains are the key clues.",
  },
  {
    id: "chert",
    name: "Chert",
    kind: "Sedimentary rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1c/ChertUSGOV.jpg",
    source: "https://en.wikipedia.org/wiki/Chert",
    alt: "Compact gray-brown chert rock with a smooth, fine-grained surface",
    hints: [
      "A hard, fine-grained sedimentary rock made mostly of microcrystalline quartz.",
      "It has a hardness near 7, a white streak, and a dull to waxy luster.",
      "It breaks with curved, shell-like fractures that can produce very sharp edges.",
    ],
    clue: "Microcrystalline silica has hardness near 7 and a conchoidal fracture.",
    fact: "Chert's sharp conchoidal fractures made it useful for prehistoric cutting tools. Flint is a familiar variety of chert.",
    visualNote: "A smooth, waxy surface and curved fracture help identify this silica-rich rock.",
  },
  {
    id: "chalcedony",
    name: "Chalcedony",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Quartz-46809.jpg",
    source: "https://en.wikipedia.org/wiki/Chalcedony",
    alt: "Pale translucent chalcedony quartz with a waxy surface",
    hints: [
      "A compact, microcrystalline form of silica made of extremely tiny quartz crystals.",
      "It has a hardness around 6.5–7, a white streak, and no visible crystal grains.",
      "Its luster is often waxy, and it can be translucent with curved, conchoidal fractures.",
    ],
    clue: "Cryptocrystalline silica has a waxy luster, no visible grains, and no cleavage.",
    fact: "Agate and carnelian are both varieties of chalcedony. Their bands and warm colors come from small differences in mineral impurities and structure.",
    visualNote: "Look for a smooth, waxy glow rather than large, separate crystals.",
  },
  {
    id: "calcite",
    name: "Calcite",
    kind: "Mineral",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Calcite_Variation.png/3840px-Calcite_Variation.png",
    source: "https://en.wikipedia.org/wiki/Calcite",
    alt: "Several calcite crystals showing clear, white, and colored forms",
    hints: [
      "A calcium carbonate mineral (CaCO₃) and a major component of many limestones.",
      "It has a hardness of 3 on the Mohs scale, a white streak, and three cleavage directions that form slanted rhombohedra.",
      "Clear crystals can split a view into two images, an optical effect called double refraction.",
    ],
    clue: "Mohs hardness 3, rhombohedral cleavage, and vigorous effervescence in dilute acid.",
    fact: "A clear calcite crystal called Iceland spar can make an object appear doubled. The effect happens because light travels through the crystal at different speeds in different directions.",
    visualNote: "Slanted rhombohedral faces and clear crystals are classic calcite clues.",
  },
  {
    id: "scoria",
    name: "Scoria",
    kind: "Igneous rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Basaltic_scoria_%28Holocene%2C_Taal_1754_eruption%29.jpg",
    source: "https://en.wikipedia.org/wiki/Scoria",
    alt: "Dark, highly vesicular basaltic scoria with many gas-bubble cavities",
    hints: [
      "A dark pyroclastic volcanic rock filled with rounded gas-bubble cavities.",
      "It is usually basaltic or andesitic and denser than pale pumice.",
      "Molten blobs ejected during an eruption cool in the air into porous fragments.",
    ],
    clue: "Dark basaltic composition and dense vesicles distinguish it from pale, lightweight pumice.",
    fact: "Scoria forms when gas escapes from molten lava. The many holes are bubbles trapped as the volcanic fragments cool.",
    visualNote: "Dark color and abundant round cavities are the easiest features to spot.",
  },
  {
    id: "kyanite",
    name: "Kyanite",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/00/Kyanite_crystals.jpg",
    source: "https://en.wikipedia.org/wiki/Kyanite",
    alt: "Blue bladed kyanite crystals in a metamorphic mineral specimen",
    hints: [
      "A typically blue aluminum silicate with the formula Al₂SiO₅.",
      "Its hardness changes with direction: about 4.5 along the blades and 6.5–7 across them.",
      "It commonly forms long, bladed crystals with a perfect cleavage direction.",
    ],
    clue: "A bladed triclinic crystal with strikingly different hardness parallel and across its length.",
    fact: "Kyanite is one of the few minerals whose hardness varies noticeably by direction, a property called anisotropy.",
    visualNote: "Look for long blue blades rather than equant, blocky crystals.",
  },
  {
    id: "breccia",
    name: "Breccia",
    kind: "Sedimentary rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Basalt_breccia.jpg",
    source: "https://en.wikipedia.org/wiki/Breccia",
    alt: "Basalt breccia made of angular rock fragments cemented together",
    hints: [
      "A clastic rock containing coarse fragments in a finer matrix or cement.",
      "Its broken pieces are angular rather than smoothly rounded.",
      "The fragments are commonly gravel-sized, larger than 2 millimeters.",
    ],
    clue: "Its coarse clasts have sharp, angular corners instead of the rounded pebbles of a similar rock.",
    fact: "Angular fragments suggest the pieces were buried before transport could wear down their corners; many deposits form close to their source.",
    visualNote: "The jagged outlines of the larger fragments make this rock distinctive.",
  },
  {
    id: "conglomerate",
    name: "Conglomerate",
    kind: "Sedimentary rock",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Ferruginous_quartz-pebble_conglomerate_%28derived_from_boulder_in_%22Sharon_Conglomerate%22%2C_Lower_Pennsylvanian%3B_Jackson_North_roadcut%2C_Ohio%2C_USA%29_30.jpg/1200px-Ferruginous_quartz-pebble_conglomerate_%28derived_from_boulder_in_%22Sharon_Conglomerate%22%2C_Lower_Pennsylvanian%3B_Jackson_North_roadcut%2C_Ohio%2C_USA%29_30.jpg",
    source: "https://en.wikipedia.org/wiki/Conglomerate_(geology)",
    alt: "Quartz-pebble conglomerate with rounded pebbles set in a finer matrix",
    hints: [
      "A clastic sedimentary rock with rounded gravel-sized clasts in a finer matrix.",
      "The pebbles are larger than 2 millimeters and are held together by natural cement.",
      "Rounded clasts have usually been transported and worn smooth by water or waves.",
    ],
    clue: "Look for gravel-sized rounded pebbles; rounded edges separate it from angular-clast breccia.",
    fact: "The smooth pebbles in conglomerate record earlier journeys in rivers or along beaches before the sediment was cemented into rock.",
    visualNote: "Notice the rounded pebbles embedded in the finer material between them.",
  },
  {
    id: "olivine",
    name: "Olivine",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Olivine-gem7-10a.jpg",
    source: "https://en.wikipedia.org/wiki/Olivine",
    alt: "Translucent olive-green olivine crystals in a polished mineral specimen",
    hints: [
      "A magnesium-iron silicate with the formula (Mg,Fe)₂SiO₄.",
      "It is usually olive green, has a hardness of 6.5–7, and lacks prominent cleavage.",
      "It is common in mantle rocks and many dark, magnesium-rich igneous rocks.",
    ],
    clue: "An olive-green nesosilicate with hardness near 7 and no strong cleavage.",
    fact: "Peridot, the green gemstone, is gem-quality olivine. The mineral is also a major component of Earth's upper mantle.",
    visualNote: "Its fresh crystals are commonly olive green and glassy.",
  },
  {
    id: "pyroxene",
    name: "Pyroxene",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/74/Diopside-172005.jpg",
    source: "https://en.wikipedia.org/wiki/Pyroxene",
    alt: "Dark green diopside, a representative pyroxene mineral",
    hints: [
      "A group of rock-forming silicates built from single chains of silica tetrahedra.",
      "Most specimens are dark and have two cleavage directions that meet at nearly 90 degrees.",
      "Pyroxenes are common in igneous rocks such as basalt and gabbro.",
    ],
    clue: "Two cleavage planes meet at about 87° and 93°; the mineral group forms single silica chains.",
    fact: "Pyroxene is a mineral group rather than one single composition; its members are widespread in Earth's crust and mantle.",
    visualNote: "Look for short, blocky dark crystals and near-right-angle cleavage.",
  },
  {
    id: "biotite",
    name: "Biotite",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Biotite_aggregate_-_Ochtendung%2C_Eifel%2C_Germany.jpg",
    source: "https://en.wikipedia.org/wiki/Biotite",
    alt: "Dark brown-black biotite mica crystals with reflective sheet-like surfaces",
    hints: [
      "A dark iron- and magnesium-rich member of the mica mineral group.",
      "It has one perfect basal cleavage and separates into thin, flexible sheets.",
      "Its hardness is about 2.5–3, and its luster is commonly vitreous to pearly.",
    ],
    clue: "A dark mica with perfect basal cleavage, peeling into thin elastic sheets.",
    fact: "Biotite was named for physicist Jean-Baptiste Biot, who studied the optical properties of mica.",
    visualNote: "Shiny, dark sheets that peel apart are a strong clue.",
  },
  {
    id: "schist",
    name: "Schist",
    kind: "Metamorphic rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Schist_detail.jpg",
    source: "https://en.wikipedia.org/wiki/Schist",
    alt: "Mica-rich schist with visible aligned flakes and a glittering foliated texture",
    hints: [
      "A medium-grained metamorphic rock with visible, aligned mineral grains.",
      "Its strong schistosity comes from platy minerals such as mica arranged in parallel.",
      "It can split along its foliation into flakes or plates.",
    ],
    clue: "Visible aligned mica flakes create a strong foliation and easy splitting into thin plates.",
    fact: "Schist often begins as mud-rich sedimentary rock; heat and pressure grow its visible mica crystals.",
    visualNote: "The sparkly, parallel mineral flakes give this rock a foliated sheen.",
  },
  {
    id: "gneiss",
    name: "Gneiss",
    kind: "Metamorphic rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/60/Gneiss.jpg",
    source: "https://en.wikipedia.org/wiki/Gneiss",
    alt: "Gneiss showing distinct alternating light and dark mineral bands",
    hints: [
      "A high-grade metamorphic rock with coarse, visible mineral grains.",
      "Its defining texture is alternating light and dark mineral bands.",
      "Unlike many foliated rocks, it usually does not split into thin sheets.",
    ],
    clue: "Coarse mineral grains form alternating light and dark bands rather than thin, platy layers.",
    fact: "Gneissic banding forms as minerals separate into layers under intense heat and pressure deep in Earth's crust.",
    visualNote: "Look for broad, wavy bands instead of a uniform color or fine layers.",
  },
  {
    id: "plagioclase-feldspar",
    name: "Plagioclase Feldspar",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b3/Plagioklas1.jpg",
    source: "https://en.wikipedia.org/wiki/Plagioclase",
    alt: "Plagioclase feldspar crystal with fine parallel twin striations",
    hints: [
      "A feldspar series ranging from sodium-rich albite to calcium-rich anorthite.",
      "It has hardness near 6 and two cleavage directions that meet almost at right angles.",
      "Fine parallel lines on some cleavage faces are produced by polysynthetic twinning.",
    ],
    clue: "Fine, parallel twin striations cross the cleavage faces of this sodium-calcium feldspar.",
    fact: "Plagioclase is a continuous solid-solution series: sodium and calcium trade places across its albite-to-anorthite range.",
    visualNote: "The closely spaced parallel striations on a cleavage face are especially useful.",
  },
  {
    id: "rhyolite",
    name: "Rhyolite",
    kind: "Igneous rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Loebejuener_porphyr_poliert.jpg",
    source: "https://en.wikipedia.org/wiki/Rhyolite",
    alt: "Polished rhyolite porphyry showing larger crystals in a fine-grained matrix",
    hints: [
      "A silica-rich volcanic rock that is commonly light-colored and fine-grained.",
      "It may contain visible quartz and feldspar crystals set in a much finer groundmass.",
      "Its mineral composition is broadly similar to granite, but it cools at or near the surface.",
    ],
    clue: "A high-silica, fine-grained volcanic rock; its intrusive compositional counterpart is granite.",
    fact: "Rhyolite and granite can share similar chemistry, but rapid cooling at the surface gives rhyolite much smaller crystals.",
    visualNote: "Look for a pale fine-grained groundmass, sometimes dotted with larger crystals.",
  },
  {
    id: "hornblende",
    name: "Hornblende",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/96/Apatite-%28CaOH%29-Hornblende-38354.jpg",
    source: "https://en.wikipedia.org/wiki/Hornblende",
    alt: "Dark green-black hornblende amphibole crystals alongside lighter apatite",
    hints: [
      "A dark amphibole mineral common in many igneous and metamorphic rocks.",
      "Its elongated crystals have two cleavage directions meeting at about 56 and 124 degrees.",
      "It is usually dark green to black and has a hardness around 5–6.",
    ],
    clue: "Elongated dark crystals show amphibole cleavage angles near 56° and 124°, not 90°.",
    fact: "Hornblende is often used as a field name for several dark amphibole minerals rather than one precisely defined species.",
    visualNote: "Long, dark prismatic crystals and oblique cleavage distinguish it from blockier minerals.",
  },
  {
    id: "gabbro",
    name: "Gabbro",
    kind: "Igneous rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/04/Gabbro_%28GeoDIL_number_-_94%29.jpg",
    source: "https://en.wikipedia.org/wiki/Gabbro",
    alt: "Coarse-grained dark gabbro with visible interlocking mineral crystals",
    hints: [
      "A dark, coarse-grained intrusive igneous rock rich in magnesium and iron.",
      "Its visible crystals commonly include calcium-rich plagioclase and pyroxene.",
      "It has broadly the same composition as basalt, but cools slowly underground.",
    ],
    clue: "Visible coarse plagioclase and pyroxene identify the deep-cooled intrusive counterpart of basalt.",
    fact: "Much of the oceanic crust beneath the seafloor is gabbro formed as magma cools slowly below mid-ocean ridges.",
    visualNote: "Its coarse dark-and-light grains contrast with fine-grained basalt.",
  },
  {
    id: "marble",
    name: "Marble",
    kind: "Metamorphic rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/05/Marmo_z17.JPG",
    source: "https://en.wikipedia.org/wiki/Marble",
    alt: "White marble with subtle gray veining and a crystalline surface",
    hints: [
      "A non-foliated metamorphic rock made mainly of recrystallized calcite or dolomite.",
      "It forms when limestone or dolostone is changed by heat and pressure.",
      "Calcite-rich samples fizz with dilute acid and show interlocking crystals.",
    ],
    clue: "Recrystallized carbonate grains form a non-foliated rock; calcitic samples fizz in dilute acid.",
    fact: "Marble's famous veins often come from impurities that were present in the original limestone before metamorphism.",
    visualNote: "A sugary crystalline texture and swirls or veins are common features.",
  },
  {
    id: "muscovite",
    name: "Muscovite",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/26/Muscovite-Albite-122887.jpg",
    source: "https://en.wikipedia.org/wiki/Muscovite",
    alt: "Pale silvery muscovite mica sheets attached to a light mineral matrix",
    hints: [
      "A light-colored potassium aluminum mica, commonly white, gray, or silvery.",
      "It has perfect basal cleavage and splits into thin, flexible, transparent sheets.",
      "Its hardness is about 2–2.5 on the Mohs scale.",
    ],
    clue: "A pale mica with perfect basal cleavage that peels into thin, transparent elastic sheets.",
    fact: "Thin sheets of this mica were once used as transparent window material in some regions, before glass became common.",
    visualNote: "The light color and clear, peelable sheets separate it from dark mica.",
  },
  {
    id: "andesite",
    name: "Andesite",
    kind: "Igneous rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Amygdaloidal_andesite.jpg",
    source: "https://en.wikipedia.org/wiki/Andesite",
    alt: "Andesite volcanic rock with rounded vesicles filled by pale minerals",
    hints: [
      "An intermediate-composition volcanic rock, generally fine-grained or porphyritic.",
      "Plagioclase is common, with pyroxene or amphibole among its other minerals.",
      "Its composition falls between silica-poor basalt and silica-rich rhyolite.",
    ],
    clue: "Intermediate in silica between basalt and rhyolite; commonly contains plagioclase with amphibole or pyroxene.",
    fact: "Andesite is common in volcanic arcs, where oceanic plates descend beneath another tectonic plate.",
    visualNote: "It is often medium gray, with occasional larger crystals in a fine matrix.",
  },
  {
    id: "orthoclase",
    name: "Orthoclase",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/31/OrthoclaseBresil.jpg",
    source: "https://en.wikipedia.org/wiki/Orthoclase",
    alt: "Pink orthoclase potassium feldspar crystals with blocky cleavage faces",
    hints: [
      "A potassium feldspar with the formula KAlSi₃O₈.",
      "It has hardness near 6 and two cleavage directions that meet almost at right angles.",
      "It is commonly pink, white, or colorless and belongs to the monoclinic crystal system.",
    ],
    clue: "A potassium-rich monoclinic feldspar, often pink, with two nearly perpendicular cleavage planes.",
    fact: "The name orthoclase refers to the nearly right-angle relationship between its two good cleavage directions.",
    visualNote: "Blocky pink or white crystals and near-square cleavage faces are useful clues.",
  },
  {
    id: "quartzite",
    name: "Quartzite",
    kind: "Metamorphic rock",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/22/Quartzite_Solli%C3%A8res.jpg",
    source: "https://en.wikipedia.org/wiki/Quartzite",
    alt: "Pale quartzite rock showing tightly fused quartz grains",
    hints: [
      "A hard metamorphic rock formed when quartz-rich sandstone is heated and compressed.",
      "Its recrystallized quartz grains interlock so tightly that the rock breaks through grains, not around them.",
      "It is commonly pale, has hardness near 7, and resists scratching.",
    ],
    clue: "Interlocking recrystallized quartz grains make this rock harder than the sandstone it formed from.",
    fact: "Quartzite resists weathering so well that it can form durable ridges and mountain peaks.",
    visualNote: "The fused sugary-looking grains and exceptional hardness point to quartzite.",
  },
  {
    id: "hematite",
    name: "Hematite",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/19/WLA_hmns_Hematite.jpg",
    source: "https://en.wikipedia.org/wiki/Hematite",
    alt: "Metallic dark silver-gray hematite with botryoidal bubbly surface",
    hints: [
      "A primary ore of iron with the chemical formula Fe₂O₃.",
      "Even when shiny metallic gray on the outside, its powder streak is always distinctly rust-red to reddish-brown.",
      "It has a Mohs hardness around 5.5 to 6.5 and is heavier than most common rocks.",
    ],
    clue: "Metallic silvery-black luster but leaves an unmistakably diagnostic rust-red streak.",
    fact: "The name hematite comes from the ancient Greek word for blood, referring to the vivid red color of its powdered streak.",
    visualNote: "Look for metallic gunmetal shine paired with bubbly or specular crystal plates.",
  },
  {
    id: "magnetite",
    name: "Magnetite",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/86/Magnetite-118736.jpg",
    source: "https://en.wikipedia.org/wiki/Magnetite",
    alt: "Octahedral black metallic magnetite crystals",
    hints: [
      "A ferrimagnetic iron oxide mineral with the formula Fe₃O₄.",
      "It is strongly attracted to magnets and can sometimes act as a natural magnet itself (lodestone).",
      "It leaves a dark black streak on an unglazed porcelain plate and has hardness near 6.",
    ],
    clue: "Strongly magnetic black iron oxide that snaps firmly onto hand magnets.",
    fact: "Naturally magnetized magnetite pieces called lodestones were used by ancient navigators as the earliest magnetic compasses.",
    visualNote: "Look for crisp octahedral crystal faces and dense, dark black metallic mass.",
  },
  {
    id: "dolomite",
    name: "Dolomite",
    kind: "Mineral",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Dolomite_Luzenac.jpg",
    source: "https://en.wikipedia.org/wiki/Dolomite_(mineral)",
    alt: "Curved saddle-shaped pinkish-white dolomite crystals",
    hints: [
      "An anhydrous carbonate mineral composed of calcium magnesium carbonate, CaMg(CO₃)₂.",
      "It cleaves rhombohedrally like calcite, but unlike calcite, it does not fizz vigorously in cold acid unless first powdered.",
      "Its crystals often display distinctive curved or saddle-shaped faces with a pearly sheen.",
    ],
    clue: "Rhombohedral carbonate with curved crystals; fizzes in cold acid only when scratched to a powder.",
    fact: "Dolomite was named after the French mineralogist Déodat de Dolomieu, who described the mineral in the Italian Alps region now known as the Dolomites.",
    visualNote: "Look for delicate pinkish-white curved rhombohedral crystal clusters.",
  },
];

export const answersBySpecimen: Record<string, string[]> = {
  quartz: ["Quartz", "Calcite", "Fluorite", "Gypsum"],
  pyrite: ["Galena", "Pyrite", "Chalcopyrite", "Hematite"],
  granite: ["Basalt", "Gneiss", "Granite", "Diorite"],
  obsidian: ["Pumice", "Obsidian", "Andesite", "Rhyolite"],
  basalt: ["Basalt", "Granite", "Obsidian", "Sandstone"],
  amethyst: ["Citrine", "Amethyst", "Fluorite", "Ametrine"],
  malachite: ["Azurite", "Malachite", "Chrysocolla", "Turquoise"],
  sulfur: ["Sulfur", "Pyrite", "Orpiment", "Realgar"],
  halite: ["Sylvite", "Calcite", "Halite", "Gypsum"],
  talc: ["Gypsum", "Talc", "Muscovite", "Kaolinite"],
  "tigers-eye": ["Tiger's Eye", "Chalcedony", "Amethyst", "Obsidian"],
  pumice: ["Scoria", "Basalt", "Pumice", "Obsidian"],
  bismuth: ["Bismuth", "Galena", "Pyrite", "Native copper"],
  fluorite: ["Quartz", "Fluorite", "Halite", "Calcite"],
  limestone: ["Marble", "Limestone", "Sandstone", "Shale"],
  sandstone: ["Sandstone", "Conglomerate", "Siltstone", "Limestone"],
  shale: ["Slate", "Shale", "Siltstone", "Mudstone"],
  chert: ["Chert", "Limestone", "Shale", "Sandstone"],
  chalcedony: ["Fluorite", "Opal", "Chalcedony", "Quartzite"],
  calcite: ["Fluorite", "Calcite", "Halite", "Gypsum"],
  scoria: ["Pumice", "Scoria", "Basalt", "Obsidian"],
  kyanite: ["Sillimanite", "Kyanite", "Andalusite", "Staurolite"],
  breccia: ["Conglomerate", "Breccia", "Sandstone", "Shale"],
  conglomerate: ["Breccia", "Conglomerate", "Sandstone", "Chert"],
  olivine: ["Pyroxene", "Olivine", "Biotite", "Garnet"],
  pyroxene: ["Biotite", "Pyroxene", "Olivine", "Plagioclase Feldspar"],
  biotite: ["Muscovite", "Talc", "Biotite", "Pyroxene"],
  schist: ["Gneiss", "Schist", "Slate", "Quartzite"],
  gneiss: ["Schist", "Granite", "Gneiss", "Marble"],
  "plagioclase-feldspar": ["Orthoclase", "Plagioclase Feldspar", "Olivine", "Muscovite"],
  rhyolite: ["Andesite", "Rhyolite", "Basalt", "Gabbro"],
  hornblende: ["Pyroxene", "Hornblende", "Biotite", "Olivine"],
  gabbro: ["Basalt", "Diorite", "Gabbro", "Granite"],
  marble: ["Limestone", "Marble", "Quartzite", "Gneiss"],
  muscovite: ["Biotite", "Muscovite", "Talc", "Orthoclase"],
  andesite: ["Basalt", "Rhyolite", "Andesite", "Gabbro"],
  orthoclase: ["Plagioclase Feldspar", "Orthoclase", "Muscovite", "Quartz"],
  quartzite: ["Marble", "Quartzite", "Sandstone", "Gneiss"],
  hematite: ["Pyrite", "Hematite", "Magnetite", "Galena"],
  magnetite: ["Hematite", "Magnetite", "Pyrite", "Basalt"],
  dolomite: ["Calcite", "Dolomite", "Gypsum", "Fluorite"],
};

export function rankForScore(
  score: number,
  total = specimens.length,
): { rank: string; message: string } {
  if (score === total) return { rank: "Master Geologist", message: "A remarkable eye for the details hidden in stone." };
  if (score >= Math.ceil(total * 0.8)) return { rank: "Field Geologist", message: "You read the clues like a seasoned rockhound." };
  if (score >= Math.ceil(total * 0.6)) return { rank: "Keen Rockhound", message: "Your field instincts are taking shape." };
  if (score >= Math.ceil(total * 0.4)) return { rank: "Curious Collector", message: "Every specimen has something new to teach." };
  return { rank: "Novice Pebbler", message: "Every great geologist starts with a closer look." };
}

function normalizeAnswer(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/([a-z0-9])['’]s\b/g, "$1")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function editDistance(left: string, right: string) {
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  let rowBeforePrevious: number[] | undefined;
  for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
    const current = [leftIndex];
    for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
      current[rightIndex] = Math.min(
        current[rightIndex - 1]! + 1,
        previous[rightIndex]! + 1,
        previous[rightIndex - 1]! + (left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1),
      );
      if (
        rowBeforePrevious &&
        leftIndex > 1 &&
        rightIndex > 1 &&
        left[leftIndex - 1] === right[rightIndex - 2] &&
        left[leftIndex - 2] === right[rightIndex - 1]
      ) {
        current[rightIndex] = Math.min(current[rightIndex]!, rowBeforePrevious[rightIndex - 2]! + 1);
      }
    }
    rowBeforePrevious = previous;
    previous = current;
  }
  return previous[right.length]!;
}

export function isAcceptedSpecimenAnswer(input: string, expected: string) {
  const normalizedInput = normalizeAnswer(input);
  const normalizedExpected = normalizeAnswer(expected);
  if (!normalizedInput) return false;
  if (normalizedInput === normalizedExpected) return true;

  const inputWords = normalizedInput.split(" ");
  const expectedWords = normalizedExpected.split(" ");
  if (
    inputWords.length === 1 &&
    (inputWords[0] ?? "").length >= 4 &&
    expectedWords.includes(inputWords[0] ?? "")
  ) {
    return true;
  }

  const candidates = [
    normalizedExpected,
    ...expectedWords.filter((word) => word.length >= 4),
  ];
  return candidates.some((candidate) => {
    const tolerance = candidate.length <= 8 ? 1 : 2;
    return (
      Math.abs(candidate.length - normalizedInput.length) <= tolerance &&
      editDistance(normalizedInput, candidate) <= tolerance
    );
  });
}
