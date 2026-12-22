# Behavioral Bias Taxonomy

This reference covers 16 behavioral biases organized into two main categories. For each bias you'll find: a definition, how to spot it, what it does to investment decisions, how it shows up in a professional's day-to-day workflow, recommended mitigation approach, and debiasing questions to suggest.

## Table of Contents

- [Behavioral Bias Taxonomy](#behavioral-bias-taxonomy)
  - [Table of Contents](#table-of-contents)
  - [Key Distinction](#key-distinction)
  - [Cognitive Errors](#cognitive-errors)
    - [Belief Perseverance Biases](#belief-perseverance-biases)
    - [Conservatism Bias](#conservatism-bias)
    - [Confirmation Bias](#confirmation-bias)
    - [Representativeness Bias](#representativeness-bias)
    - [Illusion of Control Bias](#illusion-of-control-bias)
    - [Hindsight Bias](#hindsight-bias)
    - [Processing Errors](#processing-errors)
    - [Anchoring and Adjustment Bias](#anchoring-and-adjustment-bias)
    - [Mental Accounting Bias](#mental-accounting-bias)
    - [Framing Bias](#framing-bias)
    - [Availability Bias](#availability-bias)
  - [Emotional Biases](#emotional-biases)
    - [Loss-Aversion Bias](#loss-aversion-bias)
    - [Overconfidence Bias](#overconfidence-bias)
    - [Self-Control Bias](#self-control-bias)
    - [Status Quo Bias](#status-quo-bias)
    - [Endowment Bias](#endowment-bias)
    - [Regret-Aversion Bias](#regret-aversion-bias)
  - [Bias Interaction Patterns](#bias-interaction-patterns)

---

## Key Distinction

Cognitive errors stem from faulty reasoning — statistical mistakes, information-processing shortcuts, memory errors. They can often be corrected through better information, education, and awareness. When you detect a cognitive error, a rewrite that supplies missing data or reframes the analysis can be highly effective.

Emotional biases stem from feelings, impulses, and intuitions rather than conscious thought. They are harder to correct because the person may not want to change — the bias feels right to them. When you detect an emotional bias, the best approach is often to acknowledge it and adapt around it rather than trying to eliminate it entirely. Suggest guardrails and process-based mitigations rather than simply telling someone to "stop feeling that way."

---

## Cognitive Errors

### Belief Perseverance Biases

These arise from the discomfort of having new information conflict with existing beliefs (cognitive dissonance). People resolve this discomfort by ignoring or distorting the new information.

---

### Conservatism Bias

**Definition:** Maintaining prior views or forecasts by inadequately incorporating new, conflicting information. People overweight their prior beliefs and underweight new evidence, especially when that evidence is complex or abstract.

**Detection signals in text:**
- Forecasts that barely change despite material new information
- Language like "despite X, we maintain our view that..."
- Dismissal of complex or technical new data
- Slow updating when fundamentals have clearly shifted

**Workflow example:** An equity analyst maintains a "Buy" rating on a retailer even after the company reports two consecutive quarters of declining same-store sales and losing market share to e-commerce. The analyst's note says the decline is "within normal seasonal variation" when it clearly is not. The prior belief (strong retailer) persists because the disconfirming information (structural shift to e-commerce) is complex and uncomfortable.

**Consequences:**
- Slow to update views even when presented with compelling new data
- Maintaining positions that should have been revised
- Under-reacting to earnings surprises, management changes, or industry shifts

**Mitigation approach:** Ask the user to explicitly consider: "How should this new information change my forecast? What effect does this data have on my prior view?" Encourage applying Bayesian thinking — systematically combining prior beliefs with new evidence rather than clinging to the prior.

**Debiasing questions:**
- "If you were starting fresh today with no prior position, would you reach the same conclusion?"
- "What specific new information would change your view? Has anything close to that already happened?"

---

### Confirmation Bias

**Definition:** The tendency to search for, interpret, and remember information that confirms pre-existing beliefs while ignoring or undervaluing information that contradicts them.

**Detection signals in text:**
- Only bullish (or only bearish) evidence presented
- Sources cited are all aligned with the same conclusion
- Counterarguments missing or dismissed without analysis
- Screening criteria designed to validate a predetermined conclusion
- Language like "this confirms our thesis" without mentioning disconfirming data

**Workflow example:** A portfolio manager recommended a media company years ago. After persistent underperformance, instead of researching the competitor that's winning market share, she calls the original analyst who still has a buy rating. She seeks reassurance from someone who shares her view rather than seeking a challenging perspective.

**Consequences:**
- One-sided research that only gathers supporting evidence
- Under-diversified portfolios (ignoring negative information about holdings)
- Screening criteria that systematically exclude good opportunities and include bad ones
- Overweighting employer stock or familiar companies

**Mitigation approach:** Actively seek out information that challenges the existing thesis. Corroborate investment decisions with research from alternative perspectives — different analysts, different methodologies, different time horizons.

**Debiasing questions:**
- "What's the strongest argument against this position?"
- "Have you sought out a bearish (or bullish) perspective from someone who disagrees?"
- "If your screening criteria are based on confirming an existing belief, what would criteria based on the opposite thesis look like?"

---

### Representativeness Bias

**Definition:** Classifying new information based on how much it resembles familiar patterns, rather than on probability and base rates. Has two key subtypes:

- **Base-rate neglect:** Ignoring the statistical base rate in favor of specific, vivid, individual information.
- **Sample-size neglect:** Treating properties of small samples as representative of the full population.

**Detection signals in text:**
- Generalizations from a few data points ("three out of three recent investments in this sector worked")
- Ignoring industry-wide statistics in favor of a compelling individual story
- Pattern-matching to historical analogies without considering base rates
- "This company reminds me of [famous success]" reasoning

**Workflow example:** An analyst evaluates an auto parts manufacturer facing financial difficulty. Recent headlines suggest bankruptcy is possible. The analyst predicts failure — but the base rate shows that very few auto parts manufacturers have actually gone bankrupt even during difficult periods over the past 50 years. The analyst is neglecting the base rate and overweighting the vivid recent headlines.

**Consequences:**
- Forecasts based on anecdotes rather than statistical evidence
- Overreacting to small-sample patterns
- Classifying investments into the wrong category based on surface-level similarity

**Mitigation approach:** Explicitly ask about base rates: "What is the probability that X belongs to Group A (the group it resembles) versus Group B (the group it statistically belongs to)?" Encourage widening the sample and checking whether the pattern holds in larger datasets.

**Debiasing questions:**
- "What's the base rate for this type of outcome across the full population?"
- "Are you generalizing from a small number of examples? Would this pattern hold with 100 data points?"

---

### Illusion of Control Bias

**Definition:** Believing you can control or influence outcomes that are actually determined by chance or external forces. People infer causal connections where none exist and display unwarranted certainty about random events.

**Detection signals in text:**
- Claims about controlling market outcomes through skill or effort
- Overly detailed models presented as though complexity equals accuracy
- Dismissing external risks as manageable through personal action
- Language like "our team will make sure this doesn't happen" about market-level events
- Excessive trading (believing each trade adds value when portfolio turnover is negatively correlated with returns)

**Workflow example:** A wealth adviser's client holds 30% of his portfolio in his employer's stock. Despite evidence of worsening industry conditions, the client refuses to diversify, saying "trust me, my team and I are not going to let those forecasts come true." The client believes he can influence the company's stock price through his work — an illusion of control.

**Consequences:**
- Inadequate diversification (concentrated positions in companies people feel they "control")
- Excessive trading (each trade feels like exercising control)
- Overly detailed models that give false precision without reducing actual uncertainty

**Mitigation approach:** Recognize that investing is fundamentally probabilistic. Even the largest firms are subject to macro forces, competition, and regulatory change they cannot control. Seek contrary viewpoints and ask about downside risks.

**Debiasing questions:**
- "What factors outside your control could affect this outcome?"
- "Does this detailed model actually reduce uncertainty, or does it just feel that way?"
- "What are the downside risks? What might go wrong?"

---

### Hindsight Bias

**Definition:** Believing past events were predictable and obvious, selectively remembering information that confirms the outcome. People remember their predictions as more accurate than they actually were.

**Detection signals in text:**
- "It was obvious that..." or "anyone could have seen..." about past events
- Evaluating past decisions based on what happened rather than what was knowable at the time
- Claiming to have predicted an event that was actually a surprise
- Using past outcomes to unfairly assess manager performance

**Workflow example:** An analyst tells clients that the last recession "was obvious upon inspection of the yield curve eight months before the downturn." In reality, yield curve inversions generate both true and false signals, and the recession was widely unexpected at the time. The analyst is rewriting history through the lens of knowing the outcome.

**Consequences:**
- Overestimating one's own predictive accuracy
- Unfairly evaluating past investment decisions or manager performance
- Failing to learn from mistakes (if everything was "predictable," there are no real lessons)

**Mitigation approach:** Carefully record investment decisions and reasoning at the time they're made. When reviewing past decisions, consult the written record rather than relying on memory. Ask: "Am I being honest with myself about what I knew when I made this decision?"

**Debiasing questions:**
- "What did I actually know at the time, versus what I know now?"
- "Am I rewriting history to make the outcome seem inevitable?"
- "Is my assessment of this manager based on outcomes or on the quality of their process at the time?"

---

### Processing Errors

These relate to flaws in how information is processed rather than to belief perseverance.

---

### Anchoring and Adjustment Bias

**Definition:** Relying too heavily on an initial piece of information (the "anchor") when making subsequent judgments. Adjustments from the anchor tend to be insufficient.

**Detection signals in text:**
- Forecasts expressed as small adjustments from a prior number
- Persistent reference to purchase price, 52-week high/low, or prior-year figures
- Price targets that cluster near round numbers or historical levels
- "Down from $X" or "up from $Y" framing that centers the anchor
- Earnings estimates that look like small percentage tweaks to prior-year actuals despite changing conditions

**Workflow example:** An analyst covers a construction machinery company. Last year's EPS was £1.00 in strong conditions. Despite a severe decline in construction activity and recession fears, the analyst forecasts EPS will fall "only 10%" to £0.90. The anchor is last year's £1.00 — if conditions have fundamentally changed, a 10% adjustment from the old number is likely insufficient.

**Consequences:**
- Sticking too close to original estimates despite material changes
- Price targets that don't fully reflect new fundamentals
- Adjustment that is biased in both directions (insufficient upside and downside)

**Mitigation approach:** Ask: "Am I holding this position based on rational analysis, or am I anchored to a specific price?" Check whether forecasts are based on forward-looking conditions or are merely adjustments to backward-looking numbers.

**Debiasing questions:**
- "If I had to build this forecast from scratch using only current information, where would I land?"
- "Am I anchored to the purchase price, a historical high, or last year's number?"
- "Would my recommendation change if I didn't know the prior price?"

---

### Mental Accounting Bias

**Definition:** Mentally dividing money into separate "accounts" that influence decisions, even though money is fungible. Investors treat dollars differently based on their source, intended use, or mental category rather than evaluating the portfolio holistically.

**Workflow example:** An investor sells half her position in a pharma stock after it doubles overnight on a successful drug trial. She uses the "house money" to buy a highly speculative biotech stock, reasoning that she's "playing with the house's money." But the money is the same regardless of its source — she should make the investment decision based on her portfolio strategy, not the origin of the funds.

**Detection signals in text:**
- Treating gains as "play money" or "house money"
- Separating portfolio into mental layers (safe vs. speculative)
- Different risk tolerances for different account segments
- Focusing on individual position P&L rather than portfolio-level impact
- Distinguishing between "income" and "capital gains" as though they're different kinds of money

**Consequences:**
- Neglecting correlations across portfolio segments
- Suboptimal risk-return profiles at the total portfolio level
- Chasing income at the expense of principal
- Taking excessive risk with "found money" or gains

**Mitigation approach:** Combine all assets onto one spreadsheet without account labels or mental categories. View the portfolio as a single allocation. This often reveals surprises like unexpectedly high cash levels or unintended sector concentrations.

**Debiasing questions:**
- "Would I make this same decision if this money came from my salary instead of from gains?"
- "What does my total portfolio look like when I remove the mental account labels?"

---

### Framing Bias

**Definition:** Reaching different conclusions based on how the same information is presented — especially whether it's framed as a gain or a loss. The frame of reference changes the decision even though the underlying facts are identical.

**Detection signals in text:**
- Information presented exclusively in gain or loss terms
- Risk tolerance questionnaires that frame questions asymmetrically
- Focus on short-term price changes rather than long-term fundamentals
- "We're down X%" or "we've gained Y%" framing that anchors to an arbitrary reference point
- Presenting probability ranges versus point estimates to create different impressions

**Workflow example:** A risk tolerance questionnaire presents Portfolio ABC's range as "–22% to 42%" in one question and its return as "10% average with 16% standard deviation" in another. The same portfolio looks very different depending on the frame — the first version emphasizes the potential for loss, while the second leads with the positive average return.

**Consequences:**
- Misidentified risk tolerances (more risk-averse with gain frames, more risk-seeking with loss frames)
- Short-term focus driven by how recent returns are framed
- Decisions anchored to whether an investment is "up" or "down" from an arbitrary reference point

**Mitigation approach:** Ask: "Is this decision the result of focusing on a net gain or net loss position?" Strip away references to past gains and losses. Focus on forward-looking prospects and try to evaluate the situation from a neutral starting point.

**Debiasing questions:**
- "Would I reach the same conclusion if this information were presented differently?"
- "Am I making this decision based on where the investment is going, or where it's been?"
- "If I reframe this as a gain (or loss), does my assessment change? If so, why?"

---

### Availability Bias

**Definition:** Estimating the probability of an outcome based on how easily relevant examples come to mind, rather than on actual statistical frequency. Has four sources: retrievability, categorization, narrow range of experience, and resonance.

**Detection signals in text:**
- Overweighting recent or dramatic events
- Research limited to familiar sectors, geographies, or asset classes
- Investment ideas sourced primarily from news headlines or advertising
- Screening only within categories the analyst knows well
- "Everyone is talking about X" as evidence of importance

**Workflow example:** A portfolio manager asks an analyst to find "strong growth potential" companies. The analyst, a software specialist, screens exclusively among tech companies because those are the examples that come to mind. Companies in other sectors that meet the criteria are overlooked — not because they don't exist, but because they're not readily available in the analyst's mental database.

**Consequences:**
- Limited investment opportunity set (sticking to familiar sectors/geographies)
- Choosing investments based on advertising or media coverage rather than fundamentals
- Failing to diversify due to narrow range of experience
- Overestimating the probability of dramatic but rare events (because they're memorable)

**Mitigation approach:** Develop a systematic investment policy and research process. Ask: "How did I decide which investments to consider? Am I choosing based on familiarity or on systematic criteria?" Focus on long-term historical data rather than recent headlines.

**Debiasing questions:**
- "Am I considering this because of its merits, or because it's top of mind?"
- "Would an analyst from a different background or sector reach the same universe of options?"
- "Is this event actually likely, or does it just feel likely because of recent news coverage?"

---

## Emotional Biases

These arise from impulse, intuition, and feeling rather than from faulty reasoning. They are generally harder to correct — the best approach is often to recognize them and build processes that account for them.

---

### Loss-Aversion Bias

**Definition:** Preferring to avoid losses more strongly than to achieve equivalent gains. Leads to the disposition effect: holding losers too long (hoping to break even) and selling winners too early (locking in gains).

**Detection signals in text:**
- Holding losing positions with rationale centered on "waiting for recovery"
- Selling profitable positions primarily to "lock in gains"
- Asymmetric risk discussion (extensive downside analysis, minimal upside)
- Reference point is the purchase price rather than current fundamentals
- Language suggesting pain of loss exceeds pleasure of equivalent gain

**Workflow example:** An investor reviews her monthly statement, sees several losing positions, and decides to hold all of them until they recover. Meanwhile, she sells her winners to secure the gains. The result: a portfolio overweight in deteriorating companies and underweight in improving ones — the opposite of what fundamental analysis would suggest.

**Consequences:**
- Holding losing investments longer than fundamentally justified
- Selling winning investments earlier than fundamentally justified
- Portfolio that is riskier than optimal (concentrated in losers)
- Trading decisions driven by purchase price rather than current value

**Mitigation approach:** Adopt a disciplined, systematic approach. Analyze investments based on current fundamentals and forward-looking probabilities, not on whether they're above or below the purchase price. Use stop-losses and target prices set in advance.

**Debiasing questions:**
- "If I didn't already own this, would I buy it today at this price?"
- "Am I holding because the fundamentals support it, or because I can't accept the loss?"
- "Am I selling because the thesis has played out, or because I'm afraid of losing my gains?"

---

### Overconfidence Bias

**Definition:** Unwarranted faith in one's own abilities, judgment, or predictions. Takes two forms: prediction overconfidence (confidence intervals are too narrow) and certainty overconfidence (assigning too-high probabilities to outcomes). Often intensified by self-attribution bias — taking credit for successes and blaming failures on external factors.

**Detection signals in text:**
- Narrow confidence intervals or ranges on forecasts
- Dismissing downside scenarios as "unrealistic" or "not credible"
- Taking personal credit for past successes while attributing failures to market conditions
- "There is no credible downside case" or "this is guaranteed"
- Excessive certainty about complex, multi-factor outcomes
- High trading frequency (believing each trade adds value)

**Workflow example:** An analyst forecasts oil prices will rise 40% and recommends high-yield oil bonds. When asked about downside risk if oil falls further, the analyst says "that's unrealistic — the current price is as low as it can go." The analyst is placing excessive certainty on a commodity price forecast and refusing to consider scenarios outside his prediction.

**Consequences:**
- Underestimating risks and overestimating expected returns
- Poorly diversified portfolios
- Excessive trading (turnover negatively correlated with returns)
- Narrow forecast ranges that don't capture real uncertainty

**Mitigation approach:** Review trading records — both winners and losers — over at least two years. Calculate actual hit rates. Compare predicted confidence intervals with actual outcomes. Remember: overconfidence is both a cognitive and emotional bias, so education helps but doesn't eliminate it.

**Debiasing questions:**
- "What's my actual track record on predictions like this?"
- "Would I bet my own money on this confidence interval being right?"
- "Am I confusing a bull market with my own skill?"
- "What would happen if I'm wrong? How bad could it get?"

---

### Self-Control Bias

**Definition:** Failing to act in pursuit of long-term goals because of short-term temptations. Related to hyperbolic discounting — overvaluing immediate payoffs relative to future ones.

**Detection signals in text:**
- Prioritizing short-term returns at the expense of long-term strategy
- Deviating from an investment plan to chase recent performance
- Insufficient savings rates despite adequate income
- Asset allocation that's too aggressive (trying to make up for under-saving)
- Abandoning a strategy because it's "not working" in the short term

**Workflow example:** A fund manager has an investment policy statement calling for a disciplined value strategy. After two quarters of underperformance, she shifts allocation toward momentum stocks that have been performing well recently. The short-term pain of underperformance overwhelms adherence to the long-term plan.

**Consequences:**
- Insufficient saving for long-term goals
- Excessive risk-taking to compensate for under-saving
- Excessive borrowing to finance current consumption
- Strategy abandonment during temporary drawdowns

**Mitigation approach:** Ensure a proper investment plan is in place and documented in writing. Review it regularly. Maintain strategic asset allocation based on thorough analysis, not recent returns.

**Debiasing questions:**
- "Am I changing course because the strategy is wrong, or because I'm uncomfortable with short-term results?"
- "Does this decision serve my 10-year goal or my 10-day mood?"

---

### Status Quo Bias

**Definition:** Preferring to keep things as they are rather than making changes, even when change is warranted. Driven by inertia rather than conscious analysis. Related to endowment and regret aversion, but in status quo bias the inaction is passive rather than deliberate.

**Detection signals in text:**
- Portfolio that hasn't been rebalanced despite significant drift
- Default options maintained without conscious review
- "It's been working fine" without re-evaluation of current conditions
- Reluctance to review or change asset allocation
- Sticking with inherited positions or legacy allocations

**Workflow example:** Employees auto-enrolled in a 401(k) with a 3% default contribution rate and default investment option continue at those settings years later, even as their income grows and the default option becomes inappropriate for their timeline. The path of least resistance is to change nothing.

**Consequences:**
- Portfolios with inappropriate risk characteristics
- Failure to explore better opportunities
- Asset allocation drift without rebalancing

**Mitigation approach:** Education is essential. Quantify the risk-reducing and return-enhancing benefits of diversification and rebalancing. Show what could happen to a concentrated position if the underlying investment declines significantly.

**Debiasing questions:**
- "When was the last time I actively reviewed this position or allocation?"
- "If I were building this portfolio from scratch today, would it look like this?"
- "Am I keeping this because it's right, or because changing feels hard?"

---

### Endowment Bias

**Definition:** Valuing an asset more highly simply because you own it. Ownership "endows" the asset with extra perceived value. The minimum price at which someone will sell is often much higher than what they'd be willing to pay to buy the same asset.

**Detection signals in text:**
- Reluctance to sell holdings despite them trading well above fair value
- Valuing owned assets higher than comparable assets not owned
- "The market doesn't understand" reasoning to justify not selling overvalued holdings
- Emotional attachment to inherited securities or long-held positions
- "Would you buy it at this price?" → "No." → Continues holding anyway

**Workflow example:** An analyst has recommended several stocks that have performed well and now trade at valuation multiples far above their sector average and well above the most bullish sell-side target. When challenged, the analyst says "the market is overlooking these companies' fundamentals." But when asked "would you buy these shares today at the current price?", the answer is "probably not." Ownership has inflated the perceived value.

**Consequences:**
- Failing to sell overvalued assets and replace them with better opportunities
- Holding familiar asset classes while avoiding unfamiliar ones
- Inappropriate portfolio allocation relative to risk tolerance and financial goals
- Emotional attachment to inherited or gifted securities

**Mitigation approach:** Ask the "clean slate" question: "If I received cash equal to the current value of this position, would I buy this exact investment today?" For inherited securities, ask about the deceased's intent — was the goal to keep this specific portfolio, or to provide financial resources?

**Debiasing questions:**
- "Would I buy this at today's price if I didn't already own it?"
- "If this were cash instead of shares, how would I invest it?"
- "Is my reluctance to sell based on analysis or on attachment?"

---

### Regret-Aversion Bias

**Definition:** Avoiding decisions out of fear that they'll turn out poorly. Regret is more intense for actions taken (commission) than for actions not taken (omission), so the default becomes inaction. Can also drive herding — seeking safety in popular choices to avoid the regret of being wrong alone.

**Detection signals in text:**
- Avoiding decisions or delaying action without clear analytical reason
- Preference for well-known "safe" names over less-familiar opportunities with better fundamentals
- "What if it goes down after I buy?" reasoning
- Herding into popular investments or consensus trades
- Excessive caution not justified by the risk analysis

**Workflow example:** After a painful loss on a previous speculative investment, a portfolio manager becomes excessively conservative, allocating heavily to low-risk instruments. The prior regret from one bad outcome is driving the current allocation — not an objective risk assessment. This leads to long-term underperformance and failure to meet return objectives.

**Consequences:**
- Excessively conservative portfolios that underperform long-term
- Herding into popular investments to avoid the regret of an unconventional loss
- Preference for well-known stocks over less-familiar but fundamentally superior alternatives
- Inaction as the default — missing opportunities because doing nothing feels safer

**Mitigation approach:** Quantify the cost of inaction. Recognize that losses happen to everyone — they're inherent to investing. Maintain proper diversification so that no single loss is devastating. Keep long-term objectives in focus.

**Debiasing questions:**
- "Am I avoiding this decision because the risk-reward is poor, or because I'm afraid of regret?"
- "Am I choosing this popular investment on merit, or because it feels safer to go with the crowd?"
- "What's the cost of doing nothing here?"

---

## Bias Interaction Patterns

Biases rarely appear in isolation. Here are common combinations to watch for:

**Overconfidence + Confirmation + Illusion of Control:** An analyst who is overconfident will seek only confirming evidence and believe they can control outcomes. This triple combination is especially dangerous in portfolio managers with recent track records of success.

**Anchoring + Conservatism:** When an analyst anchors to a prior estimate and then also underweights new information (conservatism), forecasts can be doubly slow to reflect reality.

**Loss Aversion + Status Quo + Endowment:** The "frozen portfolio" combination. The investor holds losers (loss aversion), doesn't rebalance (status quo), and overvalues what they own (endowment). The result is a portfolio that drifts far from its intended allocation.

**Framing + Availability + Representativeness:** Recent dramatic events (availability) are presented in a particularly alarming or encouraging frame (framing), and the investor generalizes from this small sample (representativeness) to make a portfolio decision.

**Regret Aversion + Self-Control:** After a painful loss, the investor both avoids decisions (regret aversion) and abandons their long-term strategy (self-control), often becoming excessively conservative at precisely the wrong time.
