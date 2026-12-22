/*
 * Survivor Season 51 Pool — data file
 * ------------------------------------------------------------------
 * Edit this file after each episode airs. Nothing else needs to change —
 * index.html recalculates every score from what's here.
 *
 * HOW TO SCORE AN EPISODE
 * ------------------------------------------------------------------
 * Picks lock before episode 2, so scoring starts at episode 2 — episode 1
 * events (including Aaliyah's boot) are NOT scored, just reflected in status.
 * Each contestant has three arrays: outwit, outplay, outlast.
 * Array index 0 = Episode 2 (the first SCORED episode), index 1 = Episode 3, etc.
 * Add a number to the END of each contestant's array for the new episode
 * (use 0 if they earned nothing in that category that week).
 *
 * Point values (per the pool rules):
 *   OUTWIT
 *     +2  attended tribal council and received zero votes
 *     +3  had votes against them nullified by an idol play
 *     (both can happen the same episode -> enter 5)
 *
 *   OUTPLAY
 *     +2  won individual immunity
 *     +1  on the team/tribe that won a challenge (reward OR immunity)
 *     +1  won an individual reward
 *     (these stack -> add them together for that episode's entry)
 *
 *   OUTLAST
 *     +1  simply remained in the game after a tribal council happened
 *         (every contestant still playing gets this, whether or not
 *         they personally attended that tribal)
 *     FINALE BONUS (add on top of the +1 in the finale episode slot):
 *       +1 third place
 *       +2 runner-up (second place)
 *       +3 sole survivor (winner)
 *     Example: the winner's final episode entry should be 1 + 3 = 4
 *
 * STATUS
 *   status: "active"      -> still playing
 *   status: "eliminated"  -> voted out / medically evacuated / quit
 *   eliminatedEpisode: episode number they were voted out (null if active)
 *
 * When the season ends, set actualWinner to the contestant's exact
 * name string (must match a name below) so the site can show who
 * correctly predicted the Sole Survivor for tiebreaker purposes.
 */

