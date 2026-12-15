/**
 * Parts for the Biology section's interactive diagrams (shared by every bird page).
 * Each info line is general avian anatomy; the "sources" list says where it comes from (keys in refs.ts).
 * Per-bird notes live with each bird's content and appear under the general text.
 */
export interface DiagramPart {
  id: string;
  label: string;
  group: string;
  info: string;
  /** Only show this button when the body diagram is set to one sex. */
  sex?: "f" | "m";
}
export interface DiagramDef {
  key: DiagramKey;
  title: string;
  hint: string;
  parts: DiagramPart[];
  sources: string[];
}
export type DiagramKey = "skeleton" | "body" | "respiratory" | "digestive" | "feather" | "wing";

export const diagrams: Record<DiagramKey, DiagramDef> = {
  skeleton: {
    key: "skeleton",
    title: "The bird skeleton",
    hint: "Tap or click any bone, or pick one from the list.",
    sources: ["dumont2010", "codd2005", "poore1997", "proctor1993"],
    parts: [
      { id: "skull", group: "Head", label: "Skull (cranium)", info: "A thin-walled, lightweight braincase. In birds most of the skull bones fuse together in adults, and huge eye sockets take up much of the space." },
      { id: "sclerotic-ring", group: "Head", label: "Sclerotic ring", info: "A ring of small overlapping bony plates set in the white of the eye. It stiffens the large eyeball and supports its shape, so the eye cannot roll much in its socket." },
      { id: "premaxilla", group: "Head", label: "Upper beak (premaxilla)", info: "The bony core of the upper beak. It is covered by a horny sheath of keratin called the rhamphotheca, which grows continuously and wears down with use." },
      { id: "mandible", group: "Head", label: "Lower jaw (mandible)", info: "The bony core of the lower beak. Birds have no teeth; beak shape is matched to diet, from seed-cracking cones to hooked tearing tips." },
      { id: "quadrate", group: "Head", label: "Quadrate", info: "A small movable bone where the lower jaw hinges onto the skull. It lets many birds raise the upper beak slightly as they open the lower one (cranial kinesis)." },
      { id: "cervical", group: "Spine", label: "Neck (cervical vertebrae)", info: "Birds have many more neck vertebrae than mammals, which usually have seven, and the S-shaped neck is very flexible. It lets a bird reach its back to preen and turn its head to look behind." },
      { id: "thoracic", group: "Spine", label: "Back (thoracic vertebrae)", info: "The vertebrae of the chest region carry the ribs. In many birds several of them fuse into a stiff block (the notarium), which keeps the back rigid in flight." },
      { id: "synsacrum", group: "Spine", label: "Synsacrum", info: "A single long bone made from the lower back, hip and some tail vertebrae fused together. It is welded to the pelvis, making a rigid platform for the legs." },
      { id: "pelvis", group: "Spine", label: "Pelvis (ilium, ischium, pubis)", info: "The hip bones. In birds the pelvis is open underneath rather than closed in a ring, which leaves room for laying comparatively large eggs." },
      { id: "caudal", group: "Spine", label: "Free tail vertebrae", info: "A few small movable vertebrae between the synsacrum and the pygostyle let the tail tilt and fan." },
      { id: "pygostyle", group: "Spine", label: "Pygostyle", info: "The last few tail vertebrae fused into one plough-shaped bone. It anchors the tail feathers and the muscles that spread and steer them." },
      { id: "scapula", group: "Chest and shoulder", label: "Shoulder blade (scapula)", info: "A long, thin, sabre-shaped bone lying flat along the ribs. It anchors muscles that hold and rotate the wing." },
      { id: "coracoid", group: "Chest and shoulder", label: "Coracoid", info: "A strong strut running from the shoulder to the breastbone. It braces the shoulder against the pull of the huge flight muscles." },
      { id: "furcula", group: "Chest and shoulder", label: "Wishbone (furcula)", info: "The two collarbones fused into a V or U. It braces the shoulders and in some birds flexes like a spring during each wingbeat." },
      { id: "sternum", group: "Chest and shoulder", label: "Breastbone (sternum)", info: "A large plate that forms the floor of the chest. It is the main anchor for the flight muscles and moves with each breath." },
      { id: "keel", group: "Chest and shoulder", label: "Keel (carina)", info: "A deep blade running down the middle of the breastbone. It gives a large surface for the two main flight muscles to attach to. Flightless birds such as ostriches have lost it." },
      { id: "ribs", group: "Chest and shoulder", label: "Ribs", info: "Each rib has a top (vertebral) part and a bottom (sternal) part joined at a hinge. This lets the breastbone swing down and forward to pump air through the air sacs." },
      { id: "uncinate", group: "Chest and shoulder", label: "Uncinate processes", info: "Small hooks that project back from the ribs and overlap the next rib. Muscle recordings show they act as levers for breathing muscles, helping to move the ribs and sternum." },
      { id: "humerus", group: "Wing", label: "Upper arm (humerus)", info: "The upper arm bone. In many birds it is hollow and pneumatic: an extension of an air sac enters it through a small hole near the shoulder. Hollow does not mean flimsy, because bird bone is actually dense, so the walls are thin but strong." },
      { id: "radius", group: "Wing", label: "Radius", info: "The thinner of the two forearm bones. As the elbow bends and straightens, the radius slides against the ulna, which automatically folds or spreads the hand." },
      { id: "ulna", group: "Wing", label: "Ulna", info: "The thicker forearm bone. Small bumps along it (quill knobs) mark where the secondary flight feathers are anchored by ligaments." },
      { id: "carpometacarpus", group: "Wing", label: "Hand (carpometacarpus)", info: "Wrist and hand bones fused into one rigid unit, so the hand cannot flop as the wing pushes on the air. The primary flight feathers attach here." },
      { id: "alula", group: "Wing", label: "Alular digit (thumb)", info: "The bird's thumb. It carries the alula, a small tuft of feathers that the bird raises during slow flight and landing to help keep air flowing smoothly over the wing." },
      { id: "phalanges", group: "Wing", label: "Finger bones (phalanges)", info: "The remaining finger bones, reduced and partly fused. The major digit supports the outermost primaries at the wingtip." },
      { id: "femur", group: "Leg", label: "Thigh bone (femur)", info: "A short thigh bone held almost horizontally inside the body. That puts the knee well forward, under the bird's centre of gravity." },
      { id: "patella", group: "Leg", label: "Kneecap (patella)", info: "A small bone in the tendon at the front of the knee. It is present in most birds but missing in some." },
      { id: "fibula", group: "Leg", label: "Fibula", info: "A thin splint of bone beside the tibiotarsus. In birds it tapers away and does not reach the ankle." },
      { id: "tibiotarsus", group: "Leg", label: "Drumstick (tibiotarsus)", info: "The shin bone fused with the upper ankle bones. This is the 'drumstick'. The joint people often think is a backward knee is really the bird's ankle." },
      { id: "tarsometatarsus", group: "Leg", label: "Tarsometatarsus", info: "The lower ankle and foot bones fused into one long bone. Birds stand on their toes, and this is the scaly 'leg' you see." },
      { id: "toes", group: "Leg", label: "Toes", info: "Most perching birds have three toes forward and one (the hallux) back. When a perched bird crouches, its toes tighten around the branch." },
    ],
  },
  body: {
    key: "body",
    title: "Muscles and organs",
    hint: "The skeleton is faint underneath. Tap a muscle or organ.",
    sources: ["poore1997", "guioli2014", "ohioline", "herrera2013", "brennan2007"],
    parts: [
      { id: "pectoralis", group: "Flight muscles", label: "Pectoralis major", info: "The biggest muscle in a flying bird, attached to the keel. It pulls the wing down on the power stroke, and in strong fliers it makes up a large share of total body weight." },
      { id: "supracoracoideus", group: "Flight muscles", label: "Supracoracoideus", info: "A deeper breast muscle that raises the wing. Its tendon runs up through a pulley-like gap between three shoulder bones (the triosseal canal) and attaches to the top of the humerus. A muscle below the wing therefore pulls it up." },
      { id: "ovary", group: "Female", label: "Ovary (left only)", sex: "f", info: "In most female birds only the left ovary develops; the right one stays tiny. In breeding season it holds a cluster of yolky follicles at different stages, and one ripens and is released at a time." },
      { id: "infundibulum", group: "Female", label: "Infundibulum", sex: "f", info: "The funnel that catches the released yolk. This is where fertilisation happens. In the domestic hen the yolk spends only about 15 minutes here." },
      { id: "magnum", group: "Female", label: "Magnum", sex: "f", info: "The longest part of the oviduct, where albumen (egg white) and the twisted chalazae cords are added. In the hen this takes about 3 hours." },
      { id: "isthmus", group: "Female", label: "Isthmus", sex: "f", info: "A short section that wraps the egg in two tough shell membranes, in a little over an hour in the hen." },
      { id: "shell-gland", group: "Female", label: "Shell gland (uterus)", sex: "f", info: "Where the egg spends most of its time, about 20 to 21 hours in the hen. Calcium carbonate is laid down as the shell, then pigments and a protective cuticle are added." },
      { id: "vagina", group: "Female", label: "Vagina", sex: "f", info: "A muscular passage from the shell gland to the cloaca. The egg turns here before it is laid." },
      { id: "testes", group: "Male", label: "Testes", sex: "m", info: "Two bean-shaped testes sit inside the body near the kidneys. They swell hugely in the breeding season and shrink again afterwards." },
      { id: "ductus", group: "Male", label: "Ductus deferens", sex: "m", info: "A coiled tube that carries sperm from each testis to the cloaca. In songbirds its end forms a swollen store (the seminal glomus) that pushes the cloaca out into a bump in breeding season." },
      { id: "cloaca", group: "Both", label: "Cloaca", info: "One shared opening for droppings, urine and eggs or sperm. Most birds mate with a brief 'cloacal kiss'. Only a few groups, such as ducks and geese, have a penis." },
    ],
  },
  respiratory: {
    key: "respiratory",
    title: "Lungs, air sacs and the syrinx",
    hint: "Tap a part, or press play to follow two breaths of air.",
    sources: ["brown1997", "elemans2015"],
    parts: [
      { id: "trachea", group: "Airway", label: "Trachea (windpipe)", info: "A long tube stiffened by complete rings of cartilage or bone, running from the throat down the neck." },
      { id: "syrinx", group: "Airway", label: "Syrinx (voice box)", info: "The bird's voice organ, found deep in the chest where the trachea splits into the two bronchi. It is not at the top like our larynx. Air flowing past it sets soft tissue folds vibrating to make sound." },
      { id: "lungs", group: "Lungs", label: "Lungs", info: "Small, stiff lungs fixed to the ribs and spine. They hardly change size. Air flows through thousands of tiny tubes called parabronchi in one direction only, which makes gas exchange very efficient." },
      { id: "sac-cervical", group: "Air sacs (front)", label: "Cervical air sacs", info: "Front (anterior) air sacs at the base of the neck. They receive air that has already passed through the lungs." },
      { id: "sac-clavicular", group: "Air sacs (front)", label: "Clavicular air sac", info: "A single front air sac around the syrinx and wishbone. Branches from it often enter the humerus, which is why the upper arm bone can be hollow." },
      { id: "sac-ant-thoracic", group: "Air sacs (front)", label: "Anterior thoracic air sacs", info: "Front air sacs in the chest. Together with the cervical and clavicular sacs they collect used air from the lungs before it is breathed out." },
      { id: "sac-post-thoracic", group: "Air sacs (back)", label: "Posterior thoracic air sacs", info: "Back (posterior) air sacs. They fill with fresh air on the in-breath and push it through the lungs on the out-breath." },
      { id: "sac-abdominal", group: "Air sacs (back)", label: "Abdominal air sacs", info: "The largest air sacs, spreading among the guts. They store fresh air, which is why air keeps moving through the lungs while the bird is breathing out." },
    ],
  },
  digestive: {
    key: "digestive",
    title: "The digestive system",
    hint: "Follow food from beak to cloaca. Tap any organ.",
    sources: ["svihus2014", "gillespie2011", "barnowltrust-pellets"],
    parts: [
      { id: "beak", group: "Mouth", label: "Beak", info: "Birds have no teeth, so the beak grabs, cracks, tears or filters food and the gizzard does the grinding." },
      { id: "tongue", group: "Mouth", label: "Tongue", info: "Usually stiff and narrow, with backward-pointing spines that help push food down the throat. Woodpeckers and hummingbirds have very specialised tongues." },
      { id: "oesophagus", group: "Foregut", label: "Oesophagus (gullet)", info: "A stretchy tube that carries food down the neck. Many birds can swallow surprisingly large items whole." },
      { id: "crop", group: "Foregut", label: "Crop", info: "A pouch of the oesophagus at the base of the neck where food can be stored before digestion. Large crops are typical of pigeons, gamebirds and parrots. Pigeons even make 'crop milk' for their chicks, while owls have no crop at all." },
      { id: "proventriculus", group: "Stomach", label: "Proventriculus (glandular stomach)", info: "The first chamber of the stomach. Its glands pour out acid and the enzyme pepsin to start chemical digestion." },
      { id: "gizzard", group: "Stomach", label: "Gizzard (muscular stomach)", info: "A thick muscular grinding mill lined with a tough layer. Seed-eaters swallow grit to help it grind, and in owls it compresses fur and bone into pellets." },
      { id: "liver", group: "Organs", label: "Liver", info: "A large two-lobed organ that makes bile for digesting fats, stores energy and processes nutrients absorbed from the gut." },
      { id: "pancreas", group: "Organs", label: "Pancreas", info: "Sits in the loop of the duodenum and releases digestive enzymes into the intestine." },
      { id: "intestine", group: "Intestines", label: "Small intestine", info: "Where most nutrients are absorbed. It is usually longer in plant and seed eaters and shorter in meat and insect eaters." },
      { id: "caeca", group: "Intestines", label: "Caeca", info: "Paired blind-ended pouches where the small and large intestines meet. They are large in plant-eating ducks, geese and gamebirds and in owls, but tiny in most songbirds." },
      { id: "rectum", group: "Intestines", label: "Large intestine (rectum)", info: "A short final section that reabsorbs water and salts." },
      { id: "cloaca", group: "Intestines", label: "Cloaca", info: "The shared chamber at the end. Birds pass urine as white uric acid paste with their droppings, which saves water." },
    ],
  },
  feather: {
    key: "feather",
    title: "Inside a feather",
    hint: "Tap a part of the feather, or the magnified view.",
    sources: ["prum2002"],
    parts: [
      { id: "calamus", group: "Shaft", label: "Calamus (quill)", info: "The hollow base of the feather, sitting in a follicle in the skin. It has no barbs." },
      { id: "rachis", group: "Shaft", label: "Rachis (shaft)", info: "The central shaft that carries the vanes. It is made of keratin, the same protein as our hair and nails." },
      { id: "vane-outer", group: "Vanes", label: "Outer vane", info: "On flight feathers the leading vane is narrow and stiff, so the feather twists in the airflow like a tiny aerofoil." },
      { id: "vane-inner", group: "Vanes", label: "Inner vane", info: "The broader trailing vane. Together the vanes form a flat, air-resistant surface." },
      { id: "barbs", group: "Microstructure", label: "Barbs", info: "The side branches that grow off the rachis on both sides. Each barb is like a mini feather with its own branches." },
      { id: "barbules-prox", group: "Microstructure", label: "Proximal barbules", info: "Barbules on the side of a barb nearer the feather base. They have ridged edges that the hooklets catch on." },
      { id: "barbules-dist", group: "Microstructure", label: "Distal barbules", info: "Barbules on the side nearer the tip. They carry the hooklets." },
      { id: "hooklets", group: "Microstructure", label: "Hooklets (hamuli)", info: "Tiny hooks that grip the next barb's barbules like Velcro. A split vane can be 'zipped' back together by preening." },
      { id: "contour", group: "Feather types", label: "Contour feathers", info: "The feathers that shape the body's outline. They are pennaceous (zipped) at the tip and fluffy at the base, so they shed rain and wind while also trapping warm air." },
      { id: "down", group: "Feather types", label: "Down feathers", info: "Fluffy feathers with no hooklets, so the barbs stay loose and trap air. They are the main insulation layer, and the first coat of many chicks." },
    ],
  },
  wing: {
    key: "wing",
    title: "Wing feather groups",
    hint: "An open wing from above. Tap a feather group.",
    sources: ["prum2002", "proctor1993"],
    parts: [
      { id: "primaries", group: "Flight feathers", label: "Primaries", info: "The long outer flight feathers attached to the hand. They act like propellers on the downstroke. Most birds have 9 to 10 on each wing." },
      { id: "secondaries", group: "Flight feathers", label: "Secondaries", info: "Flight feathers along the forearm (ulna). They form the main lifting surface of the inner wing." },
      { id: "tertials", group: "Flight feathers", label: "Tertials", info: "The innermost flight feathers near the body. They cover and protect the folded secondaries and primaries." },
      { id: "alula", group: "Flight feathers", label: "Alula", info: "Small feathers on the thumb. Raised at low speeds and when landing, they help stop the wing from stalling." },
      { id: "primary-coverts", group: "Coverts", label: "Primary coverts", info: "Feathers that cover the bases of the primaries and smooth the airflow over the hand." },
      { id: "greater-coverts", group: "Coverts", label: "Greater coverts", info: "The longest coverts, overlapping the bases of the secondaries. Bird ringers often use them to tell young birds from adults." },
      { id: "median-coverts", group: "Coverts", label: "Median coverts", info: "A middle row of coverts. Their pale tips form the wing bars on many species." },
      { id: "lesser-coverts", group: "Coverts", label: "Lesser coverts", info: "Small feathers along the leading edge that streamline the front of the wing." },
    ],
  },
};
