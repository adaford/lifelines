# Heirlooms (25 December 2026)

The owner asked for heirlooms: ten for every skill, each earned by a unique challenge of mild to severe difficulty found throughout the game, each adding +.1 to its skill "just show in the final value", kept for whichever character is being played, with a new tab that is a 2D trophy hall where they can be inspected.

**The rule.** There are 70 heirlooms, ten for each of the seven ratings. Each has one challenge. The first time the character being played meets it, the family holds that heirloom for good.

- **Permanent.** The collection stays through succession, through "Begin a new family", and for every later character. Nothing in the game removes an heirloom.
- **+0.1 each.** Every heirloom held adds 0.1 to its rating for whoever is being played, and never for relatives. `effectiveStats` adds it as a third layer, after the bounded base rating with its family benefits and after timed modifiers. Like a timed modifier it is not cut off at 10, so a full case is +1.0 and a rating can read 10.5/10.
- **A real rating.** The bonus counts wherever the final rating counts (grades, activity results, job fit, event odds, dating, mortality) and toward other challenges. Base ratings in the save do not change, so children inherit from base ratings as before.
- **Shown only in the final value.** There is no badge and no separate line in a rating's popup. The hall is where the bonus is explained.

**Earning.**

- Challenges are checked at the end of every year and after the actions that can complete one: an event choice, joining a school activity or a college team, choosing college or work, taking a job, beginning a relationship, proposing, adopting, and continuing as an heir.
- A read never awards. Loading, rendering, forecasts, odds, previews and help change nothing, and the forecast does not preview an heirloom.
- An award draws no random number, takes no id and writes no journal entry. It adds one record to the collection: the heirloom's id and the name, age and generation of the character who earned it.
- A new +0.1 can complete another challenge (Health 8.9 becomes 9.0), so the check repeats until nothing more is earned.
- The dead earn nothing. A character who dies in the year that would have completed a challenge does not earn it.
- Challenges read what the player is shown: ratings to one decimal, letter grades, and percentages as printed. None reads money.

**Existing lives.** Loading changes nothing. At its next year or awarding action, a life saved before this record is credited with every challenge its current state shows as met, such as a marriage, an age, a rating or four children. Moments that have passed are not credited: an event from an earlier year, an evening class already chosen, or school years graded before record 052 kept yearly grades.

**The 70 challenges.** Each rating has two mild, three moderate, three hard and two severe challenges, listed easiest first; that is also the order of the places in its case. "Best style" is the share of first lives that earned the heirloom under the scripted play style that earned it most often (see "How hard they are").

**Health**

| Heirloom | ID | Challenge | Tier | Best style |
| --- | --- | --- | --- | --- |
| Birthday Cake Stand | `birthday_cake_stand` | Reach age 50. | Mild | 97% |
| Retirement Watch | `retirement_watch` | Reach age 65. | Mild | 94% |
| Garden Oak | `garden_oak` | Reach age 75. | Moderate | 90% |
| Hand-Knit Scarf | `hand_knit_scarf` | Have a parent reach age 90. | Moderate | 52% |
| Sunday Bicycle | `sunday_bicycle` | Reach Health 9.0. | Moderate | 93% |
| Patient Hourglass | `patient_hourglass` | Reach age 85. | Hard | 77% |
| Anniversary Glasses | `anniversary_glasses` | Reach age 85 beside your living spouse. | Hard | 69% |
| Porcelain Teacup | `porcelain_teacup` | Reach age 85 with Health at 9.0 or better. | Hard | 74% |
| Marathon Medal | `marathon_medal` | Run a marathon. | Severe | 23% |
| Family Album | `family_album` | Reach age 85 with three different characters. | Severe | 0% (100% over ten generations) |

**Mental stability**

| Heirloom | ID | Challenge | Tier | Best style |
| --- | --- | --- | --- | --- |
| Well-Worn Toolbox | `well_worn_toolbox` | Spend 25 years in one role. | Mild | 98% |
| Worn Briefcase | `worn_briefcase` | Reach 50% Career progress. | Mild | 98% |
| Silver Anniversary Spoon | `silver_anniversary_spoon` | Reach 25 years together with your spouse. | Moderate | 98% |
| Harbor Anchor | `harbor_anchor` | Reach Mental stability 8.0 as an adult. | Moderate | 99% |
| Front Door Key | `front_door_key` | Retire while living and continue as your own child. | Moderate | 0% (100% over ten generations) |
| Silk Top Hat | `silk_top_hat` | Reach 100% Career progress. | Hard | 93% |
| Golden Anniversary Clock | `golden_anniversary_clock` | Reach 50 years together with your spouse. | Hard | 78% |
| Gold Star Pin | `gold_star_pin` | Reach 100% Job performance. | Hard | 49% |
| Snow-Globe Castle | `snow_globe_castle` | Reach Lifestyle 8.0 while employed. | Severe | 12% |
| Seven-Point Crown | `seven_point_crown` | Have all seven ratings at 8.0 or better at once. | Severe | 23% |

