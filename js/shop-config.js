/* Stack Threads shop settings: the only file you need to edit to run the store.

   1. PRODUCTS  names, prices, colours and the quote printed on each one.
                Each product is drawn by the site from these settings, so a new
                design needs no photo shoot. Front and back are lists of lines;
                start a line with ^ to print it in the accent colour.
   2. CHECKOUT  the store server URL (see checkout-worker/README.md). Until it
                is set, the bag sends a "hold my order" request to the inbox.
   3. PIXELS    paste your Meta / TikTok / Google IDs here, or better, in the
                admin panel (/admin/) once the store server is connected.
*/
window.SHOP = {
  brand: 'Stack Threads',
  tagline: 'Hoodies, knits, posters and mugs for people who write code',
  currency: 'USD',
  freeShippingOver: 100,
  shippingFlat: 8,                     // dollars, charged under the free-shipping threshold
  bundle: { qty: 2, percentOff: 15 },  // 2+ items in the bag = 15% off each
  shipsIn: 'Ships in 2–3 business days',
  returns: 'Free size exchanges within 30 days',

  // The store server (checkout-worker/), e.g. 'https://stack-threads.yourname.workers.dev'.
  // It powers the admin panel at /admin/: visitor stats, orders, pixels and product settings.
  api: '',

  checkout: {
    // Stripe: the store server URL again. Empty = "hold my order" mode.
    stripeEndpoint: '',
    shopifyDomain: '',          // alternative to Stripe: e.g. 'stack-threads.myshopify.com'
    discountCode: '',           // optional code added to every checkout link
    holdEmail: 'emprezarioinc@gmail.com',
    captureLeads: true          // email the inbox when someone starts checkout, so abandoned bags can be followed up
  },

  pixels: {
    metaPixelId: '',      // Meta (Facebook / Instagram) Pixel ID
    tiktokPixelId: '',    // TikTok Pixel ID
    ga4Id: '',            // Google Analytics 4, 'G-XXXXXXX'
    googleAdsId: '',      // Google Ads, 'AW-XXXXXXXXX'
    googleAdsPurchaseLabel: '', // the label of your Purchase conversion action
    gtmId: '',            // Google Tag Manager, 'GTM-XXXXXXX' (optional)
    pinterestTagId: '',   // Pinterest Tag ID (optional)
    snapPixelId: ''       // Snapchat Pixel ID (optional)
  },

  sizes: ['M', 'L', 'XL'],
  // Posters and mugs come in one size each (the code goes on the order; the label is what shoppers see).
  typeSizes: { poster: ['18x24'], mug: ['11oz'] },
  sizeLabels: { '18x24': '18 × 24 in', '11oz': '11 oz' },
  returnsByType: { poster: 'Free replacement if it arrives damaged', mug: 'Free replacement if it arrives damaged' },

  // type: 'hoodie', 'tee', 'sweater' (knit, with binary bands; `bits` sets the digits), 'poster' (`look`, `note`, `art`) or 'mug' (front and back sides; optional `art`) · body: garment colour · ink / ink2: print colours
  // font: 'mono', 'sans' (heavy block letters) or 'pix' (pixel)
  // image: picture used by Stripe, search engines and link previews
  // photos: a product with photos shows them instead of a drawing
  products: [
    // ── Your original designs (mockup photos) ──
    { id: 'santa-hoodie', name: 'Santa Claude hoodie', type: 'hoodie', price: 68, body: '#EDE3D3', photos: ['assets/p/santa-hoodie.jpg'],
      blurb: 'The original. A pixel Santa Claude dropping down the chimney, in brick red on oatmeal.', badge: 'Original', variants: {} },
    { id: 'compact-hoodie', name: 'Claude /compact hoodie', type: 'hoodie', price: 68, body: '#2B2B2D', photos: ['assets/p/compact-hoodie.jpg'],
      blurb: 'Santa sitting on a suitcase that won’t close. Everyone who has run /compact knows the feeling.', badge: '', variants: {} },
    { id: 'wishlist-hoodie', name: 'Claude Wrote My Wishlist hoodie', type: 'hoodie', price: 68, body: '#1F4A35', photos: ['assets/p/wishlist-hoodie.jpg'],
      blurb: 'Every box already checked. Pine green with a fountain pen and a very long scroll.', badge: '', variants: {} },
    { id: 'snow-hoodie', name: 'let it snow hoodie', type: 'hoodie', price: 68, body: '#B4502A', photos: ['assets/p/snow-hoodie.jpg'],
      blurb: 'A beige CRT printing an asterisk Christmas tree after one command: > let it snow.', badge: '', variants: {} },
    { id: 'prompt-actually', name: 'Prompt Actually hoodie', type: 'hoodie', price: 68, body: '#1E4A33', photos: ['assets/p/prompt-actually.jpg'],
      blurb: 'A retro terminal with a pixel tree on screen and fairy lights around the base.', badge: '', variants: {} },
    { id: 'ship-friday', name: 'Ship It on Friday hoodie', type: 'hoodie', price: 68, body: '#1B1B1C', photos: ['assets/p/ship-friday.jpg'],
      blurb: 'Santa in sunglasses, carrying the deploy. For people who live dangerously in December.', badge: '', variants: {} },
    { id: 'silent-night', name: 'Silent Night, Loud Bugs hoodie', type: 'hoodie', price: 68, body: '#1C2446', photos: ['assets/p/silent-night.jpg'],
      blurb: 'A rubber duck in a Santa hat debugging by mug light while the bugs multiply.', badge: '', variants: {} },
    { id: 'vibe-xmas', name: 'Vibe Coding Till Xmas hoodie', type: 'hoodie', price: 68, body: '#7A1C26', photos: ['assets/p/vibe-xmas.jpg'],
      blurb: 'A gingerbread dev in headphones, shipping by the tree.', badge: '', variants: {} },
    { id: 'one-more-prompt', name: 'Just One More Prompt hoodie', type: 'hoodie', price: 68, body: '#EAE0CF', photos: ['assets/p/one-more-prompt.jpg'],
      blurb: 'An exhausted elf at 2 a.m., promising it’s the last one. It isn’t.', badge: '', variants: {} },
    { id: 'context-full', name: 'Context Window Full hoodie', type: 'hoodie', price: 68, body: '#A9C8E8', photos: ['assets/p/context-full.jpg'],
      blurb: 'A snowman squished against the window by too many presents. Ice blue.', badge: '', variants: {} },
    { id: 'agent-workshop', name: 'Agent Workshop hoodie', type: 'hoodie', price: 68, body: '#6E1E2A', photos: ['assets/p/agent-workshop.jpg'],
      blurb: 'Robot elves building a rocket under the workshop lights. Burgundy.', badge: '', variants: {} },
    { id: 'green-build', name: 'All I Want Is One Green Build hoodie', type: 'hoodie', price: 68, body: '#1E4A33', photos: ['assets/p/green-build.jpg'],
      blurb: 'A Christmas tree made of passing checks. The best present a team can get.', badge: '', variants: {} },
    { id: 'santa-knit', name: 'Santa Claude knit sweater', type: 'sweater', price: 84, body: '#EFE6D6', photos: ['assets/p/santa-knit.jpg'],
      blurb: 'The Santa Claude chimney scene, knitted, with fair isle trees and snowflakes.', badge: '', variants: {} },
    { id: 'compact-knit', name: 'Claude /compact knit sweater', type: 'sweater', price: 84, body: '#333335', photos: ['assets/p/compact-knit.jpg'],
      blurb: 'Charcoal knit with the overstuffed suitcase and a /compact command across the hem.', badge: '', variants: {} },
    { id: 'wishlist-knit', name: 'Claude Wrote My Wishlist knit sweater', type: 'sweater', price: 84, body: '#24503A', photos: ['assets/p/wishlist-knit.jpg'],
      blurb: 'Pine green knit, the wishlist scroll, and a border of trees and stars.', badge: '', variants: {} },
    { id: 'snow-knit', name: 'let it snow knit sweater', type: 'sweater', price: 84, body: '#B34A26', photos: ['assets/p/snow-knit.jpg'],
      blurb: 'Rust red knit with a terminal window full of snow and a little tree.', badge: '', variants: {} },
    // ── Drawn designs: tech quotes ──
    { id: 'works-on-my-machine', name: 'It Works On My Machine hoodie', type: 'hoodie', price: 64, body: '#22252B', ink: '#F2F4F7', ink2: '#7EE787', font: 'mono',
      front: ['it works', '^on my machine'], back: ['IT WORKS', 'ON MY', '^MACHINE'], image: 'assets/p/works-on-my-machine.png',
      blurb: 'The oldest defence in software, on heavyweight charcoal fleece. Ship the machine.', badge: 'Bestseller', variants: {} },
    { id: 'localhost', name: 'No Place Like 127.0.0.1 hoodie', type: 'hoodie', price: 64, body: '#E3E6EA', ink: '#15181D', ink2: '#2F5BFF', font: 'mono',
      front: ['^~$', 'cd ~'], back: ['THERE\'S NO', 'PLACE LIKE', '^127.0.0.1'], image: 'assets/p/localhost.png',
      blurb: 'For people whose favourite address is the one that always answers. Heather grey.', badge: '', variants: {} },
    { id: 'not-a-bug', name: 'Not A Bug hoodie', type: 'hoodie', price: 64, body: '#25345E', ink: '#FFFFFF', ink2: '#FFB454', font: 'sans',
      front: ['not a bug'], back: ['IT\'S NOT', 'A BUG.', '^IT\'S A', '^FEATURE.'], image: 'assets/p/not-a-bug.png',
      blurb: 'Release notes, but make it fashion. Navy with an amber print.', badge: '', variants: {} },
    { id: 'touch-grass', name: 'TODO: Touch Grass hoodie', type: 'hoodie', price: 64, body: '#34513A', ink: '#EAF2E3', ink2: '#B5E48C', font: 'mono',
      front: ['// TODO:', '^touch grass'], back: ['// TODO:', '^TOUCH', '^GRASS'], image: 'assets/p/touch-grass.png',
      blurb: 'A reminder you will keep pushing to the next sprint. Forest green.', badge: '', variants: {} },
    { id: 'merge-conflicts', name: 'Merge Conflicts Build Character hoodie', type: 'hoodie', price: 64, body: '#D9E0E7', ink: '#15181D', ink2: '#D7263D', font: 'mono',
      front: ['<<<<<<< HEAD'], back: ['<<<<<<< HEAD', 'MERGE CONFLICTS', '^BUILD CHARACTER', '>>>>>>> main'], image: 'assets/p/merge-conflicts.png',
      blurb: 'Every rebase makes you stronger. Pale steel with a red resolution.', badge: 'New', variants: {} },
    { id: 'deploy-friday', name: 'I Deploy On Fridays hoodie', type: 'hoodie', price: 64, body: '#A8382C', ink: '#FFF3E8', ink2: '#15181D', font: 'sans',
      front: ['git push', '^--friday'], back: ['I DEPLOY', 'ON', '^FRIDAYS'], image: 'assets/p/deploy-friday.png',
      blurb: 'For people who live dangerously and keep the rollback script open. Brick red.', badge: '', variants: {} },
    { id: 'exit-zero', name: 'Exit 0 hoodie', type: 'hoodie', price: 64, body: '#123F40', ink: '#E6FFFB', ink2: '#5EEAD4', font: 'mono',
      front: ['$ echo $?', '^0'], back: ['EXIT 0', '^ALL TESTS', '^PASSED'], image: 'assets/p/exit-zero.png',
      blurb: 'The best number in computing, in deep teal. Wear it on green-build days.', badge: '', variants: {} },
    { id: 'while-alive', name: 'while (alive) hoodie', type: 'hoodie', price: 64, body: '#45386F', ink: '#F3EFFF', ink2: '#FFD166', font: 'mono',
      front: ['while (alive) {', '^  code();', '}'], back: ['while (alive) {', '  eat();', '  sleep();', '^  code();', '}'], image: 'assets/p/while-alive.png',
      blurb: 'The whole life loop, no exit condition. Grape purple with a gold call.', badge: '', variants: {} },
    { id: 'hello-world', name: 'Hello, World. tee', type: 'tee', price: 32, body: '#FAFAFA', ink: '#15181D', ink2: '#2F5BFF', font: 'mono',
      front: ['^>', 'Hello, World.'], back: ['printf(', '^"hello, world\\n"', ');'], image: 'assets/p/hello-world.png',
      blurb: 'Where every one of us started. Clean white tee, blue prompt.', badge: '', variants: {} },
    { id: 'sleep-not-found', name: '404 Sleep Not Found tee', type: 'tee', price: 32, body: '#22252B', ink: '#F2F4F7', ink2: '#FF7B72', font: 'sans',
      front: ['^404'], back: ['^404', 'SLEEP', 'NOT FOUND'], image: 'assets/p/sleep-not-found.png',
      blurb: 'For on-call weeks and launch nights. Charcoal with a coral 404.', badge: '', variants: {} },
    { id: 'code-coffee-repeat', name: 'Code. Coffee. Repeat. tee', type: 'tee', price: 32, body: '#7A5137', ink: '#FFF4E6', ink2: '#FFD7A8', font: 'mono',
      front: ['code.', 'coffee.', '^repeat.'], back: ['for (;;) {', '  code();', '  coffee();', '^}'], image: 'assets/p/code-coffee-repeat.png',
      blurb: 'The infinite loop most of us actually run. Espresso brown.', badge: '', variants: {} },
    { id: 'dark-mode', name: 'Dark Mode Only tee', type: 'tee', price: 32, body: '#131518', ink: '#8B95A5', ink2: '#FFFFFF', font: 'sans',
      front: ['^dark mode'], back: ['DARK', 'MODE', '^ONLY'], image: 'assets/p/dark-mode.png',
      blurb: 'Light themes need not apply. Black on black with a white hit.', badge: '', variants: {} },
    { id: 'ctrl-z-knit', name: 'Ctrl+Z knit sweater', type: 'sweater', price: 84, body: '#2A2D34', ink: '#E8E9EC', ink2: '#FFD166', font: 'pix',
      front: ['CTRL', '^+Z'], back: ['UNDO', '^EVERYTHING'], image: 'assets/p/ctrl-z-knit.png',
      blurb: 'For the days you wish had version control. Charcoal knit with gold binary bands.', badge: '', variants: {} },
    { id: 'cozy-mode-knit', name: 'Cozy Mode knit sweater', type: 'sweater', price: 84, body: '#2E4A3B', ink: '#F1E9DA', ink2: '#E0A458', font: 'pix',
      front: ['COZY', 'MODE', '^ON'], back: ['cozy_mode', '^= true;'], image: 'assets/p/cozy-mode-knit.png',
      blurb: 'A feature flag you can wear. Pine green knit, warm enough for a cold office.', badge: 'New', variants: {} },
    { id: 'out-of-office-knit', name: 'Out Of Office knit sweater', type: 'sweater', price: 84, body: '#5C2230', ink: '#F7E7E1', ink2: '#F2C14E', font: 'pix',
      front: ['OUT OF', '^OFFICE'], back: ['AUTO-REPLY:', '^AFK'], image: 'assets/p/out-of-office-knit.png',
      blurb: 'Set your status in wool. Burgundy knit for days with no standup.', badge: '', variants: {} },
    { id: 'binary-hi-knit', name: 'Binary Hi knit sweater', type: 'sweater', price: 84, body: '#E7DFD2', ink: '#22252B', ink2: '#2F5BFF', font: 'pix',
      front: ['01001000', '^01001001'], back: ['HI', '^IN BINARY'], image: 'assets/p/binary-hi-knit.png', bits: '0100100001001001',
      blurb: 'It says hi, if you can read it. Oatmeal knit with a blue byte.', badge: '', variants: {} },
    // ── Posters: 18 × 24 in prints. look: 'type' (big type), 'term' (terminal window), 'diff', 'pix' (pixel art + type), 'warn' (hazard border) ──
    { id: 'ship-it-poster', name: 'Ship It poster', type: 'poster', price: 30, body: '#F2EDE4', ink: '#15181D', ink2: '#D7263D', font: 'sans', look: 'type',
      front: ['SHIP', '^IT.'], note: '$ git push origin main', image: 'assets/p/ship-it-poster.png',
      blurb: 'Two words, very large, for the wall behind your monitor. Off-white with a red full stop.', badge: 'New', variants: {} },
    { id: 'works-in-prod-poster', name: 'Works In Production poster', type: 'poster', price: 30, body: '#0F1720', ink: '#E6EDF3', ink2: '#7EE787', font: 'mono', look: 'diff',
      front: ['@@ -1,2 +1,2 @@', '- works on', '- my machine', '+ works in', '+ production'], note: 'git diff HEAD~1', image: 'assets/p/works-in-prod-poster.png',
      blurb: 'The best diff anyone ever merged, set as a code review on deep navy.', badge: '', variants: {} },
    { id: 'ten-kinds-poster', name: '10 Kinds Of People poster', type: 'poster', price: 30, body: '#1C2446', ink: '#F3EFFF', ink2: '#FFD166', font: 'sans', look: 'type',
      front: ['THERE ARE', '^10', 'KINDS OF', 'PEOPLE'], note: 'those who read binary, and those who do not', image: 'assets/p/ten-kinds-poster.png',
      blurb: 'The binary joke, in heavy block type with a gold 10. Midnight blue.', badge: '', variants: {} },
    { id: 'duck-poster', name: 'Rubber Duck Debugging poster', type: 'poster', price: 30, body: '#2F5BFF', ink: '#FFFFFF', ink2: '#FFD43B', font: 'pix', look: 'pix', art: 'duck',
      front: ['EXPLAIN IT', '^TO THE DUCK'], note: 'it works every time', image: 'assets/p/duck-poster.png',
      blurb: 'A pixel rubber duck, the best listener on any team. Electric blue.', badge: '', variants: {} },
    { id: 'git-blame-poster', name: 'git blame poster', type: 'poster', price: 30, body: '#15181D', ink: '#E6EDF3', ink2: '#7EE787', font: 'mono', look: 'term',
      front: ['$ git blame app.js', '^it was you.', '', '$ git log -1', '^also you.'], note: 'blame responsibly', image: 'assets/p/git-blame-poster.png',
      blurb: 'A terminal session everyone has lived through. Near black with green output.', badge: '', variants: {} },
    { id: 'fix-things-poster', name: 'Move Fast And Fix Things poster', type: 'poster', price: 30, body: '#FFB454', ink: '#15181D', ink2: '#8A2A1F', font: 'sans', look: 'type',
      front: ['MOVE FAST', '^AND FIX', '^THINGS'], note: 'then write the postmortem', image: 'assets/p/fix-things-poster.png',
      blurb: 'The grown-up version of the motto. Warm amber with rust-red type.', badge: '', variants: {} },
    { id: 'dont-touch-poster', name: 'It Works, Don’t Touch It poster', type: 'poster', price: 30, body: '#FFD43B', ink: '#15181D', ink2: '#15181D', font: 'sans', look: 'warn',
      front: ['IT WORKS.', 'DON\'T', 'TOUCH IT.'], note: 'nobody knows why', image: 'assets/p/dont-touch-poster.png',
      blurb: 'A safety sign for the legacy service nobody understands. Hazard yellow.', badge: '', variants: {} },
    { id: 'read-error-poster', name: 'Read The Error Message poster', type: 'poster', price: 30, body: '#E3E6EA', ink: '#15181D', ink2: '#D7263D', font: 'mono', look: 'type',
      front: ['^Error:', 'read the', 'error message'], note: 'it usually tells you', image: 'assets/p/read-error-poster.png',
      blurb: 'Advice for every junior, and every senior on a Monday. Pale steel with a red Error.', badge: '', variants: {} },
    { id: 'console-log-poster', name: 'console.log Debugging poster', type: 'poster', price: 30, body: '#45386F', ink: '#F3EFFF', ink2: '#FFD166', font: 'mono', look: 'term',
      front: ['console.log("here")', 'console.log("here 2")', 'console.log("???")', '^console.log("why")'], note: 'the debugger was right there', image: 'assets/p/console-log-poster.png',
      blurb: 'The four stages of debugging, in order. Grape purple with a gold last line.', badge: '', variants: {} },
    { id: 'commitmas-poster', name: 'Merry Commitmas poster', type: 'poster', price: 30, body: '#1E4A33', ink: '#F3EFE0', ink2: '#FF6B6B', font: 'pix', look: 'pix', art: 'tree',
      front: ['MERRY', '^COMMITMAS'], note: 'git commit -m "ho ho ho"', image: 'assets/p/commitmas-poster.png',
      blurb: 'A pixel Christmas tree for the holiday drop. Pine green with red lights.', badge: 'Christmas', variants: {} },
    { id: 'tabs-spaces-poster', name: 'Tabs vs Spaces poster', type: 'poster', price: 30, body: '#D7263D', ink: '#FFF3E8', ink2: '#15181D', font: 'sans', look: 'type',
      front: ['TABS', '^VS', 'SPACES'], note: 'choose wisely, then never speak of it', image: 'assets/p/tabs-spaces-poster.png',
      blurb: 'The oldest argument in the office, settled by nobody. Signal red.', badge: 'New', variants: {} },
    { id: 'found-bug-poster', name: 'Found The Bug poster', type: 'poster', price: 30, body: '#E3E6EA', ink: '#15181D', ink2: '#D7263D', font: 'pix', look: 'pix', art: 'bug',
      front: ['FOUND', '^THE BUG'], note: 'it was a missing semicolon', image: 'assets/p/found-bug-poster.png',
      blurb: 'A pixel bug, finally caught. Pale steel with a red-and-black beetle.', badge: '', variants: {} },
    { id: 'moon-deploy-poster', name: 'Deploy To The Moon poster', type: 'poster', price: 30, body: '#15181D', ink: '#F2F4F7', ink2: '#FFB454', font: 'pix', look: 'pix', art: 'rocket',
      front: ['DEPLOY', '^TO THE MOON'], note: 'kubectl apply -f moon.yaml', image: 'assets/p/moon-deploy-poster.png',
      blurb: 'A pixel rocket for launch day. Night black with an amber trail.', badge: '', variants: {} },
    { id: 'snow-fn-poster', name: 'let it snow() poster', type: 'poster', price: 30, body: '#1C2446', ink: '#F3EFFF', ink2: '#A9C8E8', font: 'pix', look: 'pix', art: 'snowman',
      front: ['LET IT', '^SNOW()'], note: 'while (december) snow();', image: 'assets/p/snow-fn-poster.png',
      blurb: 'A pixel snowman calling a function. Midnight blue for the holiday drop.', badge: 'Christmas', variants: {} },
    { id: 'coffee-powered-poster', name: 'Powered By Coffee poster', type: 'poster', price: 30, body: '#7A5137', ink: '#FFF4E6', ink2: '#FFD7A8', font: 'pix', look: 'pix', art: 'cup',
      front: ['POWERED', '^BY COFFEE'], note: 'uptime depends on refills', image: 'assets/p/coffee-powered-poster.png',
      blurb: 'A steaming pixel mug, the real power supply. Espresso brown.', badge: '', variants: {} },
    { id: 'drop-monday-poster', name: 'DROP TABLE monday poster', type: 'poster', price: 30, body: '#123F40', ink: '#E6FFFB', ink2: '#5EEAD4', font: 'mono', look: 'term',
      front: ['> DROP TABLE monday;', '^Query OK, 0 rows', '^affected'], note: 'if only it were that easy', image: 'assets/p/drop-monday-poster.png',
      blurb: 'A SQL wish for the start of every week. Deep teal terminal.', badge: '', variants: {} },
    { id: 'regex-poster', name: 'Two Problems poster', type: 'poster', price: 30, body: '#B4502A', ink: '#FFF3E8', ink2: '#FFD166', font: 'mono', look: 'type',
      front: ['/regex/', 'now you have', '^2 problems'], note: 'a classic, since 1997', image: 'assets/p/regex-poster.png',
      blurb: 'The regex joke every developer learns the hard way. Rust red with gold.', badge: '', variants: {} },
    { id: 'naughty-nice-poster', name: 'Naughty To Nice poster', type: 'poster', price: 30, body: '#6E1E2A', ink: '#F7E7E1', ink2: '#B5E48C', font: 'mono', look: 'diff',
      front: ['@@ -24,1 +24,1 @@', '- naughty', '+ nice'], note: 'approved by santa, 1 reviewer', image: 'assets/p/naughty-nice-poster.png',
      blurb: 'The one pull request that matters in December. Burgundy.', badge: 'Christmas', variants: {} },
    { id: 'prod-db-poster', name: 'Production Database poster', type: 'poster', price: 30, body: '#FF8C1A', ink: '#15181D', ink2: '#15181D', font: 'sans', look: 'warn',
      front: ['CAUTION', 'PRODUCTION', 'DATABASE'], note: 'no SELECT * after 5 pm', image: 'assets/p/prod-db-poster.png',
      blurb: 'A warning sign for the server room, or the laptop with prod credentials. Safety orange.', badge: '', variants: {} },
    { id: 'lgtm-poster', name: 'LGTM poster', type: 'poster', price: 30, body: '#2DA44E', ink: '#FFFFFF', ink2: '#FFFFFF', font: 'sans', look: 'type',
      front: ['LGTM'], note: 'looks good to me (did not read it)', image: 'assets/p/lgtm-poster.png',
      blurb: 'Four letters, approved. Merge-button green.', badge: '', variants: {} },
    // ── Mugs: 11 oz ceramic, printed on both sides ──
    { id: 'first-dependency-mug', name: 'First Dependency mug', type: 'mug', price: 18, body: '#F7F7F5', ink: '#15181D', ink2: '#2F5BFF', font: 'mono',
      front: ['import', '^coffee'], back: ['// the first', '// dependency'], image: 'assets/p/first-dependency-mug.png',
      blurb: 'Nothing else loads until this does. White ceramic, blue import.', badge: 'New', variants: {} },
    { id: 'bug-mug', name: 'Not A Bug mug', type: 'mug', price: 18, body: '#25345E', ink: '#FFFFFF', ink2: '#FFB454', font: 'sans',
      front: ['NOT A BUG.', '^A MUG.'], back: ['FEATURE', 'REQUEST:', '^REFILL'], image: 'assets/p/bug-mug.png',
      blurb: 'The feature you actually wanted. Navy with an amber print.', badge: '', variants: {} },
    { id: 'ok-mug', name: '200 OK mug', type: 'mug', price: 18, body: '#F7F7F5', ink: '#15181D', ink2: '#2DA44E', font: 'sans',
      front: ['^200', 'OK'], back: ['HTTP/1.1', '^200 OK'], image: 'assets/p/ok-mug.png',
      blurb: 'Everything is fine, and the status code agrees. White with a green 200.', badge: '', variants: {} },
    { id: 'commit-coffee-mug', name: 'git commit coffee mug', type: 'mug', price: 18, body: '#22252B', ink: '#F2F4F7', ink2: '#7EE787', font: 'mono',
      front: ['git commit', '^-m "coffee"'], back: ['$ git push', '^origin mug'], image: 'assets/p/commit-coffee-mug.png',
      blurb: 'Small commits, many of them, all day. Charcoal with green type.', badge: '', variants: {} },
    { id: 'cdd-mug', name: 'Caffeine-Driven Development mug', type: 'mug', price: 18, body: '#7A5137', ink: '#FFF4E6', ink2: '#FFD7A8', font: 'sans',
      front: ['CAFFEINE', 'DRIVEN', '^DEV'], back: ['CDD', '^SINCE 9 AM'], image: 'assets/p/cdd-mug.png',
      blurb: 'The methodology every team really follows. Espresso brown.', badge: '', variants: {} },
    { id: 'compiling-mug', name: 'Do Not Disturb, Compiling mug', type: 'mug', price: 18, body: '#F7F7F5', ink: '#15181D', ink2: '#D7263D', font: 'mono',
      front: ['^// do not', '^// disturb', 'compiling...'], back: ['[######....]', '^62%'], image: 'assets/p/compiling-mug.png',
      blurb: 'Hold it up when someone walks over mid-build. White with red comments.', badge: '', variants: {} },
    { id: 'sudo-refill-mug', name: 'sudo refill mug', type: 'mug', price: 18, body: '#123F40', ink: '#E6FFFB', ink2: '#5EEAD4', font: 'mono',
      front: ['$ sudo', '^refill'], back: ['[sudo] password', '^for coffee:'], image: 'assets/p/sudo-refill-mug.png',
      blurb: 'Root access to the coffee machine. Deep teal.', badge: '', variants: {} },
    { id: 'duck-mug', name: 'Rubber Duck mug', type: 'mug', price: 18, body: '#F7F7F5', ink: '#15181D', ink2: '#2F5BFF', font: 'pix', art: 'duck',
      front: ['TELL ME', '^EVERYTHING'], back: ['^QUACK.'], image: 'assets/p/duck-mug.png',
      blurb: 'A pixel duck that listens while you explain the bug out loud. White ceramic.', badge: '', variants: {} },
    { id: 'tests-pass-mug', name: 'Silent Night, Tests Pass mug', type: 'mug', price: 18, body: '#7A1C26', ink: '#FFF3E8', ink2: '#B5E48C', font: 'mono',
      front: ['silent night', '^all tests pass'], back: ['^412 passing', '0 failing'], image: 'assets/p/tests-pass-mug.png',
      blurb: 'The holiday wish of every on-call engineer. Cranberry red.', badge: 'Christmas', variants: {} },
    { id: 'rest-mug', name: 'GET /rest mug', type: 'mug', price: 18, body: '#E3E6EA', ink: '#15181D', ink2: '#2F5BFF', font: 'mono',
      front: ['GET', '^/rest'], back: ['204', '^No Content'], image: 'assets/p/rest-mug.png',
      blurb: 'A request for the weekend. Pale grey with a blue endpoint.', badge: '', variants: {} }
  ],

  // Shown under the product, per type.
  details: {
    hoodie: [
      ['Fabric', '400 gsm brushed cotton fleece, 80% cotton / 20% polyester. Heavy, soft inside, holds its shape.'],
      ['Fit', 'Relaxed, with dropped shoulders. Take your usual size; size down for a closer fit.'],
      ['Print', 'Screen printed, so it won’t crack or peel.'],
      ['Care', 'Wash cold inside out. Tumble dry low or hang dry.']
    ],
    sweater: [
      ['Fabric', 'Knitted cotton-acrylic blend, warm without the itch.'],
      ['Fit', 'Classic crew neck with ribbed cuffs and hem. Take your usual size.'],
      ['Design', 'Knitted in, not printed, so it never fades or cracks.'],
      ['Care', 'Hand wash or machine wash cold on a gentle cycle. Dry flat.']
    ],
    tee: [
      ['Fabric', '220 gsm combed cotton. Thick enough that it won’t go see-through, soft from the first wear.'],
      ['Fit', 'Regular fit, slightly boxy. Take your usual size.'],
      ['Print', 'Screen printed, so it won’t crack or peel.'],
      ['Care', 'Wash cold inside out. Tumble dry low.']
    ],
    poster: [
      ['Print', '18 × 24 in giclée print on 230 gsm matte archival paper. Deep blacks, colours that don’t fade.'],
      ['Frame', 'Sold unframed. Fits any standard 18 × 24 in frame.'],
      ['Shipping', 'Rolled in a sturdy tube, so it arrives without creases.']
    ],
    mug: [
      ['Size', '11 oz glossy ceramic, a design on each side.'],
      ['Print', 'Fired-on print that won’t fade or peel.'],
      ['Care', 'Dishwasher and microwave safe.']
    ]
  },

  // Chest width and body length in inches, laid flat, per type.
  sizeChart: {
    hoodie: [['M', 22.5, 28], ['L', 24, 29], ['XL', 25.5, 30]],
    sweater: [['M', 22, 27.5], ['L', 23.5, 28.5], ['XL', 25, 29.5]],
    tee: [['M', 20.5, 29], ['L', 22, 30], ['XL', 23.5, 31]]
  }
};
