/* ------------------------------------------------------------------
   ALL SITE TEXT LIVES HERE.
   Edit this file to change what the site says — no other code needed.
   Images: drop files into assets/work/ using the names in `image:`.
------------------------------------------------------------------- */
window.SITE = {
  name: "Thái Thảo Linh",
  alias: "CelinnK",
  tagline: "Creative by instinct, technical by practice.",
  location: "Hanoi, Vietnam",
  email: "thaithaolinh666@gmail.com",
  socials: [
    { label: "Instagram", handle: "@celestrya_ceik", url: "https://www.instagram.com/celestrya_ceik" },
    { label: "TikTok", handle: "@celestrya_ceik", url: "https://www.tiktok.com/@celestrya_ceik" }
  ],

  /* Software / tools you use. Leave empty to hide the line in the Toolkit book.
     e.g. ["Figma", "Adobe Illustrator", "Photoshop", "Premiere Pro", "Lightroom", "Procreate", "HTML/CSS"] */
  tools: [],

  /* ---------- Houses on the neighborhood map ---------- */
  places: {
    bookshop: { n: "01", name: "The Bookshop", label: "About me", href: "about.html" },
    studio:   { n: "02", name: "Studio Street", label: "Projects & Design", href: "work.html?d=projects" },
    market:   { n: "03", name: "Market Square", label: "Branding & Business", href: "work.html?d=branding" },
    darkroom: { n: "04", name: "Darkroom Lane", label: "Photo & Video", href: "work.html?d=lens" },
    post:     { n: "05", name: "Post Office", label: "Contact", href: "about.html#contact" }
  },

  /* ---------- Books in the bookshop (About page) ----------
     color: butter | green | tiffany | brown | cream
     left  = left page (inside of the cover), right = right page.  */
  chapters: [
    {
      id: "hello", spine: "Hello", cover: "Hello, I'm Linh", color: "butter",
      left: `
        <p class="kicker">Chapter 01 · Who</p>
        <h2>Thái Thảo Linh</h2>
        <p class="aka">a.k.a. <em>CelinnK</em> · Hanoi, Vietnam</p>
        <ul class="roles"><li>Designer</li><li>Photographer</li><li>Videographer</li><li>Painter</li></ul>`,
      right: `
        <p class="lede">I make things people feel — and I make sure they actually get made.</p>
        <p>I'm a self-taught visual creative working across brand identity, illustration, photography and film.
        Over the last few years I've led design for student-run projects with tens of thousands of followers,
        co-founded a folk-art initiative, and started a small sustainable fashion business.</p>
        <p>My work comes from curiosity and from ordinary life — the feelings my generation shares.
        The structure behind it comes from practice: brand guides, production runs, timelines and numbers.</p>`
    },
    {
      id: "dream", spine: "The Dream", cover: "Art that does business", color: "green",
      left: `
        <p class="kicker">Chapter 02 · Why</p>
        <h2>Art that does business.</h2>
        <blockquote>"To show the world what the Vietnamese generation is capable of — and to be part of it."</blockquote>`,
      right: `
        <p>The art that lasts is made from life — joy, pain, anger, hope. That's why it resonates,
        and that resonance is exactly what I want to bring into business.</p>
        <p>I grew up with creativity on one side and my dad's hard-working, grounded spirit on the other.
        My goal is to fuse the two: the free-flowing spirit of art with the discipline of running something real.</p>
        <p>In practice that means telling people's raw emotions, dreams and needs through products,
        brands and campaigns — work that is beautiful <em>and</em> works.</p>`
    },
    {
      id: "notes", spine: "Field Notes", cover: "Field notes", color: "tiffany",
      left: `
        <p class="kicker">Chapter 03 · Experience</p>
        <h2>Field notes.</h2>
        <p>Roles I've held — every one of them hands-on, from first sketch to show night.</p>
        <p class="hint">Visit the houses on the map for the full stories.</p>`,
      right: `
        <dl class="cv">
          <dt>Co-founder · Art Director</dt><dd><b>Du Huy</b> — reviving Vietnamese folk art. Exhibition, merch, mascot, brand system.</dd>
          <dt>Head of Design</dt><dd><b>Ngăn Bàn, Season 4</b> — sport &amp; health project, 22k followers, events covered by 7 newspapers.</dd>
          <dt>Media Team</dt><dd><b>Marie Curie Dance Club</b> — invitations and stage visuals for the musical <i>Ngõ</i>.</dd>
          <dt>Founder</dt><dd><b>Ceibonk</b> — secondhand closet sourcing quality clothes from households.</dd>
          <dt>Illustrator</dt><dd><b>Aluisio</b> — art for equality; 3rd prize, Aecesco competition.</dd>
          <dt>Content creator</dt><dd><b>@celestrya_ceik</b> — 13.2k followers on TikTok.</dd>
        </dl>`
    },
    {
      id: "toolkit", spine: "Toolkit", cover: "Creative, but technical", color: "brown",
      left: `
        <p class="kicker">Chapter 04 · Skills</p>
        <h2>Creative, but technical.</h2>
        <p>Half of the job is the idea. The other half is the system that ships it on time, on budget and on brand.</p>
        <h3>I make</h3>
        <ul class="ticks"><li>Brand identities &amp; mascots</li><li>Illustration &amp; painting</li><li>Photography — portrait, editorial, travel</li><li>Video — short-form, campaign, recap films</li></ul>`,
      right: `
        <h3>I build</h3>
        <ul class="ticks">
          <li>Design systems &amp; brand guides teams can follow</li>
          <li>Print &amp; merch production — cards, totes, stickers, keychains</li>
          <li>Stage &amp; screen visuals for live shows</li>
          <li>Campaign strategy &amp; market research</li>
          <li>Event operations for 100+ people</li>
          <li>Audience growth on social platforms</li>
        </ul>
        <div class="tools" data-tools></div>`
    },
    {
      id: "numbers", spine: "Numbers", cover: "By the numbers", color: "butter",
      left: `
        <p class="kicker">Chapter 05 · Proof</p>
        <h2>By the numbers.</h2>
        <div class="stats">
          <div><b>7+</b><span>projects led or co-led</span></div>
          <div><b>41.4k</b><span>followers across projects</span></div>
          <div><b>~14k</b><span>personal followers</span></div>
          <div><b>616k</b><span>likes on TikTok</span></div>
        </div>`,
      right: `
        <h3>Recognition</h3>
        <ul class="awards">
          <li><b>1st prize</b> — recycled-materials door piece, Marie Curie school system (4 campuses)</li>
          <li><b>Top 3</b> — "I love my school" installation</li>
          <li><b>3rd prize</b> — Aecesco art competition for equal rights</li>
          <li><b>Honorable mention</b> — Vietnamese Literature, city-level excellent students, 2025</li>
          <li><b>Featured in 7 newspapers</b> — Phá-Cinate event, Ngăn Bàn</li>
        </ul>`
    },
    {
      id: "contact", spine: "Say hi", cover: "Let's make something", color: "green",
      left: `
        <p class="kicker">Chapter 06 · Contact</p>
        <h2>Let's make something.</h2>
        <p>Open to design, illustration, photo/video and creative-strategy work — and to good conversations.</p>`,
      right: `
        <div class="contact" data-contact></div>
        <p class="signoff">Thank you for walking the aisle with me. Take care of yourself, and may beautiful things find their way to you today.</p>
        <a class="btn" href="index.html" data-go>← Back to the neighborhood</a>`
    }
  ],

  /* ---------- Work districts (work.html?d=...) ---------- */
  districts: {
    projects: {
      n: "02", name: "Studio Street", sub: "Projects & Design", ground: "#F2DB93", accent: "#81D8D0",
      intro: "Community projects where I led the design — identities, mascots, exhibitions, merch and stage visuals. Tap a building.",
      spots: [
        {
          id: "du-huy", title: "Du Huy — The Art of Connection", role: "Co-founder · Art Director", year: "2024–25",
          image: "assets/work/du-huy.jpg",
          blurb: "A youth project reviving Vietnamese folk painting and connecting people across backgrounds through it. I built the visual system from zero — typefaces, a yellow-green-pink palette and a brand guide the whole team could follow — and designed Thanh Long, a lotus-dragon mascot rooted in Vietnamese symbolism.",
          facts: ["“Pieces of Tradition” exhibition at 22 Hàng Buồm Culture & Arts Center", "10,000,000 VND raised across 2 art events", "Merch sold out at Culture Day — 60 totes, 60 keychain sets, hand-cut sticker sets", "“Tale of Kiều” tarot collaboration with Latubute Tarot"],
          tags: ["Brand identity", "Mascot", "Exhibition", "Merch"]
        },
        {
          id: "ngo", title: "Ngõ — The Lane", role: "Media team · Marie Curie Dance Club",
          image: "assets/work/ngo.jpg",
          blurb: "A dance-theatre piece about three generations of a Vietnamese family living side by side but speaking different languages. I designed invitation passes — each one the home of a character — and built moving visuals for a large stage for the first time.",
          facts: ["700+ hand-crafted invitation passes in 2 months", "Animated stage visuals synced to the story", "Full event cycle, from concept to show night"],
          tags: ["Print", "Stage visuals", "Event"]
        },
        {
          id: "ngan-ban", title: "Ngăn Bàn — Season 4", role: "Head of Design", year: "2024",
          image: "assets/work/ngan-ban.jpg",
          blurb: "A student project for health through sport. In a crowded field, I gave it a silhouette nobody else had: a mantis mascot — small, fast, flexible — and a bold neon green-yellow palette that defined the project's most successful season.",
          facts: ["22k followers", "Phá-Cinate race-and-puzzle event, covered by 7 newspapers — run through Typhoon Yagi", "Balling Jam: 44 basketball teams from across Hanoi", "105 members · 60+ runners"],
          tags: ["Mascot", "Visual identity", "Campaign", "Events"]
        },
        {
          id: "aluisio", title: "Aluisio", role: "Illustrator",
          image: "assets/work/aluisio.jpg",
          blurb: "A community project for equality and education. My series draws on the global marriage-equality movement; one piece — a coming-out story told as a door opening into light, carried up by stars — won 3rd prize at the Aecesco competition.",
          facts: ["3rd prize — Aecesco art competition"],
          tags: ["Illustration", "Advocacy"]
        }
      ]
    },
    branding: {
      n: "03", name: "Market Square", sub: "Branding & Business", ground: "#F4DF9C", accent: "#E6C463",
      intro: "Where art meets a business model — a brand I started and a strategy I wrote. Tap a stall.",
      spots: [
        {
          id: "ceibonk", title: "Ceibonk — secondhand closet", role: "Founder",
          image: "assets/work/ceibonk.jpg",
          blurb: "A secondhand fashion brand that sources quality clothing from middle-class households — pieces given away because of size or lifestyle, not wear. Every item is measured, checked and documented honestly for both donor and buyer, with care instructions and a styling tip.",
          facts: ["Fashion produces ~92M tons of textile waste a year; only ~12% is recycled", "Household sourcing = a steady, well-kept supply", "Bilingual brochures (VN / EN)"],
          tags: ["Brand", "Business model", "Sustainability"]
        },
        {
          id: "vinuni", title: "Variegating VinUni", role: "Brand strategy proposal",
          image: "assets/work/vinuni.jpg",
          blurb: "A step-by-step marketing strategy for VinUniversity: tackling the “school for the rich” perception, building a lifestyle-led brand, a two-phase student community programme, and a short-film storyboard about students drowned in scores.",
          facts: ["Perception & competitor analysis", "Marketing Club → Tutor Club programme", "Short-film storyboard", "Organic “dream school” content series"],
          tags: ["Strategy", "Research", "Storyboard"]
        }
      ]
    },
    lens: {
      n: "04", name: "Darkroom Lane", sub: "Photography & Videography", ground: "#EFD995", accent: "#5FC7BE",
      intro: "Portraits, editorial, travel and short-form video. Tap a house to look inside.",
      spots: [
        {
          id: "portraits", title: "Portraits", role: "Photographer",
          image: "assets/work/portraits.jpg",
          blurb: "Free-writing portrait series — The Minie Collection and The Vietnamese Collection, the latter shot in traditional clothing at Việt Phủ Thành Chương.",
          facts: [], tags: ["Portrait", "Styling"]
        },
        {
          id: "yearbook", title: "12E1 Yearbook", role: "Lead · yearbook design team", year: "2024",
          image: "assets/work/yearbook.jpg",
          blurb: "Class yearbook for 12E1, Marie Curie — concept, shoot and layout — plus three years running the class Instagram and recap films.",
          facts: ["120+ posts", "2 summary videos"], tags: ["Editorial", "Photo", "Video"]
        },
        {
          id: "travel", title: "Travel — China & Japan", role: "Personal",
          image: "assets/work/travel.jpg",
          blurb: "Personal travel photography — streets, light and small moments.",
          facts: [], tags: ["Travel", "Street"]
        },
        {
          id: "makxim", title: "Makxim", role: "Product research & promotion",
          image: "assets/work/makxim.jpg",
          blurb: "Product research and a promotional video campaign for Makxim.",
          facts: [], tags: ["Campaign", "Video"]
        },
        {
          id: "tiktok", title: "@celestrya_ceik", role: "Content creator",
          image: "assets/work/tiktok.jpg",
          blurb: "Make-up, photography, books and healing-journey videos.",
          facts: ["13.2k followers", "616.1k likes"], tags: ["Short-form", "Community"]
        }
      ]
    }
  }
};
