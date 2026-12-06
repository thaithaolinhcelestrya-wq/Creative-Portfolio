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
    { label: "TikTok", handle: "@celestryabuttom", url: "https://www.tiktok.com/@celestryabuttom" }
  ],

  /* Software / tools you use. Leave empty to hide the line in the Toolkit book.
     e.g. ["Figma", "Adobe Illustrator", "Photoshop", "Premiere Pro", "Lightroom", "Procreate", "HTML/CSS"] */
  tools: [],

  /* ---------- Houses on the neighborhood map ---------- */
  places: {
    bookshop: { n: "01", name: "The Bookshop", label: "About me", href: "about.html" },
    studio:   { n: "02", name: "Studio Street", label: "Projects & Design", href: "work.html?d=projects" },
    market:   { n: "03", name: "Market Square", label: "Branding & Business", href: "work.html?d=branding" },
    darkroom: { n: "04", name: "Darkroom Lane", label: "Personal", href: "work.html?d=lens" },
    post:     { n: "05", name: "Post Office", label: "Contact", href: "about.html#contact" },
    records:  { n: "06", name: "The Record Room", label: "All work", href: "records.html" }
  },

  /* ---------- Books in the bookshop (About page) ----------
     color: butter | green | tiffany | brown | cream
     left  = left page (inside of the cover), right = right page.  */
  chapters: [
    {
      id: "hello", spine: "Hello", cover: "Hello, I'm Linh", color: "butter", photo: "assets/work/ngan-ban-1.jpg",
      left: `
        <p class="kicker">Chapter 01 Â· Who</p>
        <h2>Thái Thảo Linh</h2>
        <p class="aka">a.k.a. <em>CelinnK</em> Â· Hanoi, Vietnam</p>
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
      id: "dream", spine: "The Dream", cover: "Art that does business", color: "green", photo: "assets/canva/f9b7311060343336eed94568001b373d.jpg",
      left: `
        <p class="kicker">Chapter 02 Â· Why</p>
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
      id: "notes", spine: "Field Notes", cover: "Field notes", color: "tiffany", photo: "assets/work/ceibonk-0.jpg",
      left: `
        <p class="kicker">Chapter 03 Â· Experience</p>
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
          <dt>Content creator</dt><dd><b>@celestryabuttom</b> — 23k followers on TikTok.</dd>
        </dl>`
    },
    {
      id: "toolkit", spine: "Toolkit", cover: "Creative, but technical", color: "brown",
      left: `
        <p class="kicker">Chapter 04 Â· Skills</p>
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
        <p class="kicker">Chapter 05 Â· Proof</p>
        <h2>By the numbers.</h2>
        <div class="stats">
          <div><b>7+</b><span>projects led or co-led</span></div>
          <div><b>41.4k</b><span>followers across projects</span></div>
          <div><b>23k</b><span>TikTok followers</span></div>
          <div><b>890k</b><span>likes on TikTok</span></div>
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
      id: "contact", spine: "Say hi", cover: "Let's make something", color: "green", photo: "assets/canva/5423ab874a3029bd3899404308e75c35.jpg",
      left: `
        <p class="kicker">Chapter 06 Â· Contact</p>
        <h2>Let's make something.</h2>
        <p>Open to design, illustration, photo/video and creative-strategy work — and to good conversations.</p>
        <div class="tiktok" data-tiktok></div>`,
      right: `
        <div class="contact" data-contact></div>
        <p class="signoff">Thank you for walking the aisle with me. Take care of yourself, and may beautiful things find their way to you today.</p>
        <a class="btn" href="index.html" data-go>â† Back to the neighborhood</a>`
    }
  ],

  /* ---------- Work districts (work.html?d=...) ---------- */
  districts: {
    projects: {
      n: "02", name: "Studio Street", sub: "Projects & Design", ground: "#DFED9D", accent: "#A3F0FF",
      intro: "Community projects where I led the design — identities, mascots, exhibitions, merch and stage visuals. Tap a building.",
      spots: [
        {
          id: "du-huy", title: "Du Huy — The Art of Connection", role: "Co-founder · Art Director", year: "2024–25",
          image: "assets/work/du-huy-0.jpg",
          gallery: ["assets/work/du-huy-0.jpg", "assets/work/du-huy-1.jpg", "assets/work/du-huy-2.jpg", "assets/work/du-huy-3.jpg", "assets/work/du-huy-4.jpg", "assets/work/du-huy-5.png", "assets/work/du-huy-6.jpg"],
          blurb: "Reviving Vietnamese folk painting. I built the brand from zero and designed the lotus-dragon mascot, Thanh Long.",
          facts: ["Exhibition at 22 Hàng Buồm", "10M VND raised", "Merch sold out"],
          tags: ["Brand identity", "Mascot", "Exhibition", "Merch"]
        },
        {
          id: "ngo", title: "Ngõ — The Lane", role: "Media team · Marie Curie Dance Club",
          image: "assets/work/ngo-0.jpg",
          gallery: ["assets/work/ngo-0.jpg", "assets/work/ngo-1.jpg"],
          blurb: "A dance-theatre piece about three generations of one family. I designed the invitation passes and the stage visuals.",
          facts: ["700+ handmade passes", "Stage visuals"],
          tags: ["Print", "Stage visuals", "Event"]
        },
        {
          id: "ngan-ban", title: "Ngăn Bàn — Season 4", role: "Head of Design", year: "2024",
          image: "assets/work/ngan-ban-1.jpg",
          gallery: ["assets/work/ngan-ban-1.jpg", "assets/work/ngan-ban-0.jpg", "assets/work/ngan-ban-2.jpg"],
          blurb: "A student sport & health project. I gave it a mantis mascot and a bold neon palette for its biggest season.",
          facts: ["22k followers", "7 newspapers", "44 basketball teams"],
          tags: ["Mascot", "Visual identity", "Campaign", "Events"]
        },
        {
          id: "aluisio", title: "Aluisio", role: "Illustrator",
          image: "assets/work/aluisio-0.jpg",
          gallery: ["assets/work/aluisio-0.jpg"],
          blurb: "Illustrations for equality and education, inspired by the marriage-equality movement.",
          facts: ["3rd prize · Aecesco"],
          tags: ["Illustration", "Advocacy"]
        }
      ]
    },
    branding: {
      n: "03", name: "Market Square", sub: "Branding & Business", ground: "#DFED9D", accent: "#C6D966",
      intro: "Where art meets a business model — a brand I started and a strategy I wrote. Tap a stall.",
      spots: [
        {
          id: "ceibonk", title: "Ceibonk — secondhand closet", role: "Founder",
          image: "assets/work/ceibonk-0.jpg",
          gallery: ["assets/work/ceibonk-0.jpg", "assets/work/ceibonk-1.jpg", "assets/work/ceibonk-2.jpg"],
          blurb: "A secondhand closet sourcing quality clothes from households, every item checked and documented honestly.",
          facts: ["Household sourcing", "Every item checked", "VN / EN brochures"],
          tags: ["Brand", "Business model", "Sustainability"]
        }
      ]
    },
    lens: {
      n: "04", name: "Darkroom Lane", sub: "Personal — photo, video & art", ground: "#E3F0A6", accent: "#7FD9EA",
      intro: "My own work: portraits, travel, painting, video and my TikTok channel. Tap a house to look inside.",
      spots: [
        {
          id: "personal", title: "Personal", role: "Photographer · painter · content creator",
          image: "assets/work/portraits-1.jpg",
          gallery: ["assets/work/portraits-1.jpg", "assets/work/portraits-2.jpg", "assets/work/aluisio-0.jpg"],
          blurb: "Portraits, travel, painting and product video.",
          facts: ["Portraits", "China & Japan", "Makxim video"],
          tags: ["Portrait", "Travel", "Painting", "Video"]
        },
        {
          id: "tiktok", title: "Celestrya is the old Tôm", role: "Content creator · @celestryabuttom",
          image: "assets/tiktok/avatar.jpg",
          blurb: "Late-night talks, songs and books. I'm learning with y'all too.",
          facts: ["22.8k followers", "889.8k likes"],
          tags: ["TikTok", "Short-form", "Community"],
          tiktok: {
            url: "https://www.tiktok.com/@celestryabuttom",
            handle: "@celestryabuttom",
            stats: [["22.8K", "followers"], ["889.8K", "likes"], ["88", "following"]],
            bio: "Im learning with yall too. We will learn together.",
            posts: [
              ["video/7712134643058871559", "7712134643058871559.avif", "795"],
              ["video/7702456645082680584", "", "368"],
              ["photo/7662734085940415764", "7662734085940415764.jpg", "7.9K"],
              ["video/7657574623328013588", "7657574623328013588.avif", "273.6K"],
              ["video/7652696046643989780", "7652696046643989780.avif", "13.5K"],
              ["video/7652352859031276820", "7652352859031276820.avif", "5K"],
              ["video/7647643506130898197", "7647643506130898197.avif", "12.1K"],
              ["video/7644951092937116948", "7644951092937116948.avif", "78.6K"],
              ["video/7644629836081810709", "7644629836081810709.avif", "26.6K"]
            ]
          }
        }
      ]
    }
  }
};
