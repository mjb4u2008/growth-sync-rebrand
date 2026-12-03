import { Link } from 'react-router-dom';
import type { JournalEssay } from './types';

export const afterSaasEssay: JournalEssay = {
  slug: 'after-saas',
  title: 'After SaaS',
  excerpt: 'When a company can make its own software, what should it still buy? We think the answer starts with who can keep the work running.',
  category: 'Perspectives',
  tags: ['AI infrastructure', 'Data ownership', 'Software economics'],
  sources: [
    { label: 'Saltzer, Reed, and Clark, End-to-End Arguments in System Design (1984)', href: 'https://web.mit.edu/6.033/2002/wwwdocs/papers/endtoend.pdf' },
    { label: 'Helland, Life beyond Distributed Transactions (CIDR 2007)', href: 'https://www.cidrdb.org/cidr2007/papers/cidr07p15.pdf' },
  ],
  cover: {
    src: '/journal/after-saas.jpg',
    alt: 'An orange inlay runs through a graphite base beneath removable smoked-glass modules.',
    caption: 'The applications can change. The foundation stays with the business.',
  },
  content: <>
    <p>Imagine a merchant who gets a new support inbox up and running in a day. The team can see tickets, find orders, and draft replies. Then a refund times out. The payment provider may have accepted it. The inbox has no idea. Someone has to decide whether to try again.</p>
    <p>That decision is part of the software too. So is knowing who can approve the refund, what terms the customer bought under, and where to look when the payment record and the ticket disagree. The first version was cheap. The business still needs someone to make the whole thing work tomorrow.</p>
    <p>We think this is where the economics of SaaS begin to change. As making an application gets easier, more companies can afford software that fits how they work. What they will still pay for is the ability to run it dependably and change it without starting over.</p>

    <h2 id="what-the-subscription-bought">What the subscription bought</h2>
    <p>Horizontal SaaS made good economic sense when the cost of building software was high. One vendor could spread that cost across thousands of businesses. Each customer got a maintained product in exchange for working within a shared set of fields, roles, and workflows.</p>
    <p>Much of the work that fell outside those fields went into spreadsheets, integrations, and habits. Someone on the support team knows which orders need a manual check. Someone in finance knows when a refund appearing in the inbox can safely be counted as paid. A company replacing its software has to find those rules before it can decide which ones to keep.</p>
    <p>Generating the screens changes one line in the cost calculation. The full comparison also includes migration, validation, integration upkeep, and the cost of failures. The economics get interesting when the second application can inherit the work that made the first one dependable.</p>

    <h2 id="what-the-company-keeps">What the company keeps</h2>
    <p>We call this data localization. A business governs the records its workflows rely on, sets who can use them, and can carry that understanding into the next application. It can still use managed storage, remote models, and specialist providers. What matters is who decides which information can move and which system has the authority to change it.</p>
    <p>For the merchant, the payment provider remains authoritative about whether money moved. The business can still govern the relationship between a payment, an order, a ticket, and an approval. That relationship is what makes the records useful across tools. We wrote about how much can disappear when those relationships are lost in <Link to="/blog/your-companys-memory-should-belong-to-your-company">The end of starting over</Link>.</p>
    <p>The same principle applies to access. A support agent may see enough to propose a refund. Issuing one is a separate operation. If a manager revokes authority while a case is open, the current rule needs to govern the write. <a href="https://web.mit.edu/6.033/2002/wwwdocs/papers/endtoend.pdf">Saltzer, Reed, and Clark’s end-to-end argument</a> gives us a way to think about that boundary. A connector can confirm delivery. The workflow has to determine whether the business rule was honored.</p>

    <h2 id="how-the-harness-earns-its-keep">How the harness earns its keep</h2>
    <p>The harness is the infrastructure we’re building around this work. Start by studying how the existing software behaves and asking the people who use it about the exceptions. Turn that understanding into versioned rules, data mappings, and cases a replacement has to pass.</p>
    <p>Before the merchant switches, the new inbox can run alongside the old one with its writes disabled. It can evaluate the same orders and propose the same decisions. Where the two disagree, the team can look at the actual policy and decide whether it has uncovered a defect or a rule it wants to change.</p>
    <p>After cutover, the hard cases arrive in production. When a refund times out, retrying with the same idempotency key can protect against a second payment if the provider supports it. Otherwise the workflow needs to reconcile the outcome before attempting another write. Rolling back the inbox won’t move the money back. <a href="https://www.cidrdb.org/cidr2007/papers/cidr07p15.pdf">Pat Helland’s paper on life beyond distributed transactions</a> describes the coordination problem that shows up here.</p>
    <p>The harness should make the incident easier to investigate and the next version easier to test. The reusable pieces are the integration, the reconciliation pattern, and the test. The merchant’s customer records and policy exceptions stay within its own access rules.</p>

    <h2 id="what-will-still-be-worth-buying">What will still be worth buying</h2>
    <p>A marketplace brings the other side of a transaction. A payment network brings reach and settlement. Some services take on regulatory obligations that would be expensive for a business to assume alone. Companies will still buy those capabilities even if they use them through software they build themselves.</p>
    <p>Our thesis is most exposed to a simpler test. After the support migration, how much work does it take to add a returns portal? Can it inherit the order and approval model? How much does it cost to keep both workflows correct when policy changes or a provider fails? If each application adds a new maintenance burden, cheaper generation alone gives the business little reason to switch.</p>
    <p>We’re building Core at GrowthSync so the next workflow can start with what the business has already established. A company should be able to change the application, the model, or the runtime and still know what it promised and who can act on that promise. If you have a workflow you want to replace, <Link to="/book-a-call">book a call with us</Link>.</p>
  </>,
};
