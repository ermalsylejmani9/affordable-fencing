const P = "https://images.pexels.com/photos";
const px = (id: number, w: number) => `${P}/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// UK fencing & landscaping imagery (Pexels).
export const images = {
  heroFence: px(5126445, 1100),     // fresh timber fence + garden
  closeboard: px(113726, 1300),     // classic UK closeboard fence panel
  atWork: px(1453499, 1200),        // working in a British back garden, painted fence
  fenceWarm: px(18832449, 1000),    // warm-lit timber fence + greenery
  topiary: px(37639780, 1000),      // manicured topiary garden + spade
  boxGarden: px(29821815, 1100),    // English box-hedge garden
  gardenPath: px(32416206, 1000),   // hedged English garden path
  hedge: px(32427439, 1000),        // hedge trimming / maintenance
} as const;
