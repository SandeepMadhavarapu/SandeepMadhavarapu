# TriAgent Radar

[Open the dashboard](https://triagent-radar.vercel.app/) · [Watch an illustrated walkthrough](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/9)

![Dashboard preview](showcase/radar.webp)

## The problem

Internships, hackathons and student policy updates arrive on different schedules. A listing can remain visible after its deadline. I wanted a way to browse opportunities and still check each original source.

## How the reader moves through the product

```mermaid
flowchart LR
 A[Company boards] --> D[Dashboard]
 B[Event listings] --> D
 C[Policy sources] --> D
 D --> E[Filter by topic]
 E --> F[Original source]
```

**Design choice.** Keeping categories separate makes it easier to compare deadlines without treating policy updates as job listings. Opening the original posting is the last step before applying.

**Try it.** Switch between internships and hackathons. Open a source and check the actual deadline, eligibility and location. If a source is missing or outdated, use the original provider.

**Verification boundary.** The [public check](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/audit.yml) checks page availability and screenshot freshness. It cannot certify individual listings or determine immigration eligibility. This walkthrough describes the public interface. Implementation and account data remain private.

![Recorded dashboard walkthrough](assets/radar.gif)
