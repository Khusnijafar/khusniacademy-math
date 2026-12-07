// ==========================================================================
// KHUSNI ACADEMY · MATEMATIKA — i18n/bab2.js
// English translations for bab2-barisan-deret.html (Grade X Ch. 02:
// Sequences & Series — National Curriculum + Cambridge 0580/0606/9709 + OSN).
// Every LaTeX backslash is double-escaped to prevent JS control characters.
// ==========================================================================

(function () {
  'use strict';

  window.KA_I18N_EN = Object.assign(window.KA_I18N_EN || {}, {
    // Hero & breadcrumb
    'b2.bc': 'Ch. 02 &middot; Sequences &amp; Series',
    'b2.eye': 'Grade X &middot; Ch. 02 &middot; National Curriculum &amp; Cambridge',
    'b2.h1': 'Sequences &amp; Series: The Architecture of Patterns from Finite to Infinite',
    'b2.sub': 'Derive Arithmetic (AP) and Geometric (GP) Progression formulas from first principles like Gauss, master infinite convergence ($|r| &lt; 1$), work fluently with Cambridge AS Level 9709 sigma notation ($\\sum$), and unlock OSN telescoping tricks.',
    'b2.syl1': 'Kurikulum Merdeka · Phase E Ch. 2',
    'b2.syl2': 'Cambridge IGCSE 0580 &amp; Add Math 0606',
    'b2.syl3': 'Cambridge AS Level 9709 (Pure 1)',
    'b2.syl4': 'OSN Math Olympiad Bridge',

    // Table of contents
    'b2.tocTitle': 'Ch. 02 Contents &middot; Grade X',
    'b2.toc1': '1. Intro &amp; Notation',
    'b2.toc2': '2. Arithmetic (AP)',
    'b2.toc3': '3. Geometric (GP) &amp; Lab 1',
    'b2.toc4': '4. Sum to Infinity &amp; Lab 2',
    'b2.toc5': '5. Sigma Notation &amp; Lab 3',
    'b2.toc6': '6. OSN Math Bridge',
    'b2.toc7': '7. Cambridge Walkthroughs',
    'b2.toc8': '8. 4-Tier Practice (24)',
    'b2.toc9': '9. Paradoxes of Infinity!',

    // Section 1
    'b2.epi.q': '&ldquo;A mathematician, like a painter or a poet, is a maker of patterns; and sequences of numbers reveal with pure clarity whether order grows steadily, multiplies, or settles calmly toward a limit.&rdquo;',
    'b2.epi.c': 'Inspired by G. H. Hardy &middot; A Mathematician&rsquo;s Apology (Trinity College, Cambridge, 1940)',
    'b2.s1.h': '1. Introduction &amp; Notation Bridge (National &harr; Cambridge)',
    'b2.s1.p1': 'Many students conflate a <strong>sequence</strong> with a <strong>series</strong>, yet the distinction is fundamental. A <strong>sequence</strong> (or <em>progression</em>) is an ordered comma-separated list of numbers ($u_1, u_2, u_3, \\dots$), whereas a <strong>series</strong> is the <em>sum</em> of its terms ($S_n = u_1 + u_2 + \\dots + u_n$). Where Chapter 1 explored continuous exponential functions $f(x) = a^x$, Chapter 2 studies their <em>discrete</em> counterpart ($n \\in \\mathbb{Z}^+$): constant additive steps yield Arithmetic Progressions, while constant multiplicative ratios yield Geometric Progressions.',
    'b2.s1.objL': 'National Learning Outcomes &amp; Cambridge Objectives (0606 / 9709)',
    'b2.s1.o1': '<strong>Prove the $n$th-term and sum formulas</strong> for Arithmetic (AP) and Geometric (GP) Progressions directly from first principles.',
    'b2.s1.o2': '<strong>State and apply the convergence condition ($|r| &lt; 1$)</strong> and evaluate infinite geometric sums $S_\\infty = \\dfrac{a}{1-r}$ for bouncing balls &amp; recurring decimals.',
    'b2.s1.o3': '<strong>Cambridge AS Level 9709 Approach:</strong> Work fluently with <strong>Sigma Notation ($\\sum$)</strong>, recurrence relations, and term recovery via $u_n = S_n - S_{n-1}$.',
    'b2.s1.o4': '<strong>OSN Math Olympiad Bridge:</strong> Evaluate telescoping series, arithmetico-geometric series (AGP), and exploit the logarithmic duality linking GP and AP.',
    'b2.s1.notH': 'Notation Bridge: Indonesian Textbooks vs Cambridge Standard',
    'b2.t1.c1': 'Concept',
    'b2.t1.c2': 'National Curriculum (ID)',
    'b2.t1.c3': 'Cambridge (0606 / 9709)',
    'b2.t1.c4': 'Key Exam Note',
    'b2.t1.r1a': '$n$th term',
    'b2.t1.r1d': 'Cambridge 9709 standard uses lowercase $u_n$ or $T_n$ (for <em>term</em>).',
    'b2.t1.r2a': 'Common difference',
    'b2.t1.r2d': '$d$ stands for <em>common difference</em> (equivalent to Indonesian $b$); we use $d$ throughout this chapter.',
    'b2.t1.r3a': 'Common ratio',
    'b2.t1.r3d': 'Identical symbol across both curricula.',
    'b2.t1.r4a': 'Arithmetic / Geometric Sequence',
    'b2.t1.r4b': 'Barisan Aritmetika / Geometri',
    'b2.t1.r4d': 'Cambridge papers abbreviate directly: &ldquo;An AP has first term $a$&hellip;&rdquo;',
    'b2.t1.r5a': 'Sum to Infinity',
    'b2.t1.r5d': 'Cambridge almost always asks: <em>&ldquo;State the condition for convergence&rdquo;</em> — write $|r| &lt; 1$ (never just $r &lt; 1$!).',
    'b2.yt1.badge': 'Cambridge A-Level 9709 Overview &middot; Pure 1',
    'b2.yt1.desc': 'A clear syllabus-aligned Cambridge AS Level Pure 1 overview distinguishing sequences from series across AP and GP.',

    // Section 2
    'b2.s2.h': '2. Arithmetic Progressions &amp; Series (AP)',
    'b2.s2.p1': 'An arithmetic progression has a <strong>constant common difference</strong> $d$ between consecutive terms: $u_{n+1} - u_n = d$. Starting from the first term $a$, reaching the $n$th term requires exactly $(n - 1)$ jumps of size $d$, giving $u_n = a + (n - 1)d$ &mdash; simply a <strong>linear function</strong> of $n$.',
    'b2.s2.sk': '&#10022; Proof Story &middot; 8-Year-Old Gauss&rsquo;s Trick',
    'b2.s2.sh': 'Summing $1 + 2 + \\dots + 100$ in Three Seconds',
    'b2.s2.sp1': 'When a primary school teacher assigned the class to add all integers from $1$ to $100$, young Carl Friedrich Gauss refused to add sequentially. He paired the series forward and backward from both ends: $(1 + 100) + (2 + 99) + \\dots + (100 + 1)$ &mdash; producing $100$ identical pairs of $101$, then halved it: $\\frac{100 \\times 101}{2} = 5050$!',
    'b2.s2.sp2': 'That symmetric pairing trick is the <strong>universal proof</strong> of the arithmetic series sum $S_n$:',
    'b2.s2.proofL': 'First-Principles Proof &amp; Core AP Formulas',
    'b2.s2.exL': 'Example &middot; Middle Term &amp; Three Consecutive Terms',
    'b2.s2.ex1': '<strong>Golden AP Property:</strong> Three numbers $p, q, r$ form an AP if and only if $q - p = r - q \\iff \\mathbf{2q = p + r}$ (the middle term is the <em>arithmetic mean</em> of its neighbours). Consequently, for odd $n$, $S_n = n \\cdot u_{\\text{mid}}$!',
    'b2.s2.ex2': '<strong>Quick trick:</strong> If $S_7 = 84$, without even knowing $a$ or $d$, we instantly deduce $u_4 = \\dfrac{84}{7} = 12$!',
    'b2.yt2.badge': 'Cambridge AS Level 9709 Reference &middot; English',
    'b2.yt2.desc': 'Crisp Cambridge 9709 Pure 1 walkthrough of AP derivations, simultaneous equations in $(a, d)$, and exam-style word problems.',

    // Section 3
    'b2.s3.h': '3. Geometric Progressions &amp; Series (GP)',
    'b2.s3.p1': 'Where an AP advances by constant <em>addition</em> ($+d$), a geometric progression advances by a <strong>constant multiplicative ratio</strong> ($\\times r$): $\\dfrac{u_{n+1}}{u_n} = r$ ($r \\neq 0$). This is the discrete twin of Chapter 1&rsquo;s exponential function, with general term $u_n = a r^{n-1}$.',
    'b2.s3.prL': 'Cambridge Proof · Shift &amp; Subtract Method',
    'b2.s3.pr1': 'Write $S_n = a + ar + ar^2 + \\dots + ar^{n-1}$, then multiply both sides by the common ratio $r$:',
    'b2.s3.pr2': 'Subtract the second line from the first &mdash; every intermediate term cancels pairwise (a <strong>telescoping cascade!</strong>), leaving only the first and last endpoints:',
    'b2.s3.wL': 'Watch Out: Classic GP Traps!',
    'b2.s3.w1': '<strong>Negative common ratio ($r &lt; 0$):</strong> Terms <em>alternate in sign</em> ($+, -, +, \\dots$). Remember that $u_5 / u_3 = r^2 = 9$ yields <strong>two</strong> valid roots, $r = 3$ and $r = -3$, unless the problem explicitly states &ldquo;all terms are positive&rdquo;!',
    'b2.s3.w2': '<strong>Three consecutive GP terms:</strong> $p, q, r$ form a GP $\\iff \\mathbf{q^2 = pr}$ ($q$ is the <em>geometric mean</em> of $p$ and $r$).',
    'b2.lab1.tag': 'Interactive Lab 01',
    'b2.lab1.h': 'Arithmetic (AP) vs Geometric (GP) Sequence Comparison Lab',
    'b2.lab1.p': 'Contrast linear stepping ($+d$, Cambridge Navy) against exponential scaling ($\\times r$, Antique Gold). Try the <strong>Alternating GP ($r = -0.8$)</strong> or <strong>Convergent GP ($r = 0.6$)</strong> presets to inspect both individual terms and partial sums $S_n$ live.',
    'b2.yt3.badge': 'Cambridge IGCSE Add Math 0606 &middot; English',
    'b2.yt3.desc': 'Hands-on Cambridge Additional Mathematics 0606 practice contrasting and combining AP and GP exam problems.',

    // Section 4
    'b2.s4.h': '4. Convergent Sum to Infinity ($S_\\infty$)',
    'b2.s4.p1': 'Can we add <em>infinitely many</em> positive terms and still arrive at a finite number? Yes! Everything hinges on the behaviour of $r^n$ inside $S_n = \\dfrac{a(1 - r^n)}{1 - r}$:',
    'b2.s4.fL': 'Convergence Condition &amp; Sum to Infinity Formula',
    'b2.s4.p2': 'Whenever $|r| \\ge 1$, $r^n$ fails to vanish (either blowing up toward $\\infty$ or oscillating like $(-1)^n$), so the series is <strong>divergent</strong> and <strong>using $\\frac{a}{1-r}$ is mathematically invalid</strong>! Two classic National &amp; Cambridge applications are <strong>recurring decimals</strong> ($0.\\overline{36} = \\frac{36/100}{1 - 1/100} = \\frac{4}{11}$) and <strong>bouncing ball paths</strong>:',
    'b2.s4.ballL': 'Total Path of a Ball Dropped from Height $h_0$ with Rebound Ratio $r$',
    'b2.lab2.tag': 'Interactive Lab 02 &middot; Signature Lab',
    'b2.lab2.h': 'Sum to Infinity ($S_\\infty$) Convergence &amp; Bouncing Ball Lab',
    'b2.lab2.p': 'See visually why $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots = 1$ and witness divergence when $r \\ge 1$, then switch to the <strong>Bouncing Ball Simulator</strong> tab to trace downward and upward arcs until rest.',
    'b2.yt4a.badge': 'Cambridge Add Math 0606 &middot; Convergence',
    'b2.yt4a.desc': 'Focused coverage of the $|r| &lt; 1$ convergence test, variable ratio bounds in $x$, and Cambridge 0606 past-paper questions.',
    'b2.yt4b.badge': 'Conceptual Intuition &middot; TED-Ed',
    'b2.yt4b.desc': 'An engaging animation showing how the convergent geometric series $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots = 1$ resolves a 2,400-year-old Greek paradox.',

    // Section 5
    'b2.s5.h': '5. Sigma Notation ($\\sum$), Recurrence &amp; $u_n = S_n - S_{n-1}$',
    'b2.s5.p1': 'In Cambridge AS Level 9709, lengthy sums are written compactly using the uppercase Greek letter <strong>Sigma</strong> ($\\sum$):',
    'b2.s5.fL': 'Sigma Notation &amp; Linearity Rules',
    'b2.s5.unH': 'Recovering $u_n$ from a Sum Formula $S_n$ (Cambridge 9709 Favourite!)',
    'b2.s5.unP': 'Because $S_n = u_1 + u_2 + \\dots + u_{n-1} + u_n = S_{n-1} + u_n$, a universal identity holds for <em>every</em> series (not just AP or GP!):',
    'b2.s5.unL': '$n$th-Term Recovery Theorem',
    'b2.s5.unNote': '<strong>Essential Cambridge check:</strong> Always test whether your formula for $u_n = S_n - S_{n-1}$ agrees with $S_1$ at $n = 1$! If $S_n = 2n^2 + 3n + 5$ (a nonzero constant term so $S_0 \\neq 0$), then $u_1 = 10$ whereas $4n + 1$ gives $5$ at $n = 1$ &mdash; meaning the sequence is arithmetic only from the 2nd term onward!',
    'b2.lab3.tag': 'Interactive Lab 03',
    'b2.lab3.h': 'Sigma Notation ($\\sum$) &amp; Telescoping Cancellation Explorer',
    'b2.lab3.p': 'Explore 4 classical sums (Gauss $\\sum k$, Odd numbers $\\sum (2k-1) = n^2$, Squares $\\sum k^2$, and OSN Telescoping $\\sum \\frac{1}{k(k+1)}$), adjusting upper limit $n$ to inspect geometric proofs and live pairwise cancellation.',
    'b2.yt5.badge': 'A-Level Maths Reference &middot; TLMaths',
    'b2.yt5.desc': 'Practical guidance on reading non-1 lower limits ($k = m$) and evaluating sigma expressions accurately without off-by-one slips.',

    // Section 6
    'b2.s6.h': '6. Bridge to OSN Math Olympiad from Chapter 2',
    'b2.s6.p1': 'Sequences and series are a favourite playground of OSN-K through National Olympiad problem setters. These four techniques elevate your algebra well beyond standard textbooks:',
    'b2.s6.bL': '&#9733; 4 Olympiad Weapons Built on Sequences &amp; Series',
    'b2.s6.l1': '<strong>Telescoping Series (Partial Fractions &amp; Surds):</strong> Split $\\dfrac{1}{k(k+1)} = \\dfrac{1}{k} - \\dfrac{1}{k+1}$ or rationalise $\\dfrac{1}{\\sqrt{k}+\\sqrt{k+1}} = \\sqrt{k+1} - \\sqrt{k}$ so every inner term cancels!',
    'b2.s6.l2': '<strong>Arithmetico-Geometric Series (AGP):</strong> To sum $S = \\sum k r^k$, apply <em>shift-and-subtract</em> ($S - rS$) to collapse it into a pure geometric series!',
    'b2.s6.l3': '<strong>Ch. 1 &harr; Ch. 2 Bridge (Logarithms &amp; GP):</strong> If $a, b, c &gt; 0$ form a GP, then $\\log a, \\log b, \\log c$ form an <strong>AP</strong> (and conversely, exponents in AP yield powers in GP!).',
    'b2.s6.l4': '<strong>Classic Power-Sum Identities:</strong> $\\sum_{k=1}^{n} k = \\dfrac{n(n+1)}{2}$, $\\;\\sum_{k=1}^{n} k^2 = \\dfrac{n(n+1)(2n+1)}{6}$, and the gem $\\sum_{k=1}^{n} k^3 = \\left[\\dfrac{n(n+1)}{2}\\right]^2$.',
    'b2.s6.more': 'Continue training all 4 pillars at the OSN Mathematics Hub &rarr;',
    'b2.yt6.badge': 'Olympiad Technique &middot; Telescoping Series (EN)',
    'b2.yt6.desc': 'Clear walkthrough on partial-fraction splitting so long series collapse cleanly &mdash; an almost annual staple in OSN-K Algebra.',

    // Section 7: Walkthroughs
    'b2.s7.h': '7. Structured Problem Walkthroughs (National, Cambridge &amp; OSN)',
    'b2.s7.p': 'Attempt each problem on scratch paper before revealing the full step-by-step solution.',
    'b2.wt.btn': 'Show Step-by-Step Solution &rarr;',

    'b2.wt1.b': 'Case 1 &middot; Contextual National Problem (Bouncing Ball)',
    'b2.wt1.q': 'A tennis ball is dropped vertically from a height of $h_0 = 12\\text{ m}$. On each rebound it rises to $\\dfrac{3}{4}$ of its previous height. Find the total distance travelled by the ball before coming to rest.',
    'b2.wt1.sol': '<ol><li>Separate <strong>downward</strong> and <strong>upward</strong> motion (the first upward rebound occurs only after the initial drop!).</li><li>Downward path: $12 + 9 + \\frac{27}{4} + \\dots \\implies S_{\\text{down}} = \\dfrac{12}{1 - 3/4} = 48\\text{ m}$.</li><li>Upward path: $9 + \\frac{27}{4} + \\dots \\implies S_{\\text{up}} = \\dfrac{9}{1 - 3/4} = 36\\text{ m}$.</li><li>Total distance $= 48 + 36 = \\mathbf{84\\text{ m}}$ (shortcut check: $12 \\cdot \\frac{1+3/4}{1-3/4} = 12 \\times 7 = 84\\text{ m}$).</li></ol>',

    'b2.wt2.b': 'Case 2 &middot; Cambridge Add Math 0606 Style (Combined AP &amp; GP)',
    'b2.wt2.q': 'Three distinct numbers $x, y, z$ form an arithmetic progression whose sum is $18$. If $3$ is added to $z$, the numbers $x,\\; y,\\; z+3$ form a geometric progression. Find all possible triples $(x, y, z)$.',
    'b2.wt2.sol': '<ol><li>Write the three AP terms symmetrically: $6 - d,\\; 6,\\; 6 + d$ (since $3y = 18 \\implies y = 6$ and $d \\neq 0$).</li><li>Apply the GP condition to $(6-d),\\; 6,\\; (9+d)$: $6^2 = (6 - d)(9 + d) \\implies 36 = 54 - 3d - d^2 \\implies d^2 + 3d - 18 = 0$.</li><li>Factorise: $(d + 6)(d - 3) = 0 \\implies d = 3$ or $d = -6$.</li><li>Two valid triples emerge: $\\mathbf{(3, 6, 9)}$ (GP: $3, 6, 12$) and $\\mathbf{(12, 6, 0)}$ (GP: $12, 6, 3$).</li></ol>',

    'b2.wt3.b': 'Case 3 &middot; Cambridge AS Level 9709 Pure 1 ($S_n \\to u_n$)',
    'b2.wt3.q': 'The sum of the first $n$ terms of a series is given by $S_n = 3n^2 + 2n$. <em>Show that</em> the sequence is an arithmetic progression, and state its first term $a$ and common difference $d$.',
    'b2.wt3.sol': '<ol><li>Compute $u_1 = S_1 = 3(1)^2 + 2(1) = 5$.</li><li>For $n \\ge 2$: $u_n = S_n - S_{n-1} = (3n^2 + 2n) - \\bigl[3(n-1)^2 + 2(n-1)\\bigr] = (3n^2 + 2n) - (3n^2 - 4n + 1) = 6n - 1$.</li><li>Check $n = 1$: $6(1) - 1 = 5 = u_1$, so $u_n = 6n - 1$ holds for all $n \\ge 1$.</li><li>Check difference: $u_n - u_{n-1} = (6n - 1) - (6n - 7) = \\mathbf{6}$ (constant, independent of $n$). Hence an AP with $\\mathbf{a = 5}$ and $\\mathbf{d = 6}$. $\\blacksquare$</li></ol>',

    'b2.wt4.b': 'Case 4 &middot; OSN-K Style (Infinite Arithmetico-Geometric Series)',
    'b2.wt4.q': 'Find the exact value of the infinite series $S = \\dfrac{1}{2} + \\dfrac{2}{4} + \\dfrac{3}{8} + \\dfrac{4}{16} + \\dots = \\sum_{k=1}^{\\infty} \\dfrac{k}{2^k}$.',
    'b2.wt4.sol': '<ol><li>Multiply both sides by the ratio $\\frac{1}{2}$:<br>$S = \\frac{1}{2} + \\frac{2}{4} + \\frac{3}{8} + \\frac{4}{16} + \\dots$<br>$\\frac{1}{2}S = \\phantom{\\frac{1}{2} + {}} \\frac{1}{4} + \\frac{2}{8} + \\frac{3}{16} + \\dots$</li><li>Subtract the second row from the first term-by-term: $\\dfrac{1}{2}S = \\dfrac{1}{2} + \\dfrac{1}{4} + \\dfrac{1}{8} + \\dfrac{1}{16} + \\dots$.</li><li>The right-hand side is an infinite GP with $a = \\frac{1}{2}, r = \\frac{1}{2}$, summing to $\\dfrac{1/2}{1 - 1/2} = 1$.</li><li>Therefore $\\dfrac{1}{2}S = 1 \\implies \\mathbf{S = 2}$.</li></ol>',

    // Section 8: 24 Tiered Questions
    'b2.s8.h': '8. 4-Tier Practice Arena (24 Questions &middot; Auto-Saved)',
    'b2.s8.p': 'Test your mastery from <strong>Foundation (National)</strong>, <strong>Cambridge Core</strong>, and <strong>Cambridge Extended (0606/9709)</strong> up to <strong>OSN Math Olympiad</strong>. Progress saves automatically.',
    'q2.done': '<strong>Tier completed!</strong> Your final score is <span data-final>0 / 6</span>. Proceed to the next tier tab!',
    'q2.doneOsn': '<strong>Brilliant! All Ch. 02 Olympiad problems solved!</strong> Final score <span data-final>0 / 6</span>. Continue to the <a href="osn.html#arena-osn" style="color:var(--signal);font-weight:700;text-decoration:underline;">OSN Proof Arena &rarr;</a>',

    // Tier 1 (Foundation)
    'q2.d1.q': 'The $20$th term of the arithmetic progression $5, 9, 13, 17, \\dots$ is&hellip;',
    'q2.d1.fb': '<strong class="fb-status"></strong>With $a = 5$ and $d = 4$, we get $u_{20} = 5 + (20 - 1)\\cdot 4 = 5 + 76 = 81$.',
    'q2.d2.q': 'The sum of the first $15$ terms of the arithmetic series $3 + 7 + 11 + \\dots$ is&hellip;',
    'q2.d2.fb': '<strong class="fb-status"></strong>$S_{15} = \\frac{15}{2}\\bigl(2(3) + 14(4)\\bigr) = \\frac{15}{2}(62) = 15 \\times 31 = 465$.',
    'q2.d3.q': 'The $7$th term of the geometric progression $2, 6, 18, \\dots$ is&hellip;',
    'q2.d3.fb': '<strong class="fb-status"></strong>With $a = 2$ and $r = 3$, $u_7 = 2 \\cdot 3^{7-1} = 2 \\cdot 729 = 1458$.',
    'q2.d4.q': 'The sum of the first $5$ terms of the geometric series $4 + 8 + 16 + \\dots$ is&hellip;',
    'q2.d4.fb': '<strong class="fb-status"></strong>$S_5 = 4\\cdot\\frac{2^5 - 1}{2 - 1} = 4(31) = 124$.',
    'q2.d5.q': 'The sum to infinity of the convergent geometric series $12 + 6 + 3 + \\frac{3}{2} + \\dots$ is&hellip;',
    'q2.d5.fb': '<strong class="fb-status"></strong>$a = 12$ and $r = \\frac{1}{2}$ ($|r| &lt; 1$), hence $S_\\infty = \\frac{12}{1 - 1/2} = 24$.',
    'q2.d6.q': 'The value of $\\displaystyle\\sum_{k=1}^{5} (2k + 1)$ is&hellip;',
    'q2.d6.fb': '<strong class="fb-status"></strong>Expand for $k = 1..5$: $3 + 5 + 7 + 9 + 11 = 35$.',

    // Tier 2 (Cambridge Core)
    'q2.m1.q': 'An arithmetic progression has $u_4 = 17$ and $u_{10} = 41$. The first term $a$ and common difference $d$ are respectively&hellip;',
    'q2.m1.fb': '<strong class="fb-status"></strong>$u_{10} - u_4 = 6d = 41 - 17 = 24 \\implies d = 4$. Substituting into $a + 3(4) = 17$ gives $a = 5$.',
    'q2.m2.q': 'An auditorium has $12$ rows of seats: the first row holds $20$ seats, and each subsequent row adds $4$ seats. The total number of seats is&hellip;',
    'q2.m2.fb': '<strong class="fb-status"></strong>$S_{12} = \\frac{12}{2}\\bigl(2(20) + 11(4)\\bigr) = 6(40 + 44) = 6 \\times 84 = 504$ seats.',
    'q2.m3.q': 'The $2$nd and $5$th terms of a geometric progression are $6$ and $48$ respectively. Its $8$th term is&hellip;',
    'q2.m3.fb': '<strong class="fb-status"></strong>$r^3 = u_5 / u_2 = 48/6 = 8 \\implies r = 2$, so $u_8 = u_5 \\cdot r^3 = 48 \\times 8 = 384$.',
    'q2.m4.q': 'The exact simplest fraction equal to the recurring decimal $0.\\overline{36} = 0.363636\\dots$ is&hellip;',
    'q2.m4.fb': '<strong class="fb-status"></strong>Express as an infinite GP: $a = 0.36$ and $r = 0.01$, so $S_\\infty = \\frac{36/100}{99/100} = \\frac{36}{99} = \\frac{4}{11}$.',
    'q2.m5.q': 'For the geometric series $1 + (2x - 1) + (2x - 1)^2 + \\dots$ to converge, $x$ must satisfy&hellip;',
    'q2.m5.fb': '<strong class="fb-status"></strong>Convergence condition $|r| &lt; 1 \\iff -1 &lt; 2x - 1 &lt; 1 \\iff 0 &lt; 2x &lt; 2 \\iff 0 &lt; x &lt; 1$.',
    'q2.m6.q': 'A ball is dropped from $10\\text{ m}$ and rebounds to $\\dfrac{2}{3}$ of its previous height. The total distance travelled before stopping is&hellip;',
    'q2.m6.fb': '<strong class="fb-status"></strong>$S_{\\text{total}} = h_0 \\cdot \\frac{1 + r}{1 - r} = 10 \\cdot \\frac{5/3}{1/3} = 50\\text{ m}$ ($30\\text{ m}$ down + $20\\text{ m}$ up).',

    // Tier 3 (Cambridge Extended 0606 / 9709)
    'q2.h1.q': '[Cambridge 9709] The sum of the first $n$ terms of a series is $S_n = 2n^2 + 5n$. The formula for the $n$th term $u_n$ is&hellip;',
    'q2.h1.fb': '<strong class="fb-status"></strong>$u_n = S_n - S_{n-1} = (2n^2+5n) - [2(n-1)^2+5(n-1)] = (2n^2+5n)-(2n^2+n-3) = 4n+3$ (check $n=1$: $7 = S_1$).',
    'q2.h2.q': '[Cambridge 9709] A geometric series of positive terms has $u_1 + u_2 = 12$ and $S_\\infty = 16$. The common ratio $r$ is&hellip;',
    'q2.h2.fb': '<strong class="fb-status"></strong>$a(1+r) = 12$ and $a = 16(1-r) \\implies 16(1-r^2) = 12 \\implies 1 - r^2 = \\frac{3}{4} \\implies r^2 = \\frac{1}{4}$. Since all terms are positive, $r = \\frac{1}{2}$.',
    'q2.h3.q': '[Cambridge 0606] Three consecutive terms of an arithmetic progression are $k+1,\\; 2k+1,\\; 4k-2$. The value of $k$ is&hellip;',
    'q2.h3.fb': '<strong class="fb-status"></strong>Using $2u_2 = u_1 + u_3$: $2(2k+1) = (k+1) + (4k-2) \\implies 4k+2 = 5k-1 \\implies k = 3$ (terms: $4, 7, 10$).',
    'q2.h4.q': '[Cambridge 9709] The exact value of $\\displaystyle\\sum_{k=1}^{10} (3k - 2) + \\sum_{k=1}^{4} 2^k$ is&hellip;',
    'q2.h4.fb': '<strong class="fb-status"></strong>First AP sum: $\\frac{10}{2}(1 + 28) = 145$. Second GP sum: $2 + 4 + 8 + 16 = 30$. Total $= 145 + 30 = 175$.',
    'q2.h5.q': '[Cambridge 9709] A recursive sequence satisfies $u_1 = 3$ and $u_{n+1} = 2u_n - 1$. The value of $u_5$ is&hellip;',
    'q2.h5.fb': '<strong class="fb-status"></strong>Step iteratively: $u_1=3,\\; u_2=5,\\; u_3=9,\\; u_4=17,\\; u_5=2(17)-1=33$ (closed form $u_n = 2^n + 1$).',
    'q2.h6.q': '[Cambridge 0606] An arithmetic series has $a = 50$ and $d = -3$. The number of terms $n$ that <strong>maximises</strong> $S_n$ is&hellip;',
    'q2.h6.fb': '<strong class="fb-status"></strong>$S_n$ peaks at the last positive term: $u_n = 50 - 3(n-1) &gt; 0 \\implies 53 &gt; 3n \\implies n \\le 17$ ($u_{17} = 2$, $u_{18} = -1$).',

    // Tier 4 (OSN Olympiad)
    'q2.o1.q': '[OSN-K · Telescoping] The exact value of $\\dfrac{1}{1\\cdot 2} + \\dfrac{1}{2\\cdot 3} + \\dfrac{1}{3\\cdot 4} + \\dots + \\dfrac{1}{99\\cdot 100}$ is&hellip;',
    'q2.o1.fb': '<strong class="fb-status"></strong>Split $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$. Inner terms cancel, leaving $1 - \\frac{1}{100} = \\frac{99}{100}$.',
    'q2.o2.q': '[OSN-K · Surd Telescoping] The value of $\\dfrac{1}{\\sqrt{1}+\\sqrt{2}} + \\dfrac{1}{\\sqrt{2}+\\sqrt{3}} + \\dots + \\dfrac{1}{\\sqrt{99}+\\sqrt{100}}$ is&hellip;',
    'q2.o2.fb': '<strong class="fb-status"></strong>Rationalise each term into $\\sqrt{k+1} - \\sqrt{k}$: $(\\sqrt{2}-1)+(\\sqrt{3}-\\sqrt{2})+\\dots+(\\sqrt{100}-\\sqrt{99}) = 10 - 1 = 9$.',
    'q2.o3.q': '[OSN-K · Ch. 1 &harr; Ch. 2] If $\\log_2 a,\\; \\log_2 b,\\; \\log_2 c$ form an arithmetic progression, then $a, b, c$ must form&hellip;',
    'q2.o3.oA': 'A geometric progression',
    'q2.o3.oB': 'Another arithmetic progression',
    'q2.o3.oC': 'A harmonic progression',
    'q2.o3.oD': 'A constant sequence only',
    'q2.o3.fb': '<strong class="fb-status"></strong>AP condition: $2\\log_2 b = \\log_2 a + \\log_2 c \\implies \\log_2(b^2) = \\log_2(ac) \\implies b^2 = ac$, the exact definition of a geometric progression!',
    'q2.o4.q': '[OSN-K] The exact value of the odd-integer sum $1 + 3 + 5 + \\dots + 2025$ is&hellip;',
    'q2.o4.fb': '<strong class="fb-status"></strong>The term count satisfies $2n - 1 = 2025 \\implies n = 1013$. The sum of the first $n$ odd integers always equals $n^2 = 1013^2$.',
    'q2.o5.q': '[OSN-P · AGP] The exact value of the infinite series $\\dfrac{1}{3} + \\dfrac{2}{9} + \\dfrac{3}{27} + \\dfrac{4}{81} + \\dots$ is&hellip;',
    'q2.o5.fb': '<strong class="fb-status"></strong>Compute $S - \\frac{1}{3}S = \\frac{1}{3} + \\frac{1}{9} + \\frac{1}{27} + \\dots = \\frac{1/3}{2/3} = \\frac{1}{2} \\implies \\frac{2}{3}S = \\frac{1}{2} \\implies S = \\frac{3}{4}$.',
    'q2.o6.q': '[OSN-K · AP Symmetry] If the sum of the first $9$ terms of an arithmetic progression is $108$, then the $5$th term ($u_5$) is&hellip;',
    'q2.o6.oD': 'Cannot be determined',
    'q2.o6.fb': '<strong class="fb-status"></strong>Since $u_5$ sits dead-centre among $u_1 \\dots u_9$, symmetric pairing gives $S_9 = 9 \\cdot u_5 = 108 \\implies u_5 = 12$!',

    // Section 9: Paradoxes & Fallacies
    'b2.s9.h': '9. Paradoxes &amp; Fallacies of Infinity (<em>Watch the Convergence!</em>)',
    'b2.s9.p': 'Infinity trips up anyone who forgets to check $|r| &lt; 1$. Try exposing three classical mysteries below:',
    'b2.p.btn': 'Expose the Flaw &rarr;',
    'b2.p3.btn': 'Reveal the Resolution &rarr;',

    'b2.p1.b': 'Fallacy 01 &middot; &ldquo;Proof&rdquo; that $1 + 2 + 4 + 8 + \\dots = -1$',
    'b2.p1.q': 'Let $S = 1 + 2 + 4 + 8 + \\dots$. Then $2S = 2 + 4 + 8 + \\dots = S - 1$, yielding $S = -1$! Yet we only added positive numbers. Where is the mistake?',
    'b2.p1.ans': '<strong>Writing $2S = S - 1$ silently assumes $S$ is a finite real number!</strong> Because $r = 2$ violates $|r| &lt; 1$, the series <em>diverges</em> to $+\\infty$ &mdash; and subtracting $\\infty - \\infty$ is undefined.',

    'b2.p2.b': 'Fallacy 02 &middot; Grandi&rsquo;s Series: Does $1 - 1 + 1 - 1 + \\dots$ Equal $0$, $1$, or $\\frac{1}{2}$?',
    'b2.p2.q': 'Grouping $(1-1)+(1-1)+\\dots = 0$. Grouping $1+(-1+1)+(-1+1)+\\dots = 1$. Plugging into $S_\\infty = \\frac{1}{1-(-1)} = \\frac{1}{2}$! Which one is right?',
    'b2.p2.ans': '<strong>None of them in classical summation!</strong> Here $r = -1$, so $|r| = 1$ lies outside the open convergence disk $|r| &lt; 1$. Its partial sums oscillate $1, 0, 1, 0, \\dots$ forever without converging, so grouping terms arbitrarily is forbidden.',

    'b2.p3.b': 'Paradox 03 &middot; Zeno: Can You Walk $1\\text{ m}$ in Infinitely Many Steps?',
    'b2.p3.q': 'To walk $1\\text{ m}$, you must first cover $\\frac{1}{2}\\text{ m}$, then $\\frac{1}{4}\\text{ m}$, then $\\frac{1}{8}\\text{ m}$, endlessly. Zeno concluded motion is impossible. How does a geometric series answer Zeno?',
    'b2.p3.ans': '<strong>Infinitely many steps do not require infinite time!</strong> At a steady speed of $1\\text{ m/s}$, each step&rsquo;s duration also shrinks by $r = \\frac{1}{2}$: $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots = \\dfrac{1/2}{1 - 1/2} = \\mathbf{1\\text{ second}}$ exactly!',

    // Pager
    'b2.pg1s': '&larr; Previous Chapter',
    'b2.pg1b': 'Ch. 01 &middot; Exponents &amp; Logarithms',
    'b2.pg2s': 'Olympiad Track &rarr;',
    'b2.pg2b': '&#9733; OSN Mathematics Hub'
  });
})();