const SURVIVOR_DATA = {
  season: 51,
  lastUpdated: "2026-12-22",
  episodeCount: 12, // number of SCORED episodes (episode 2 is scored episode #1)
  actualWinner: "Sharonda Cox",

  // Episode 1 (unscored): Toka lost immunity, voted out Aaliyah 6-2 (Jenna had the other 2).
  //   Lewis spent episode 1 on Exile Island, then joined Toka for episode 2.
  // Episode 2 (scored): Toka swept reward + immunity. Savu went to tribal,
  //   voted out Ana 6-4 (Eric had the other 4). No idol/advantage nullified any votes.
  // Episode 3 (scored): combined reward/immunity challenge, Savu won both. A Journey twist
  //   sent Carter (Savu) to Toka's camp; he missed the boat back and was forced to mutiny to
  //   Toka BEFORE the challenge, so he competed (and lost) with Toka, not Savu. Rob (Savu)
  //   quit the game over foot/leg infection fears BEFORE the challenge, so he gets no
  //   challenge credit either. Devin (Toka) visited Savu's camp on the same Journey and
  //   found an Extra Vote advantage with Sharonda, but returned to Toka in time to compete
  //   and vote; the advantage was not played. Toka (now 11 strong with Carter) went to
  //   tribal: voted out Patt 6-5 over Kilby. No idol/advantage was played or nullified any vote.
  // Episode 4 (scored): tribe swap into three new tribes of 17. New Toka: Mike, Carter,
  //   Brady, Maggie, Thien An, Kristin. New Savu: Devin, Ori, Jelly, Alexis, Jenna. New Dina
  //   (red, new beach): Lewis, Kilby, Sharonda, Eric, Linnea, Cristian. Reward/immunity
  //   challenge: top two tribes won immunity, with 1st (Dina) also winning a full coffee kit
  //   and 2nd (Toka) a jar of iced coffee -> Dina gets the full +2 (reward+immunity), Toka
  //   gets +1 (immunity only, by pool-rules convention 2nd place isn't credited for winning
  //   a challenge), Savu placed last and went to tribal. Jelly is still sitting on a
  //   found idol but did not play it. New Savu voted out Jenna 4-1 (Alexis, Devin, Jelly, Ori
  //   voted Jenna; Jenna voted Alexis) -- Devin, Jelly, and Ori received zero votes, but Alexis
  //   took Jenna's lone vote. No idol/advantage was played or nullified any vote.
  // Episode 5 (scored): immunity challenge (with a reward of pastries bundled in) sent two
  //   tribes to a double tribal. Toka swept it (reward+immunity, full +2 to all six: Mike,
  //   Carter, Brady, Maggie, Thien An, Kristin), while Dina and Savu both lost and got no
  //   outplay credit. A journey twist pulled Maggie away after the win and gave her two extra
  //   votes to hand out; she gave both to Lewis and Kilby on Dina. Savu tribal: Devin, Ori,
  //   and Jelly's Helicopter Alliance voted out Alexis 3-1 (Alexis's lone vote went to Devin,
  //   so he doesn't get zero-vote credit; Ori and Jelly do). Dina tribal: Maggie's extra votes
  //   pushed Lewis vs. Linnea to a 4-4 tie; in the four-way tiebreak discussion among Kilby,
  //   Eric, Sharonda, and Cristian, the latter three abandoned Lewis and sent Linnea home by
  //   consensus before any rocks were actually drawn -- Kilby, Eric, Sharonda, and Cristian
  //   all received zero votes (Lewis and Linnea both received votes, no bonus). No idol was
  //   played or nullified any vote at either tribal (Lewis's "Blood Idol" was a bluff, never
  //   real).
  // Episode 6 (scored): a Summit journey twist sent Sharonda (Dina), Ori (Savu), and Kristin
  //   (Toka) away together; two take a reward feast and the third stays on Exile for a
  //   "tethered" idol. Sharonda convinced Kristin to stay on Exile (Kristin got the idol,
  //   unplayed), so Sharonda and Ori took the feast -- but per pool convention, Summit/Journey
  //   rewards don't count as a scored individual reward, so no outplay credit for that. Kristin
  //   also missed the main immunity challenge by staying on Exile, so she gets no tribe-win
  //   credit either (same convention as Carter/Rob in episode 3 -- credit follows who actually
  //   competed). Immunity challenge ("Challenge Pitch"): Toka (An, Brady, Carter, Maggie, Mike)
  //   and Dina (Cristian, Kilby, Eric, Lewis, Sharonda, who returned in time to compete) were
  //   both safe; Savu (Devin, Jelly, Ori) lost and went to tribal. 3-person Savu tribal: Jelly
  //   and Devin voted out Ori 2-0 -- Jelly and Devin received zero votes. No idol was played or
  //   nullified any vote.
  // Episode 7 (scored): the merge! Final 13 combine into one tribe. A classic grub-eating
  //   challenge (first 10 to finish earn a seat at the merge feast) serves as the reward:
  //   Kristin, Cristian, and Sharonda miss out; the other ten (An, Jelly, Brady, Carter, Kilby,
  //   Devin, Eric, Lewis, Maggie, Mike) get the feast and the +1 reward credit. Individual
  //   immunity (a balance challenge) goes to Mike. Kristin quietly hands her still-secret
  //   "tethered idol" (found on Exile in episode 6) to Sharonda for safekeeping -- still
  //   unplayed, no vote nullified. First merge tribal: Brady voted out 9-4 over Eric and
  //   becomes the season's first jury member. Eric drew the 4 dissenting votes, so no
  //   zero-vote bonus for him; every other remaining contestant received zero votes.
  // Episode 8 (scored): pairs twist at the merged tribe. One pair wins immunity + reward and
  //   everyone votes on pairs; idols protect a whole pair, and a Shot in the Dark covers both
  //   members of a pair. Lewis/Sharonda won immunity and a spaghetti feast (tag-alongs Kristin
  //   and Jelly get no reward credit, per Journey/Summit convention) -> Lewis and Sharonda get
  //   2 + 1 = 3 outplay. Jelly played her idol for herself and Devin, nullifying all votes on
  //   them (+3 each). Cristian's Shot in the Dark protected himself and Carter, nullifying one
  //   vote each (+3 each, Shot in the Dark treated like an idol). Kristin's Shot in the Dark
  //   missed. Kristin/Kilby voted out as the first two jurors. Zero-vote credit (+2) to An, Eric,
  //   Maggie, Mike, Lewis, and Sharonda (no full vote breakdown in the recap; assumed).
  //   Eric held Cristian's extra vote but didn't use it (no points).
  // Episode 9 (scored): reward challenge won by a team of five (Lewis, Mike, Devin, Thien An,
  //   Eric) -- helicopter tour + fried chicken feast, +1 each for the team win. Individual
  //   immunity: Carter (+2), outlasting Lewis in an endurance challenge. Tribal: Lewis was the
  //   target; the tribe was offered a coin-flip twist (call it right = immunity, an idol and
  //   double the prize; wrong = flipper goes to the jury without a vote). Lewis called "fire,"
  //   the coin landed on water, and he became the third juror. Carter holds an idol, unplayed.
  //   No vote nullified. Eric gave his extra vote back to Cristian, unplayed. Zero-vote credit
  //   (+2) to all nine remaining (no vote breakdown in the recap; assumed).
  // Episode 10 (scored): double-tribal episode. Mike won the reward challenge (balance), earning
  //   individual reward + immunity credit (+3); Cristian won the second immunity challenge
  //   (foot-stacking, +2); Cristian, Maggie, and Sharonda tagged along on the PB&J reward
  //   (no reward credit, per Journey/Summit convention). Tribal 1 (final 9): Maggie voted out
  //   7-1-1 (Devin and Jelly each got one vote; Thien An voted Devin, Jelly voted Maggie).
  //   Tribal 2 (final 8): Sharonda's plan split the Salt Alliance and Carter was voted out 5-2-1
  //   with an idol in his pocket, unplayed (Thien An got 2, Mike 1). No vote nullified. Zero-vote
  //   credit (+2 per tribal): tribal 1 to Thien An, Carter, Cristian, Eric, Mike, Sharonda;
  //   tribal 2 to Cristian, Devin, Eric, Jelly, Sharonda. Outlast: +1 per tribal survived, so the seven
  //   survivors get 2, Carter 1 (outlasted Maggie), Maggie 0.
  // Episode 11 (scored): Sharonda won the combined reward/immunity challenge (+3), taking Devin
  //   and Jelly on the reward (no credit, per tag-along convention). Eric used his Shot in the
  //   Dark in place of his vote and received zero votes (no nullification credit). Tribal:
  //   Cristian voted out and becomes a juror, holding Carter's idol unplayed. Thien An received
  //   votes (no zero-vote credit); Devin was sent back to camp by Sharonda's ProbstPower and missed tribal (no credit); zero-vote credit (+2) to Jelly, Eric, Mike, Sharonda
  //   (no full vote breakdown in the recap; assumed). Outlast +1 for the six survivors.
  // Episode 12 (scored): loved-ones episode. Jelly won the individual reward (+1) and took Mike
  //   and Sharonda along (no credit, per tag-along convention); Devin, Thien An, and Eric lost.
  //   Mike won individual immunity (+2). Tribal (final 6, all attended): Thien An voted out 4-2
  //   as Jelly and Sharonda flipped away from Devin's plan; Eric received the other 2 votes.
  //   No idol/advantage/Shot in the Dark played. Zero-vote credit (+2) to Jelly, Devin, Mike,
  //   and Sharonda; none for Thien An or Eric. Outlast +1 for the five survivors, Thien An 0.
  // Episode 13 (scored, FINALE): two tribals. Sharonda won final-5 immunity + reward (+3; steak
  //   dinner shared with Jelly, no tag-along credit); Eric won final-4 immunity (+2). Final 5:
  //   Mike voted out 5th (Mike voted Eric). Final 4: Eric kept his necklace, Jelly lost the fire
  //   challenge to Devin and went out 4th. Final tribal: Sharonda won 9-0-0 (Sole Survivor);
  //   no 2nd place was designated, so Devin and Eric both take the 3rd-place bonus. Outwit:
  //   +2 Devin, Jelly, Eric; +4 Sharonda. Outlast: +1 per tribal survived (Sharonda 2+3,
  //   Devin and Eric 2+1, Jelly 1, Mike 0).
  //   Final tribal bonus (+1 outwit and +1 outplay for finalists): Sharonda +3 (winner), Devin +1.
  contestants: [
    { name: "Aaliyah Puglia",            status: "eliminated", eliminatedEpisode: 1, outwit: [], outplay: [], outlast: [] },
    { name: "Alexis Levine",             status: "eliminated", eliminatedEpisode: 5, outwit: [2, 0, 0, 0], outplay: [0, 2, 0, 0], outlast: [1, 1, 1, 0] },
    { name: "An \"Thien An\" Nguyen",    status: "eliminated", eliminatedEpisode: 12, outwit: [0, 2, 0, 0, 0, 2, 2, 2, 2, 0, 0], outplay: [2, 0, 1, 2, 1, 1, 0, 1, 0, 0, 0], outlast: [1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 0] },
    { name: "Ana Sani",                  status: "eliminated", eliminatedEpisode: 2, outwit: [0], outplay: [0], outlast: [0] },
    { name: "Angelica \"Jelly\" Loblack",status: "eliminated", eliminatedEpisode: 13, outwit: [0, 2, 2, 2, 2, 2, 3, 2, 2, 2, 2, 2], outplay: [2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], outlast: [1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1] },
    { name: "Brady Booker",              status: "eliminated", eliminatedEpisode: 7, outwit: [0, 2, 0, 0, 0, 0], outplay: [2, 0, 1, 2, 1, 1], outlast: [1, 1, 1, 1, 1, 0] },
    { name: "Carter Krull",              status: "eliminated", eliminatedEpisode: 10, outwit: [2, 2, 0, 0, 0, 2, 3, 2, 2], outplay: [0, 0, 1, 2, 1, 1, 0, 2, 0], outlast: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
    { name: "Cristian Chavez",           status: "eliminated", eliminatedEpisode: 11, outwit: [2, 0, 0, 2, 0, 2, 3, 2, 4, 0], outplay: [0, 2, 2, 0, 1, 0, 0, 0, 2, 0], outlast: [1, 1, 1, 1, 1, 1, 1, 1, 2, 0] },
    { name: "Danny \"Kilby\" Kilby",     status: "eliminated", eliminatedEpisode: 8, outwit: [0, 0, 0, 2, 0, 2, 0], outplay: [2, 0, 2, 0, 1, 1, 0], outlast: [1, 1, 1, 1, 1, 1, 0] },
    { name: "Devin Way",                 status: "active", eliminatedEpisode: null, outwit: [0, 2, 2, 0, 2, 2, 3, 2, 2, 0, 2, 3], outplay: [2, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1], outlast: [1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 3] },
    { name: "Eric Macksoud",             status: "active", eliminatedEpisode: null, outwit: [0, 0, 0, 2, 0, 0, 2, 2, 4, 2, 0, 2], outplay: [0, 2, 2, 0, 1, 1, 0, 1, 0, 0, 0, 2], outlast: [1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 3] },
    { name: "Jenna Doore",               status: "eliminated", eliminatedEpisode: 4, outwit: [0, 2, 0], outplay: [2, 0, 0], outlast: [1, 1, 0] },
    { name: "Kristin Flickinger",        status: "eliminated", eliminatedEpisode: 8, outwit: [2, 0, 0, 0, 0, 2, 0], outplay: [0, 2, 1, 2, 0, 0, 0], outlast: [1, 1, 1, 1, 1, 1, 0] },
    { name: "Lewis Kelly",               status: "eliminated", eliminatedEpisode: 9, outwit: [0, 2, 0, 0, 0, 2, 2, 0], outplay: [2, 0, 2, 0, 1, 1, 3, 1], outlast: [1, 1, 1, 1, 1, 1, 1, 0] },
    { name: "Linnea Capobianco",         status: "eliminated", eliminatedEpisode: 5, outwit: [2, 0, 0, 0], outplay: [0, 2, 2, 0], outlast: [1, 1, 1, 0] },
    { name: "Maggie Nestor",             status: "eliminated", eliminatedEpisode: 10, outwit: [0, 2, 0, 0, 0, 2, 2, 2, 0], outplay: [2, 0, 1, 2, 1, 1, 0, 0, 0], outlast: [1, 1, 1, 1, 1, 1, 1, 1, 0] },
    { name: "Mike Pinsky",               status: "eliminated", eliminatedEpisode: 13, outwit: [0, 2, 0, 0, 0, 2, 2, 2, 2, 2, 2, 0], outplay: [2, 0, 1, 2, 1, 3, 0, 1, 3, 0, 2, 0], outlast: [1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 0] },
    { name: "Ori Jean-Charles",          status: "eliminated", eliminatedEpisode: 6, outwit: [2, 0, 2, 2, 0], outplay: [0, 2, 0, 0, 0], outlast: [1, 1, 1, 1, 0] },
    { name: "Patt Cannaday",             status: "eliminated", eliminatedEpisode: 3, outwit: [0, 0], outplay: [2, 0], outlast: [1, 0] },
    { name: "Rob Antonson",              status: "eliminated", eliminatedEpisode: 3, outwit: [2, 0], outplay: [0, 0], outlast: [1, 0] },
    { name: "Sharonda Cox",              status: "active", eliminatedEpisode: null, outwit: [2, 0, 0, 2, 0, 2, 2, 2, 4, 2, 2, 7], outplay: [0, 2, 2, 0, 1, 0, 3, 0, 0, 3, 0, 6], outlast: [1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 5] },
  ],

  // Each pool player's 3 picks + their winner/tiebreaker pick.
  picks: [
    { player: "Jason Barrett",  outwit: "Kristin Flickinger",         outplay: "Ori Jean-Charles", outlast: "Mike Pinsky",               winner: "Kristin Flickinger" },
    { player: "Christa Barrett",outwit: "Mike Pinsky",                outplay: "Ori Jean-Charles", outlast: "Patt Cannaday",              winner: "Patt Cannaday" },
    { player: "Kendra Radtke",  outwit: "Danny \"Kilby\" Kilby",      outplay: "Ori Jean-Charles", outlast: "Sharonda Cox",               winner: "Ana Sani" },
    { player: "Adam Barrett",   outwit: "Kristin Flickinger",         outplay: "Rob Antonson",     outlast: "Danny \"Kilby\" Kilby",      winner: "Rob Antonson" },
    { player: "Pierre Wallin",  outwit: "Patt Cannaday",              outplay: "Ori Jean-Charles", outlast: "Jenna Doore",                winner: "Jenna Doore" },
    { player: "Karen",          outwit: "Angelica \"Jelly\" Loblack", outplay: "Danny \"Kilby\" Kilby", outlast: "Ori Jean-Charles",      winner: "Danny \"Kilby\" Kilby" },
    { player: "Jordyn Bucholtz",outwit: "An \"Thien An\" Nguyen",     outplay: "Patt Cannaday",    outlast: "Cristian Chavez",            winner: "Ana Sani" },
    { player: "Carlye Beyer",   outwit: "Angelica \"Jelly\" Loblack", outplay: "Ori Jean-Charles", outlast: "Mike Pinsky",                winner: "Mike Pinsky" },
    { player: "Kate",           outwit: "Lewis Kelly",                outplay: "Ori Jean-Charles", outlast: "Jenna Doore",                winner: "Jenna Doore" },
  ],
};