**Attractiveness**

| Heirloom | ID | Challenge | Tier | Best style |
| --- | --- | --- | --- | --- |
| First Love Letter | `first_love_letter` | Begin a relationship. | Mild | 99% |
| Three Bouquets | `three_bouquets` | Meet three new people in a single year. | Mild | 97% |
| Pressed Rose | `pressed_rose` | Date someone with 6.0+ Attractiveness. | Moderate | 81% |
| Tailored Coat | `tailored_coat` | Reach Attractiveness 7.0 as an adult. | Moderate | 70% |
| Ribboned Heart Box | `ribboned_heart_box` | Date someone with 7.0+ Attractiveness. | Moderate | 81% |
| Studio Clapperboard | `studio_clapperboard` | Become famous. | Hard | 40% |
| Cut-Glass Gem | `cut_glass_gem` | Reach Attractiveness 8.0 as an adult. | Hard | 41% |
| Shooting Star Plaque | `shooting_star_plaque` | Reach Fame 10.0. | Hard | 27% |
| Cupid’s Arrow | `cupids_arrow` | Date someone with 8.0+ Attractiveness. | Severe | 30% |
| Old Television Set | `old_television_set` | Become a public face. | Severe | 19% |

**Intelligence**

| Heirloom | ID | Challenge | Tier | Best style |
| --- | --- | --- | --- | --- |
| Honor Roll Card | `honor_roll_card` | Finish elementary school with honors. | Mild | 98% |
| Dog-Eared Textbook | `dog_eared_textbook` | Earn an A+ in a high school year. | Mild | 86% |
| Tasseled Cap | `tasseled_cap` | Graduate from college. | Moderate | 80% |
| Valedictorian Scroll | `valedictorian_scroll` | Finish high school with an A+ GPA. | Moderate | 61% |
| Reading Lamp | `reading_lamp` | Reach Intelligence 10.0. | Moderate | 99% |
| Schoolroom Abacus | `schoolroom_abacus` | Reach Intelligence 9.0 during your school years. | Hard | 20% |
| Stone Owl | `stone_owl` | Graduate from the highly selective university. | Hard | 20% |
| Brass Microscope | `brass_microscope` | Graduate from college with an A+ GPA. | Hard | 17% |
| Model Rocket | `model_rocket` | Reach 100% Career progress by age 40. | Severe | 10% |
| Thirteen-Year Medal | `thirteen_year_medal` | Earn an A+ in every school year from kindergarten to 12th grade. | Severe | 6% |

**Strength**

| Heirloom | ID | Challenge | Tier | Best style |
| --- | --- | --- | --- | --- |
| First Team Sneakers | `first_team_sneakers` | Join a school sports team. | Mild | 99% |
| Work Gloves | `work_gloves` | Take a job that rates Strength +3. | Mild | 36% |
| School Trophy | `school_trophy` | Earn an A+ in a school sport. | Moderate | 91% |
| Varsity Cap | `varsity_cap` | Play four seasons on a college team. | Moderate | 73% |
| Old Boxing Gloves | `old_boxing_gloves` | Reach age 65 with Strength at 7.0 or better. | Moderate | 94% |
| Signed Baseball | `signed_baseball` | Reach Strength 8.0 during your school years. | Hard | 23% |
| Two-Letter Jersey | `two_letter_jersey` | Hold an A+ in a school sport and an extracurricular at once. | Hard | 36% |
| Stadium Megaphone | `stadium_megaphone` | Become famous for a sport. | Hard | 18% |
| Conference Pennant | `conference_pennant` | Earn a B or better in a college sport. | Severe | 15% |
| Match Ball | `match_ball` | Work as a professional athlete. | Severe | 6% |

**Social**

