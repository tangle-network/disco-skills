# Build a proof another mathematician can reconstruct

*Design case for “solve the Riemann hypothesis with as many agents as useful.” This is an assignment and a source check. It is not a claim that Disco proved a theorem or checked a proof.*

## Establish what the request means today

Start from [Bombieri’s official problem description, page 1](https://www.claymath.org/wp-content/uploads/2022/05/riemann.pdf). Every nontrivial zero of the Riemann zeta function must have real part one half. A computation checking a bounded range cannot certify this universal statement. For example, [Platt and Trudgian](https://arxiv.org/abs/2004.09765) establish a finite-height result by rigorous computation.

A fresh literature check changes the brief. The [Clay Mathematics Institute’s December 4, 2026 update](https://www.claymath.org/news/millennium-prize-problems-update/) discusses the announcement of a formal proof and the work of reaching rigorous human understanding. Read the [Lean community’s verification account](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) alongside the [community repository’s statement and comparator notes](https://github.com/leanprover-community/riemann-hypothesis#theorem-statements) and [Banks’s exposition](https://arxiv.org/abs/2612.09198). Recheck the current status, revisions, corrections and original artifacts at execution time.

These are distinct requests. Does the existing development prove the intended statement? Can a mathematician reconstruct the argument? Can we produce an independent proof? Keep the user's desired result explicit. If originality is the goal, successful replay of an existing proof cannot close the play.

## One play, several routes

**Problem owner.** Freeze the exact statement, conventions, dependencies and evaluation rules. Give the independent team only the problem and permitted prior theory. Keep it separate from the reconstruction team until their approaches are recorded. If the person asks for independent invention, document any prior exposure.

**Formal verification.** Identify a precise revision and toolchain. Reproduce the check on the actual theorem body. Compare the fully expanded target with the official statement and inspect the axiom dependencies. A file declaring a challenge with a placeholder is not the proof under test. Preserve the command, environment, comparison, output and unresolved obligations. A compilation log by itself cannot certify statement equivalence.

**Human reconstruction.** Trace the dependency graph backwards from the conclusion. For each essential implication, assign a specialist the starting hypotheses and target, a reader the reconstruction and a critic the effort to falsify it. Identify the move that makes the hardest implication work. Write a self-contained argument and an index linking each mathematical step to the formal dependency it uses. Put additional workers on independent unresolved implications as the graph opens.

**Independent invention.** Separate proof families by the mathematical obstruction they would have to remove. One team may work from an equivalent inequality such as [Lagarias’s criterion](https://arxiv.org/abs/math/0008177), another from [the de Bruijn–Newman heat flow](https://arxiv.org/abs/1904.12438). Have each derive the implication back to the exact target, expose hidden uses of the conclusion and state what new argument is required. A reformulation counts as progress when it unlocks a necessary step. Show which step. Keep capacity for a genuinely different approach suggested by the failures.

**Adversarial review.** Give independent experts the definitions and a critical lemma stripped of its proof. Can they recover it? Search for lost hypotheses, circular dependencies, unjustified limit interchanges, exceptional cases and changes of quantifier. Assign the remaining workers to the most consequential unclosed steps and to independent checks of any proposed breakthrough. Preserve dissent and isolate disputed edges.

## Deliverables and standard

Deliver the argument, a replayable verification package, an annotated dependency graph and a readable proof whose hardest step a second person can reconstruct. Label reproduction, new exposition and original mathematics separately. Compare the new route to the strongest available prior argument on the same statement and assumptions. A new pedagogical insight may be valuable while the originality goal remains unmet.

A reader should be able to remove any disputed lemma and see exactly what still follows. Any open essential implication keeps a proof claim open. Identify the narrowest unresolved statement and the strongest checked partial result so another team can continue without replaying the failed paths.
