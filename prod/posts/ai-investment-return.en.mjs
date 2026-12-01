// "What is your AI investment returning?" — English version of retorno-inversion-ia.es.mjs.
export default {
  lang: "en",
  file: "en/blog/ai-investment-return.html",
  alt: "es/blog/retorno-inversion-ia.html",
  template: "en/blog/ai-observability.html",
  title: "What is your AI investment returning? A guide for the CEO and the CFO · Boss.Technology",
  description: "A simple rule to measure the return on AI: count only the results the business can verify, and measure what each one costs. A guide for the CEO and the CFO.",
  og: "/assets/blog/roi-og.jpg",
  date: "2026-12-01",
  dateText: "December 1, 2026",
  cardDate: "December 1, 2026",
  readTime: "7 min read",
  chips: ["Applied AI", "Whitepaper"],
  h1: "What is your AI investment returning? A guide for the CEO and the CFO",
  dek: "Your company already invests in artificial intelligence. The question that matters is not whether AI works, but what it is returning. This paper proposes a simple rule to answer it: count only the results the business can verify, and measure what each one costs.",
  cover: { src: "roi-hero.webp", w: 1600, h: 760 },
  card: {
    thumb: "roi-thumb.webp",
    category: "Applied AI",
    title: "What is your AI investment returning?",
    text: "A simple rule for the CEO and the CFO: count only what the business can verify, and measure what each result costs.",
    tags: ["Applied AI", "Whitepaper"],
  },
  toc: [
    ["the-question-the-board-is-asking", "The question the board is already asking"],
    ["three-blind-spots", "Three blind spots"],
    ["count-only-what-happened", "Count only what happened"],
    ["the-cfo-metric", "The CFO's metric: cost per confirmed result"],
    ["stop-paying-twice", "Stop paying twice for the same thing"],
    ["who-answers", "Who answers when AI gets it wrong"],
    ["seven-questions", "Seven questions for the next committee"],
    ["how-bzzzbx-solves-it", "How BzzzBX solves it"],
    ["how-to-start", "How to start"],
  ],
  related: ["ai-observability", "black-boxes"],
  cta: { h2: "Do you know what your AI is returning?", p: "Start with an AI audit: the inventory, confirmation rate and cost per confirmed result of each AI.", label: "Book an AI audit" },
  body: `
<p><em>Whitepaper for CEOs and CFOs · Boss.Technology</em></p>
<p>At the end, we explain how our product BzzzBX makes it possible.</p>

<h2 id="the-question-the-board-is-asking">The question the board is already asking</h2>
<p>A year ago, the conversation was whether to adopt AI. Today the budget is approved, there are pilots in several areas, and every software vendor includes "AI features" in its renewal. The board's question has changed: <em>what is all of this returning to us?</em></p>
<p>The answer usually comes as anecdotes, demos or reports from the vendor itself. None of them would survive an audit.</p>
<p>An example. A storm cancels eleven flights and the airline's AI assistant reports <em>312 passengers rebooked</em>. The next day, the reservation system tells a different story: some of those passengers never received their ticket. The compensation claims arrive a week later, and nobody links them to the AI.</p>
<p class="pst-pull">The AI didn't lie. The company simply had no way to tell what the AI said from what actually happened.</p>

<h2 id="three-blind-spots">Three blind spots</h2>
<p>Today's tools measure whether the AI is up, how fast it responds and how much it consumes. That is useful for the technology team, but it leaves three business questions unanswered:</p>
<ol>
<li><strong>How much AI are we paying for?</strong> Beyond the known projects, there is AI built into the CRM, the help desk and other licenses. It arrives with a renewal and nobody records it as an investment.</li>
<li><strong>Did what the AI says it did actually happen?</strong> A sale, a payment or a resolved case only exists if it is recorded in the system of record: the ERP, the core banking system, the reservation system.</li>
<li><strong>What does each real result cost?</strong> Including what it costs when the AI gets it wrong: misapplied discounts, complaints, compensation.</li>
</ol>

<h2 id="count-only-what-happened">Count only what happened</h2>
<p>The rule is the same one finance applies: revenue doesn't exist until it is in the books. It should be the same with AI. What the AI says it did is a <strong>claim</strong>; what the system of record shows is the <strong>confirmation</strong>.</p>
<p>Each claim is checked against the system where the result should appear, and ends in one of four states:</p>
<figure class="roi-fig">
<p class="roi-fig-t">An AI claim only counts when the record confirms it</p>
<div class="roi-flow">
<div class="roi-step"><b>The AI claims</b><span>"payment processed"</span></div>
<i class="roi-ar" aria-hidden="true"></i>
<div class="roi-step"><b>Looks for evidence</b><span>in the system of record</span></div>
<i class="roi-ar" aria-hidden="true"></i>
<div class="roi-q"><b>Is it confirmed?</b></div>
<i class="roi-ar" aria-hidden="true"></i>
<ul class="roi-out">
<li class="ok"><b>Confirmed</b><span>counts as a result</span></li>
<li class="no"><b>Contradicted</b><span>the record doesn't match</span></li>
<li class="un"><b>Unconfirmed</b><span>no evidence in time</span></li>
<li class="wait"><b>Pending</b><span>window still open: check again</span></li>
</ul>
</div>
<figcaption>Claim versus confirmation · four possible states</figcaption>
</figure>
<p>With this, the CEO and the CFO can see, for each AI, how much of what it reports is confirmed and how much is contradicted. A rising contradiction rate is the best early warning that an AI is starting to cost more than it delivers.</p>

<aside class="pst-cta"><div><b>How much of what your AI reports is confirmed?</b><span>An AI audit answers it in a few weeks, without changing vendors.</span></div><a class="btn btn--primary btn--sm" href="../contacto.html">Book an audit<span aria-hidden="true">→</span></a></aside>

<h2 id="the-cfo-metric">The CFO's metric: cost per confirmed result</h2>
<p>Vendors usually report cost per conversation or per query. That number always looks good, because it divides spend across everything the AI did, whether it helped or not.</p>
<p>The metric we propose divides the total cost, errors included, only by the results the business confirmed:</p>
<div class="roi-formula" role="math" aria-label="Cost per confirmed result equals AI cost plus the cost of its errors, divided by confirmed results">
<span class="roi-f-l">Cost per confirmed result</span><span class="roi-f-eq">=</span>
<span class="roi-frac"><span>AI cost + cost of its errors</span><span>confirmed results</span></span>
</div>
<p>And since AI is paid for every month, it is measured every month, not with an ROI calculated once. An illustrative example with a customer service assistant:</p>
<div class="roi-tw"><table class="roi-table">
<thead><tr><th>Per month</th><th>Month 1</th><th>Month 6</th></tr></thead>
<tbody>
<tr><td>Cases resolved and confirmed</td><td>4,000</td><td>5,200</td></tr>
<tr><td>Total AI cost, errors included (USD)</td><td>40,000</td><td>24,000</td></tr>
<tr class="hl"><td>Cost per confirmed result (USD)</td><td>10.00</td><td>4.62</td></tr>
</tbody></table></div>
<p>More real results at less than half the unit cost. <em>Illustrative figures.</em></p>

<h2 id="stop-paying-twice">Stop paying twice for the same thing</h2>
<p>AI is very good at discovering patterns: which customer responds to which offer, which overdue account to prioritize, which passenger to rebook first. The problem is that, once the pattern is found, the company keeps paying the AI to rediscover it on every query.</p>
<p>The alternative is to turn that pattern into a business rule that runs on its own, with no cost per query and no risk of the AI "improvising". AI is kept for what truly requires judgment: conversations, unusual cases, writing.</p>
<p>For the CFO, this means an AI spend line that goes down over time. And the resulting rule belongs to the company, not to the model provider.</p>

<h2 id="who-answers">Who answers when AI gets it wrong</h2>
<p>The more the AI acts, the more it matters who controls it. An AI that can apply discounts, block cards or contact customers is, in practice, a colleague with signing authority. And no CEO would give unlimited signing authority to a new hire.</p>
<p>The sensible approach is the same as with people: every AI with an accountable owner, spending and amount limits, human approval above a certain threshold, and the ability to restrict only the AI that goes off course without stopping operations. All with a record that lets you show an auditor what the AI decided and why.</p>

<h2 id="seven-questions">Seven questions for the next committee</h2>
<p>If the team cannot answer at least five of them with data, the AI investment is running blind.</p>
<ol class="roi-q7">
<li>How many AIs operate in the company today, including those that come inside software we already bought?</li>
<li>Who is the accountable owner of each one?</li>
<li>How much of what each AI reports is confirmed in our systems?</li>
<li>What does each confirmed result cost us, errors included?</li>
<li>How much of the AI spend is repeated work that could be a rule?</li>
<li>If an AI starts failing or overspending, how quickly do we find out and stop it?</li>
<li>If an auditor asks what an AI decided and why, can we show it?</li>
</ol>

<h2 id="how-bzzzbx-solves-it">How BzzzBX solves it</h2>
<p><strong>BzzzBX is Boss.Technology's business observability server.</strong> It connects to what the company already has (ERP, CRM, core systems, operational systems) and to every AI it uses, without replacing anything. It is installed in the customer's cloud or data center, under its own security rules. On that foundation, it applies these capabilities to AI:</p>
<div class="roi-tw"><table class="roi-table roi-caps">
<thead><tr><th>Capability</th><th>What it is, simply</th><th>Question it answers</th></tr></thead>
<tbody>
<tr><td data-h="Capability">AI Inventory</td><td data-h="What it is">Records every AI with its owner and permissions, and uncovers undeclared AI in billing and access</td><td data-h="Answers">1 and 2</td></tr>
<tr><td data-h="Capability">MOTIF</td><td data-h="What it is">Our standard for reading any AI with the same five questions: does it work?, how do people respond?, what did it do?, who is behind it?, what does it earn and cost?</td><td data-h="Answers">Compares AI from different vendors</td></tr>
<tr><td data-h="Capability">Claimed vs. Confirmed</td><td data-h="What it is">The automatic check between what the AI claims and what the systems record</td><td data-h="Answers">3</td></tr>
<tr><td data-h="Capability">Running Investment</td><td data-h="What it is">Each AI's return month by month: confirmed value, cost, cost of errors and savings achieved</td><td data-h="Answers">4</td></tr>
<tr><td data-h="Capability">Actionables</td><td data-h="What it is">Business rules that BzzzBX runs from the patterns the AI discovered</td><td data-h="Answers">5</td></tr>
<tr><td data-h="Capability">Hyper Honey</td><td data-h="What it is">Business data already organized and in context, delivered to each person and each AI only in the part their role needs</td><td data-h="Answers">Lower cost and lower exposure risk</td></tr>
<tr><td data-h="Capability">Frost Bridge</td><td data-h="What it is">The control layer between the AI and the systems: the AI proposes, BzzzBX applies limits and approvals, executes, and can restrict a single AI</td><td data-h="Answers">6 and 7</td></tr>
</tbody></table></div>
<p>The underlying idea is simple: observability establishes the truth and AI works on top of it.</p>
<blockquote>AI as the waiter, <em>not the chef.</em></blockquote>
<p>For the technical detail, see <a href="ai-observability.html">Why observability is the foundation of AI in the enterprise</a>.</p>

<h2 id="how-to-start">How to start</h2>
<p>There is no need to change vendors or models. We propose starting with an <strong>AI audit</strong>: in a few weeks, the company gets the full inventory of its AI, the confirmation rate of each one and its cost per confirmed result. With that, the committee decides where to invest more, where to adjust and where to cut.</p>
<p>From there, the company can grow toward full control of its AI, or toward a BzzzBX for the whole business.</p>
<div class="post-links"><a class="bz-more" href="../contacto.html">Book an AI audit<span aria-hidden="true">→</span></a><a class="bz-more" href="../ia-aplicada.html">Discover Applied AI<span aria-hidden="true">→</span></a><a class="bz-more" href="../productos/plataformas.html">Discover BzzzBX<span aria-hidden="true">→</span></a></div>
`,
};