| Heirloom | ID | Challenge | Tier | Best style |
| --- | --- | --- | --- | --- |
| Wedding Band | `wedding_band` | Get married. | Mild | 99% |
| Threadbare Teddy | `threadbare_teddy` | Have four children. | Mild | 96% |
| Guest Book | `guest_book` | Reach Social 9.0. | Moderate | 98% |
| Hallway Backpack | `hallway_backpack` | Raise four children to age 18. | Moderate | 78% |
| Sunday Telephone | `sunday_telephone` | Have a 9.0 relationship with a living parent as an adult. | Moderate | 85% |
| Shared Fishing Rod | `shared_fishing_rod` | Have a 9.0 relationship with a grown child. | Hard | 82% |
| Twin Lockets | `twin_lockets` | Reach a 10.0 relationship with your partner. | Hard | 45% |
| Notched Door Frame | `notched_door_frame` | Continue the story into a fifth generation. | Hard | 0% (100% over ten generations) |
| Holiday Pie Tin | `holiday_pie_tin` | Reach age 85 with six living children. | Severe | 20% |
| Founder’s Bell | `founders_bell` | Continue the story into a tenth generation. | Severe | 0% (100% over ten generations) |

**Creativity**

| Heirloom | ID | Challenge | Tier | Best style |
| --- | --- | --- | --- | --- |
| Recital Violin | `recital_violin` | Earn an A+ in a school extracurricular. | Mild | 95% |
| Lopsided Vase | `lopsided_vase` | Choose a creative subject at an evening class. | Mild | 60% |
| Parlor Piano | `parlor_piano` | Reach Creativity 10.0. | Moderate | 98% |
| First Edition | `first_edition` | Have your novel published. | Moderate | 75% |
| Handwritten Score | `handwritten_score` | Spend 20 years in a job that rates Creativity +3. | Moderate | 26% |
| Childhood Sketchbook | `childhood_sketchbook` | Reach Creativity 9.0 during your school years. | Hard | 18% |
| Stage Masks | `stage_masks` | Become famous for an extracurricular. | Hard | 16% |
| Studio Microphone | `studio_microphone` | Reach 100% Career progress in a job that rates Creativity +3. | Hard | 21% |
| Opening Night Ticket | `opening_night_ticket` | Reach Fame 10.0 for an extracurricular. | Severe | 12% |
| Kitchen Radio | `kitchen_radio` | Write a song that spreads around school. | Severe | 9% |

How the owner's examples were placed:

- "Get an A+ in high school" is `dog_eared_textbook`: one high school year graded A+. A player who studies earns it in most lives, so it is mild.
- "Date a girl with 8.0+ attractiveness" is `cupids_arrow`, for a partner of any gender shown at 8.0 or more. It is kept at exactly 8.0 and is severe, because such partners are rare: no more than 3% of the ordinary scripted styles dated one, against 7% of the style that waits for a 7.0+ partner and 30% of the style that stays single until someone at 8.0+ says yes.
- "Become famous" is `studio_clapperboard`, and is hard.
- "Get promoted X times": the game has no promotion count, so Career progress (50%, 100%, and 100% by age 40) and years in one role stand in for it.
- "Live to X years": 50, 65, 75 and 85. The playable chapter closes at 85, so no challenge asks for more.
- "Have X kids": four children, four raised to 18, and six living at 85.

**How hard they are.** `scripts/audit-heirlooms.mjs` plays seeded families with the real engine under nine scripted play styles and reports how often each heirloom is earned. The styles run from one that only presses Next year to ones that put study, self-care, a sport, an extracurricular or family first, or that stay single until someone with 7.0+ or 8.0+ Attractiveness says yes. The figures describe those scripts, not real players.

- **One life.** 240 seeded families per style (seeds 1001 to 1240), first character only. At least one style earned 66 of the 70. The other four need several lives by design: `family_album`, `front_door_key`, `notched_door_frame` and `founders_bell`.
- **The collection after one life**, as the mean and the most any family held:

| Style | Mean | Most |
| --- | --- | --- |
| Only presses Next year | 4.8 | 14 |
| Study and career first | 23.2 | 38 |
| Friends and family first | 14.2 | 30 |
| Self-care first | 27.2 | 37 |
| A sport first, then a professional career | 29.3 | 43 |
| An extracurricular first | 23.9 | 36 |
| Self-care, single until a 7.0+ partner | 27.2 | 39 |
| Self-care, single until an 8.0+ partner | 23.5 | 38 |
| Family first, six children | 14.3 | 29 |

- **Ten generations.** 60 families under the study, self-care and family styles held 39.7, 40.0 and 40.6 heirlooms on average, and 52 at most. Every lineage challenge was earned: `family_album` by 82% to 100% of families, `front_door_key` by 72% to 100%, and the fifth and tenth generations by all of them.
- **No one way of playing fills the hall.** Only the study style finished high school with an A+ GPA (61%). Only the sport style played four college seasons (73%). The family style reached a 10.0 partner relationship in 45% of lives, and no other style in more than 6%.
- **Choices the scripts do not seek.** `work_gloves` shows 36% because the scripts take the best-fitting job. In a separate check of 292 lives that reached 18, 252 (86%) could take a Strength +3 job at once.

