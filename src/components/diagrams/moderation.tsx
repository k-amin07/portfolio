import { Edge, Figure, Group, Label, Node, Svg } from "./kit";

export function ModerationPipeline() {
  const id = "mod";
  return (
    <Figure
      minWidth={720}
      caption="Each comment is embedded and checked against a cache of past human decisions. A close enough match reuses the human label with no model call, and borderline matches can get a cheap yes-or-no check. Only misses reach the LLM, and its label is stored for next time."
    >
      <Svg
        id={id}
        width={900}
        height={350}
        label="Moderation with a semantic cache: a comment is embedded and looked up in a RedisVL cache of past human labels. A hit above the similarity threshold reuses the human label with no LLM call; borderline hits can be confirmed with a short yes-or-no prompt. A miss goes to a small LLM, which rates toxicity from 1 to 10, and the resulting label is stored in the cache."
      >
        <Node x={16} y={40} w={130} h={64} title="Comment" sub="to moderate" />
        <Edge id={id} d="M146,72 H178" />
        <Node x={180} y={40} w={176} h={64} title="Embed" sub="LangCache-Embed or\nall-mpnet-base-v2" />
        <Edge id={id} d="M356,72 H388" />
        <Node
          x={390}
          y={26}
          w={200}
          h={92}
          title="Semantic cache"
          sub="RedisVL, past human labels\nhit if similarity ≥ threshold\n(0.731 for LangCache-Embed)"
          tone="accent"
        />
        <Edge id={id} d="M590,56 H700" accent />
        <Label x={645} y={48} tone="accent">
          hit
        </Label>
        <Node x={702} y={30} w={182} h={52} title="Reuse human label" sub="no LLM call, ~9 ms" />
        <Edge id={id} d="M793,82 V120" dashed />
        <Node x={702} y={122} w={182} h={60} title="Yes/no check" sub="borderline hits only\n~1/3 of the tokens" tone="muted" />

        <Edge id={id} d="M490,118 V206" />
        <Label x={500} y={166} anchor="start">
          miss
        </Label>
        <Group x={176} y={210} w={464} h={92} label="Small LLM" />
        <Node x={192} y={228} w={220} h={56} title="Rate toxicity" sub="1–10 + five-word reason" />
        <Edge id={id} d="M412,256 H442" />
        <Node x={444} y={228} w={180} h={56} title="Label" sub="7 or more = toxic" />
        <Edge id={id} d="M624,256 H660 V140 H560 V120" />
        <Label x={668} y={204} anchor="start">
          store label
        </Label>
        <Label x={450} y={334}>
          scored against 107K human-rated comments: accuracy, F1, Cohen&apos;s kappa, cost, latency
        </Label>
      </Svg>
    </Figure>
  );
}
