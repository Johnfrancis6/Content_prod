# Test programme (D-142)

Approved by Franco on 2026-12-27 (« Valider le programme »). Aim: find which formats, calls and thumbnails work best for the channel. One change at a time; the rest of the system does not move during the tests, except to fix an error.

| Test | Compared | Where | Measured |
|---|---|---|---|
| T1 thumbnails | character, object alone, big number (very different from each other) | 007 first, then each long video | winner of YouTube's A/B test (watch time), CTR |
| T2 subscribe call | plain "subscribe" (010), subscribe with a reason (011) | the first call of the long video, the others unchanged | subscribers per 1,000 engaged views |
| T3 opening | direct action, question | 4 Shorts, 2 of each | % stayed to watch |
| T4 format | "why nobody can copy…", money affair | 4 long videos, 2 of each | impressions, average % viewed, subscribers |

## Rules
1. Numbers read at D+7 and D+28 from Franco's YouTube Studio (screenshots are enough), written in the table below; also in the video's `evals.json` `audience` where the field exists.
2. Count **engaged** views, not public views: since 2026-08-24 a public view counts from the first frame, autoplay included.
3. Under 1,000 engaged views: a tendency, not a rule (threshold set by the agent).
4. An idea becomes a rule only after winning **twice**, and after Franco's OK.
5. T1 uses YouTube's own tool (https://support.google.com/youtube/answer/16391400): up to 3 thumbnails, two weeks at most, long videos only, advanced features needed; changing the title or thumbnail stops the test. Test "Thumbnail only".
6. T2 to T4 compare different videos: the subject also changes the result. Say so with each reading.
7. T2 example of a reason: "we follow the money behind one company". "Every week" only if the pace holds.

## Readings

| Test | Video | Variant | Day | Engaged views | Impressions | CTR % | Avg viewed % | Subscribers | Note |
|---|---|---|---|---|---|---|---|---|---|
| start | 007 | thumbnail A (character), before T1 | D+2 (2026-12-27) | ≈ 200 (23.3 h ÷ 7:00) | 3,800 | 3.2 | 38 | +1 | 606 public views; no spoken subscribe call |
| start | 008 Short 1 (MUSK vs MUSK) | — | 11 h (2026-12-27) | ≈ 527 (70.6 % of 747) | — | — | — | +1 | 70.6 % stayed to watch; 8 likes |
| start | 008 Short 1 (MUSK vs MUSK) | — | ≈ 17 h (2026-12-27) | ≈ 850 (70.6 % of 1.2K) | — | — | — | +2 | 523 views in the last 60 minutes; 95 % Shorts feed; 11 likes; 5.0 h |
| reading | 008 SpaceX (long) | drawn Musk thumbnail live on the day of reading (date of the change not known) | D+3 (2026-12-30) | ≈ 45 (2.9 h ÷ 3:54) | 1,600 | 2.1 | 39 | +1 | 170 public views; 69.9 % at 0:30; 1 like; 82 % Browse, 12 % Suggested. A tendency only |

## Status
- **From 013 (D-146)**: thumbnails keep one formula (known name, drawn face, same style). T1 goes on with 007 and the thumbnails already made for 009 to 012; later A/B tests change one thing inside the formula (expression, or the object behind, or the words).
- T1 on 007: thumbnails A, C, D ready (`videos/007-asml/07_publish/thumbnails/`); approved by Franco on 2026-12-27 (« je valide les miniature »); he starts the test in Studio.
- T2: for the sessions of 010 and 011. T3, T4: not started; videos not chosen.