**The hall.** The bottom navigation gains a fourth tab, Heirlooms, after Year, Career and Family.

- A summary panel shows how many are held ("12 OF 70") above a progress bar, with a `?` popup: "Complete a challenge to earn its heirloom for good; tap any place in the hall to see how. Each one adds +.1 to its rating for every character you play."
- Below it are seven cases in the usual rating order. Each case shows its count and bonus ("3 of 10 · +.3") and two shelves of five places, the easier five on top.
- An earned heirloom shows in color. One still to earn shows as a dark silhouette.
- Every place is a touch target of at least 44 pixels that opens a card: the heirloom, "+.1" and its rating, its tier, and its challenge. Once earned, the card adds a one-sentence story and who earned it ("Earned by Benjamin Santos at age 50, generation 2.").
- The tab shows no ratings header, like Career and Family.

**Notices.** The year review lists "Heirloom earned" or "Heirlooms earned" under the rating changes, and its ratings already include them. Heirlooms earned by any other action join that action's toast ("Choice saved. Heirloom earned: Lopsided Vase." or "3 heirlooms earned."). "Begin a new family" says "Your heirlooms carry over."

**What it replaces.** The bottom navigation of the original spec had three tabs (Year, Career, Family); it now has four. Final ratings above 10 used to need a timed modifier; an heirloom on a rating of 10 now does the same, and the rating bar already stretched its scale for that case.

**What stays the same.** The schema stays at 20, and saved lives load unchanged.

- `heirlooms` is a new optional field of a save. It is absent until the first award and is never an empty list. It is validated: at most 70 records, each a known id held once, with a name of 1 to 50 characters, an age from 0 to 85 and a generation.
- A year review can hold `heirlooms`, the ids that year earned, each of which the family must hold.
- A malformed collection makes a save invalid, as any other bad field does. It is never repaired.
- A save without the field loads byte for byte and plays exactly as before until it earns its first heirloom. The build from before this record accepts a save that holds heirlooms and keeps them through a reload.
- An imported story brings its own collection, exactly as it was exported, and the restore dialog says how many heirlooms of the current life would be left behind. An invalid import still changes nothing.
- When the stored life cannot be read, the fresh life that replaces it keeps the stored collection if that part is intact.
- No random draw was added, moved or removed. A seeded life plays out differently only from the point where an heirloom's +0.1 changes a later result.
- No existing id, event or stored text changed. The 70 heirloom ids are permanent from now on.
- Lifestyle is still the only financial number shown, and heirlooms are game fiction like every other rule.

**Percentile reference.** The calibration cohort plays to 18 and earns a few heirlooms on the way, such as Social 9.0 or Attractiveness 7.0 at 18, so its measured ratings moved a little: 249 of the reference's 558 numbers changed, none by more than 0.02. `percentile-reference.js` was regenerated with the documented command, without fitting, and a second run produced the identical file.

Cache token: `heirlooms`.

**Validation.**

- `npm test`: 884 tests, 877 passed, 0 failed and 7 skipped. The skips are the absent optional baselines listed in record 052.
- 30 new tests in three files:
  - `test/heirlooms.test.js` (15). The catalog's shape and copy rules. The +0.1 layer, including past 10. A met case and a near miss for each of the 70 challenges. Awards after actions, at the end of a year, by an event choice and by an automatic event, with no random draw, id or journal entry. The dead earning nothing. A life from before this record being caught up. Succession and a new family. No challenge failing to evaluate on real seeded lives.
  - `test/heirloom-save.test.js` (5). The round trip, 22 malformed collections refused, and loads and reads that award nothing. Against the runtime frozen before this change (`.baselines/pre-heirlooms`, local only): identical play until the first heirloom, and saves that cross between the two builds in both directions.
  - `test/heirloom-app.test.js` (10). The hall's structure, earned places and case counts, the card for every heirloom, the help popup, the year review, toasts, the new-family and restore dialogs, and an unreadable stored life.
- Existing tests in twelve files compared ratings, or a whole save, that now include a just-earned heirloom. They set heirlooms aside through `test/helpers/heirlooms.js`, and no expected rating changed. The navigation assertions in `test/app.test.js` now expect four tabs.
- `node scripts/verify-assets.mjs` passed: 44 local assets match source, all on token `heirlooms`.
- `percentile-reference.js` was regenerated twice, and both runs gave git hash `c7cf46a4ae9de64f6a55d219c9344a0527f40e3a`.
- A clean checkout of the commit passed its suite, with only baseline-dependent skips.
- No browser or visual checks were done, per the owner's preference.
