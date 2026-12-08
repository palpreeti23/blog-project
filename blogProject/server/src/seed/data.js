// Demo content for `npm run seed`. Fictional authors, original text.
// Cover photos come from picsum.photos (free Unsplash photos) and are uploaded
// to your Cloudinary account when seeding.

export const demoAuthor = {
  name: "Maya Collins",
  email: "maya@demo.blog",
};

export const demoReader = {
  name: "Liam Carter",
  email: "liam@demo.blog",
};

// Listed newest first. The home page hero shows the 8th newest post, so the
// eighth entry (the fjords story) is the featured one.
export const demoPosts = [
  {
    title: "Read Code Before You Write It",
    category: "Technology",
    photoId: 180,
    content: `
<p>Most of us learned to program by writing: tutorials, exercises, side projects. But the skill that separates good engineers from great ones is reading. Every day you spend far more time understanding existing code than producing new lines.</p>
<h2>Start with the edges</h2>
<p>When you open an unfamiliar codebase, resist the urge to start at <code>main</code>. Look at the tests, the public API and the configuration first. They tell you what the system promises, which is more useful than how it keeps those promises.</p>
<h2>Follow one request end to end</h2>
<p>Pick a single user action, say "publish a post", and trace it through every layer. Write down each file you pass through. After one afternoon you will have a mental map that no architecture diagram can give you.</p>
<ul>
  <li>Use your editor's "go to definition" relentlessly.</li>
  <li>Read the git history of confusing lines; the commit message often explains the why.</li>
  <li>Keep a scratch file of questions and answer them as you go.</li>
</ul>
<blockquote>Code is read far more often than it is written. Optimise for the reader, and become a good one yourself.</blockquote>
<p>The next time you join a project, give yourself permission to read for a full day before you change anything. Your first pull request will be better for it.</p>`,
  },
  {
    title: "A Weeknight Kitchen: Five Ingredients, Thirty Minutes",
    category: "Food",
    photoId: 292,
    content: `
<p>Cooking on a weeknight is not about recipes. It is about a small set of reliable moves you can combine without thinking. Here are the ones that carry my week.</p>
<h2>The pantry that does the heavy lifting</h2>
<ul>
  <li>Good olive oil and flaky salt</li>
  <li>A jar of chilli crisp</li>
  <li>Lemons, garlic and an onion</li>
  <li>One kind of pasta, one kind of rice</li>
  <li>Canned chickpeas</li>
</ul>
<h2>Crispy chickpeas, any way you like</h2>
<p>Drain and dry a can of chickpeas, then fry them in a generous splash of oil until they rattle in the pan. Add sliced garlic for the last minute, finish with lemon zest and salt. Spoon them over rice, toss them through pasta, or eat them straight from the pan while the rest of dinner happens.</p>
<p>The trick is drying the chickpeas properly. Wet beans steam; dry beans crisp. Two minutes on a clean towel makes all the difference.</p>
<blockquote>A great weeknight meal is one you will actually make again next Tuesday.</blockquote>
<p>Start with this, then swap in whatever is in the fridge. Spinach, a fried egg, leftover roast vegetables: it all works.</p>`,
  },
  {
    title: "What a 200-Person Venue Teaches You About Live Music",
    category: "Music",
    photoId: 453,
    content: `
<p>Stadium shows are spectacular, but if you want to understand why people play music in front of other people, go to a small room on a Wednesday night.</p>
<h2>You can hear the decisions</h2>
<p>In a small venue, nothing is hidden by volume or production. You hear the drummer pull the tempo back when the singer needs a breath. You hear the guitarist try a different voicing in the second chorus because the first one did not land. Live music is a conversation, and in a small room you get to listen in.</p>
<h2>The audience is part of the band</h2>
<p>Two hundred people who are paying attention change how a band plays. Quiet songs get quieter. Bands take risks they would never take on a festival stage, because they can feel the room leaning in.</p>
<ul>
  <li>Arrive for the opener. Today's support act is next year's headliner.</li>
  <li>Stand near the sound desk for the best mix.</li>
  <li>Buy merch at the table; it is often how the tour pays for petrol.</li>
</ul>
<p>Find your nearest small venue, pick a band you have never heard of, and go. Worst case, you have a story. Best case, you have a new favourite band.</p>`,
  },
  {
    title: "The Quiet Power of White Space",
    category: "Design",
    photoId: 1068,
    content: `
<p>Beginners see empty space as something to fill. Experienced designers see it as the most important element on the page.</p>
<h2>Space is how we group things</h2>
<p>Our eyes read proximity as relationship. Put a label close to its input and far from the next one, and nobody needs a border to understand the form. Most cluttered interfaces are not short of space; they distribute it evenly, so nothing feels connected.</p>
<h2>Space signals confidence</h2>
<p>A single headline with room to breathe says "this matters". The same headline squeezed between three banners says "please notice me". Luxury brands understand this instinctively, which is why their pages feel calm.</p>
<ul>
  <li>Use a spacing scale (4, 8, 16, 24, 32, 48) and stick to it.</li>
  <li>Give more space <em>between</em> groups than <em>within</em> them.</li>
  <li>When a layout feels busy, remove something before you shrink anything.</li>
</ul>
<blockquote>White space is not empty. It is the part of the design that lets everything else be seen.</blockquote>`,
  },
  {
    title: "A Year of Mindful Mornings: The Habits That Actually Stuck",
    category: "Health",
    photoId: 326,
    content: `
<p>Last January I tried to overhaul my mornings: 5am alarm, cold shower, journaling, meditation and a run. It lasted nine days. This year I tried the opposite, one tiny habit at a time, and most of them are still here.</p>
<h2>What stuck</h2>
<ul>
  <li><strong>A glass of water before coffee.</strong> Easy to remember because the glass lives next to the kettle.</li>
  <li><strong>Five minutes outside.</strong> Not a walk, just standing in daylight. It noticeably helps my sleep.</li>
  <li><strong>No phone until I am dressed.</strong> The world can wait fifteen minutes.</li>
</ul>
<h2>What did not</h2>
<p>Journaling never clicked for me in the morning; it works much better at night. Meditation stuck only once I dropped it to three minutes. The lesson: if a habit keeps failing, shrink it until it cannot fail.</p>
<blockquote>Make it so small you would feel silly skipping it.</blockquote>
<p>None of this is revolutionary. That is the point. A slightly better morning, repeated three hundred times, adds up to a noticeably better year.</p>`,
  },
  {
    title: "From Side Project to Business, One Customer at a Time",
    category: "Business",
    photoId: 1,
    content: `
<p>Every founder story you read online skips the boring middle: the months where you have a working product and almost nobody using it. That middle is where businesses are actually built.</p>
<h2>Talk to people before you build more</h2>
<p>When growth stalls, the instinct is to add features. Usually the better move is to email your ten most active users and ask what they were trying to do when they signed up. Their answers will surprise you, and they will reshape your roadmap.</p>
<h2>Charge earlier than feels comfortable</h2>
<p>Free users tell you what is interesting. Paying customers tell you what is valuable. The first payment, even a small one, changes the quality of feedback overnight.</p>
<ul>
  <li>Pick one channel where your customers already gather and show up consistently.</li>
  <li>Write down every support question; the repeated ones are your next features.</li>
  <li>Measure one number that reflects real value, not vanity.</li>
</ul>
<blockquote>Do things that do not scale until you understand exactly what to scale.</blockquote>`,
  },
  {
    title: "The Slow Coffee Ritual That Fixed My Mornings",
    category: "Lifestyle",
    photoId: 1060,
    content: `
<p>For years my coffee came from a pod machine in forty seconds, and I drank it standing up while reading email. Switching to pour-over was meant to be about taste. It turned out to be about time.</p>
<h2>Four minutes of doing one thing</h2>
<p>Pour-over cannot be rushed. You heat the water, weigh the beans, grind them, rinse the filter, bloom the coffee and pour in slow circles. For four minutes your hands are busy and your mind is not. It is the closest thing to meditation I have managed to keep up.</p>
<h2>Getting started</h2>
<ul>
  <li>A simple cone dripper and paper filters</li>
  <li>A kitchen scale; the ratio matters more than the gear</li>
  <li>Fresh beans from a local roaster, ground just before brewing</li>
  <li>Start with 15 grams of coffee to 250 grams of water</li>
</ul>
<p>The coffee is better, too. But the real upgrade is starting the day with something made slowly and on purpose.</p>`,
  },
  {
    title: "Chasing Light Across the Norwegian Fjords",
    category: "Travel",
    photoId: 1015,
    content: `
<p>I went to western Norway for the mountains and came home talking about the light. In early summer the sun barely sets, and the fjords spend whole evenings in a soft, golden half-dusk that makes every view look painted.</p>
<h2>Bergen to Stavanger, slowly</h2>
<p>We skipped the fast routes and took local ferries and coastal roads, stopping wherever a view demanded it. That turned a five-hour drive into five days, and it was the best decision of the trip.</p>
<h2>Preikestolen at sunrise</h2>
<p>The famous Pulpit Rock hike is busy by mid-morning. Starting at 3am, with headlamps and a flask of coffee, we had the cliff almost to ourselves as the light crept down the Lysefjord, six hundred metres below.</p>
<ul>
  <li>Pack layers: it can be 25°C in the valley and windy and cold on the ridge.</li>
  <li>Buy food in supermarkets; restaurants are expensive everywhere.</li>
  <li>Book ferries early in July and August.</li>
  <li>Bring an eye mask. You will need it.</li>
</ul>
<blockquote>Some places you photograph. Others you simply stand in, and try to remember exactly how it felt.</blockquote>
<p>If you go, give yourself more time than you think you need. The fjords reward slowness.</p>`,
  },
  {
    title: "A Practical Guide to Designing APIs People Enjoy Using",
    category: "Technology",
    photoId: 0,
    content: `
<p>An API is a user interface for developers. The same rules apply: be consistent, be predictable, and never surprise people in ways that cost them an afternoon.</p>
<h2>Name things after what they are</h2>
<p>Use nouns for resources and let HTTP methods supply the verbs: <code>GET /posts</code>, <code>POST /posts</code>, <code>DELETE /posts/:id</code>. Avoid <code>/getAllPostsNew</code>. Your future self will thank you.</p>
<h2>Errors are part of the product</h2>
<p>A bare <code>500</code> tells the caller nothing. Return the right status code with a short, human message: <em>"Password must be at least 8 characters"</em> is a bug report the user can fix on their own.</p>
<ul>
  <li><code>400</code> for invalid input, <code>401</code> when not logged in, <code>403</code> when not allowed</li>
  <li><code>404</code> when something does not exist, <code>409</code> for conflicts</li>
  <li>Keep the error shape identical everywhere</li>
</ul>
<h2>Never trust the client</h2>
<p>If the request body says who the author is, ignore it and use the logged-in user. Validate types, not just presence. Authorisation belongs on the server, every time.</p>`,
  },
  {
    title: "Learning Piano as an Adult: Notes From the First Six Months",
    category: "Music",
    photoId: 1082,
    content: `
<p>I sat down at a piano for the first time at thirty-one. Six months in, I can play a handful of pieces badly and one of them almost well. Here is what I wish I had known on day one.</p>
<h2>Twenty minutes beats two hours</h2>
<p>Short daily practice works far better than long weekend sessions. Your fingers learn while you sleep, so frequency matters more than duration.</p>
<h2>Play music you love</h2>
<p>Exercises are useful, but motivation comes from playing songs you actually want to hear. Find simplified arrangements of your favourite pieces and let them pull you forward.</p>
<ul>
  <li>Record yourself every few weeks; progress is invisible day to day.</li>
  <li>Learn hands separately, then slowly together.</li>
  <li>Use a metronome, and set it slower than feels necessary.</li>
</ul>
<blockquote>The best time to start was twenty years ago. The second best time is tonight, for twenty minutes.</blockquote>`,
  },
];

// A couple of comments from the demo reader, keyed by post title.
export const demoComments = {
  "Chasing Light Across the Norwegian Fjords":
    "The 3am start for Preikestolen is such good advice. Adding this to my list for next summer!",
  "The Quiet Power of White Space":
    "“Remove something before you shrink anything” is going on a sticky note above my desk.",
  "Read Code Before You Write It":
    "Tracing one request end to end is exactly how I finally understood our codebase.",
};
