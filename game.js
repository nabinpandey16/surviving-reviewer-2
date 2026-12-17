(() => {
  'use strict';

  const encounters = [
    {
      label: 'INCOMING COMMENT #01',
      title: '“Please provide additional validation.”',
      copy: 'The reviewer would like you to validate your model using a dataset that has never existed, a control group from the future, and perhaps a small moon.',
      choices: [
        { text: 'Build a beautiful validation figure with error bars large enough to hide a small country.', effects: { sanity: -5, coffee: 1, revision: 13, ego: 2, damage: 5, xp: 90, hit: 16 }, outcome: 'Figure generated. Reviewer now requests the raw data, the code, and a handwritten note from Newton.', log: '[INFO] Validation extended beyond the observable universe.' },
        { text: 'Explain, politely, that the moon is outside this study’s scope.', effects: { sanity: 3, revision: 8, ego: -5, damage: 2, xp: 65, hit: 9 }, outcome: 'Your restraint is statistically remarkable. The reviewer adds “perhaps in a future study.”', log: '[SUCCESS] Scope boundary defended with citations.' },
        { text: 'Stare at the comment until it becomes a methods section.', effects: { sanity: -11, coffee: 2, revision: 4, ego: 4, damage: 12, xp: 42, hit: 5 }, outcome: 'The comment remains a comment. You have, however, discovered a new kind of tired.', log: '[WARNING] Gaze-based methodology not peer reviewed.' }
      ]
    },
    {
      label: 'INCOMING COMMENT #02',
      title: 'Co-authors have left the group chat.',
      copy: 'You sent the reviewer comments 4.7 minutes ago. The messages were seen. All collaborators have entered a state of quantum superposition: online, yet unavailable.',
      choices: [
        { text: 'Send one calm follow-up email titled “Quick question about 36 revisions.”', effects: { sanity: -4, revision: 7, ego: -3, damage: 7, xp: 76, hit: 12 }, outcome: 'Auto-reply received: “Out of office until after the heat death of the universe.”', log: '[ERROR 404] Co-authors not found', achievement: 'quantum' },
        { text: 'Convert the multiplayer project into a heroic solo campaign.', effects: { sanity: -7, coffee: 1, revision: 15, ego: 9, damage: 9, xp: 112, hit: 18 }, outcome: 'You gain autonomy, ownership, and precisely zero help with Figure S12.', log: '[INFO] Multiplayer mode converted to single-player', achievement: 'quantum' },
        { text: 'Tag everyone in a shared document at 2:03 AM.', effects: { sanity: -9, coffee: 1, revision: 9, ego: 5, damage: 13, xp: 83, hit: 13 }, outcome: 'A typing bubble appears, vanishes, and is later cited as a supernatural event.', log: '[WARNING] @all notification caused a localized haunting.', achievement: 'quantum' }
      ]
    },
    {
      label: 'INCOMING COMMENT #03',
      title: '“I question the entire methodology.”',
      copy: 'Reviewer #2 has pressed the big red button labelled “what if everything is fundamentally wrong?” Somewhere, a statistics textbook begins to smoke.',
      choices: [
        { text: 'Write a 1,200-word rebuttal that begins “We thank the reviewer for this insightful concern.”', effects: { sanity: -8, revision: 14, ego: -4, damage: 10, xp: 125, hit: 21 }, outcome: 'You thank them with a level of sincerity previously reserved for tax forms.', log: '[SUCCESS] Gratitude deployed as a defensive mechanism.', achievement: 'thanks' },
        { text: 'Run three additional robustness checks and pray to the gods of p-values.', effects: { sanity: -6, coffee: 1, revision: 12, ego: 1, damage: 6, xp: 105, hit: 20 }, outcome: 'The results are robust. Your circadian rhythm is not.', log: '[INFO] Robustness checks found no remaining robustness.' },
        { text: 'Rename the method “novel” and add the word “framework” five times.', effects: { sanity: 1, revision: 5, ego: 12, damage: 4, xp: 48, hit: 7 }, outcome: 'The methodology is now 14% more confident and equally mysterious.', log: '[WARNING] Novelty inflation exceeds field average.' }
      ]
    },
    {
      label: 'INCOMING COMMENT #04',
      title: 'Python has chosen 2 AM for a personality crisis.',
      copy: 'The analysis worked yesterday. Tonight, a dependency from 2017 has developed opinions about your NumPy version.',
      choices: [
        { text: 'Read the traceback like it is an ancient prophecy.', effects: { sanity: -9, coffee: 2, revision: 8, ego: -2, damage: 11, xp: 96, hit: 12 }, outcome: 'Line 417 is offended. You are not allowed to know why.', log: '[ERROR] ModuleNotFoundError: motivation', achievement: 'caffeine' },
        { text: 'Pin every package version and perform a tiny ritual.', effects: { sanity: -3, coffee: 1, revision: 11, ego: 3, damage: 5, xp: 119, hit: 18 }, outcome: 'The code runs. You refuse to touch it ever again.', log: '[SUCCESS] Environment stabilized by forbidden knowledge.' },
        { text: 'Copy the error into a search engine and accept its first answer as fate.', effects: { sanity: -5, revision: 6, ego: -7, damage: 8, xp: 70, hit: 10 }, outcome: 'A 2013 forum post saved the manuscript. Its author has become a personal deity.', log: '[INFO] Stack Overflow cited as primary source.' }
      ]
    },
    {
      label: 'INCOMING COMMENT #05',
      title: 'Your laptop has crashed after six hours of analysis.',
      copy: 'The screen goes black. The fan makes one final sound, like a tiny jet engine learning grief. Your unsaved plots are now a theoretical construct.',
      choices: [
        { text: 'Reboot, recover the autosave, and pretend this built character.', effects: { sanity: -9, coffee: 1, revision: 9, ego: 5, damage: 10, xp: 108, hit: 14 }, outcome: 'Autosave has preserved 83% of the work and 0% of your faith.', log: '[SUCCESS] Autosave recovered results and several feelings.' },
        { text: 'Recreate the analysis from memory while whispering “version control” repeatedly.', effects: { sanity: -13, coffee: 2, revision: 7, ego: 9, damage: 17, xp: 126, hit: 16 }, outcome: 'It is not the same result, but it has excellent narrative tension.', log: '[WARNING] Reproducibility now depends on vibes.' },
        { text: 'Take a five-minute break that accidentally lasts 31 seconds.', effects: { sanity: 5, revision: 5, ego: -3, damage: 3, xp: 45, hit: 6 }, outcome: 'For one radiant minute, you remember there is weather outside.', log: '[INFO] Rest interval deemed ethically permissible.' }
      ]
    },
    {
      label: 'INCOMING COMMENT #06',
      title: 'Supervisor: “Just make a few minor changes.”',
      copy: 'The attached document contains 742 tracked changes, 91 comments, and a suggestion to “perhaps rethink the framing from first principles.”',
      choices: [
        { text: 'Reply “Absolutely!” with the courage of someone who has not opened the file.', effects: { sanity: -5, revision: 14, ego: -1, damage: 7, xp: 102, hit: 17 }, outcome: 'Your optimism is now being evaluated for tenure.', log: '[INFO] Minor changes expanded to include a new paper.' },
        { text: 'Sort comments by existential threat level and begin with the red ones.', effects: { sanity: -3, coffee: 1, revision: 15, ego: 5, damage: 4, xp: 120, hit: 19 }, outcome: 'You have made a plan. The plan has a plan. Both need coffee.', log: '[SUCCESS] Comment triage achieved a local optimum.' },
        { text: 'Ask whether “minor” is being used in the geological sense.', effects: { sanity: 3, revision: 6, ego: 12, damage: 2, xp: 62, hit: 8 }, outcome: 'Your supervisor sends a smiley face. This is not an answer.', log: '[WARNING] Semantic disagreement detected: minor ≠ minor.' }
      ]
    },
    {
      label: 'INCOMING COMMENT #07',
      title: '“Please add references, figures, and statistical tests.”',
      copy: 'Not one of each. The reviewer has asked for the complete academic starter pack, plus a regression model that can explain why this is happening to you.',
      choices: [
        { text: 'Add 37 references, 4 figures, and enough stars to decorate the sky.', effects: { sanity: -8, coffee: 1, revision: 16, ego: 2, damage: 12, xp: 135, hit: 23 }, outcome: 'Figure 6c now has its own supplementary figure and a tiny mortgage.', log: '[SUCCESS] Asterisks achieved statistical significance.' },
        { text: 'Perform the tests, then explain every assumption like it owes you money.', effects: { sanity: -6, coffee: 1, revision: 13, ego: -2, damage: 8, xp: 128, hit: 21 }, outcome: 'Your appendix has become a novel. Critics call it “methodologically defensible.”', log: '[INFO] Statistical power redirected from emotional resilience.', achievement: 'emotional' },
        { text: 'Draw a confidence interval around your last remaining hope.', effects: { sanity: -12, coffee: 2, revision: 7, ego: 8, damage: 16, xp: 88, hit: 10 }, outcome: 'The interval is wide. Very wide. Comfortingly honest.', log: '[WARNING] Hope does not meet normality assumptions.', achievement: 'emotional' }
      ]
    },
    {
      label: 'INCOMING COMMENT #08',
      title: 'Your files have evolved again.',
      copy: 'The manuscript is now named Final_FINAL_ActuallyFinal_v27.docx. Its younger sibling, v27_USE_THIS_ONE.docx, is somehow 4 minutes newer.',
      choices: [
        { text: 'Create a clean archive and invoke the sacred law of version control.', effects: { sanity: 3, revision: 9, ego: 6, damage: 1, xp: 109, hit: 14 }, outcome: 'Order has been restored. Temporarily. The folder is watching.', log: '[SUCCESS] Manuscript lineage reconstructed from archaeological fragments.' },
        { text: 'Open the folder labelled “reviewer3_feedback_DO_NOT_OPEN”.', effects: { sanity: -6, coffee: 1, revision: 11, ego: 4, damage: 8, xp: 150, hit: 18 }, outcome: 'A third reviewer badge flickers in the darkness. This was not in the decision letter.', log: '[WARNING] Hidden encounter queue discovered.', secret: true },
        { text: 'Keep every copy. Storage is cheap; certainty is not.', effects: { sanity: -4, revision: 7, ego: 2, damage: 6, xp: 76, hit: 10 }, outcome: 'Your desktop resembles the fossil record of a paper.', log: '[INFO] File system now contains 27 competing realities.' }
      ]
    },
    {
      label: 'INCOMING COMMENT #09',
      title: 'Co-authors detected after acceptance.',
      copy: 'The editor has written “we are pleased to accept.” Suddenly: notifications. Reactions. A co-author asks whether there is “anything small” they can do.',
      choices: [
        { text: 'Welcome them back with professional warmth and a carefully neutral emoji.', effects: { sanity: 8, revision: 9, ego: -5, damage: -3, xp: 87, hit: 12 }, outcome: 'Your maturity has been noticed by precisely no one, but you know.', log: '[SUCCESS] Co-authors detected after acceptance' },
        { text: 'Assign the DOI tweet, the final proof, and every future revision.', effects: { sanity: 5, revision: 10, ego: 11, damage: -1, xp: 96, hit: 15 }, outcome: 'Collaboration has returned, bearing snacks and administrative tasks.', log: '[INFO] Team state changed from Schrödinger to visible.' },
        { text: 'Ask where they were. Then delete the question and send “Great news!”', effects: { sanity: 2, revision: 7, ego: 4, damage: 0, xp: 72, hit: 9 }, outcome: 'The unsent message earns you an invisible medal in conflict avoidance.', log: '[SUCCESS] Draft reply responsibly not sent.' }
      ]
    }
  ];

  const secretBoss = {
    label: 'SECRET BOSS // UNEXPECTED',
    title: 'Reviewer #3 has entered the chat.',
    copy: 'You opened the forbidden folder. Reviewer #3 would like to “briefly raise one conceptual issue.” Their brief issue has 18 numbered sub-points.',
    choices: [
      { text: 'Deploy the complete rebuttal framework. Cite, clarify, survive.', effects: { sanity: -11, coffee: 2, revision: 14, ego: 3, damage: 12, xp: 180, hit: 30 }, outcome: 'Reviewer #3 retreats into the peer-review mist, leaving only a comma splice.', log: '[SUCCESS] Secret boss response submitted under extreme conditions.' },
      { text: 'Respond with one sentence: “This is an interesting perspective.”', effects: { sanity: 2, revision: 6, ego: 16, damage: 4, xp: 98, hit: 12 }, outcome: 'The perspective becomes a full special issue. You did this.', log: '[WARNING] Ambiguity crit. Chance critically ambiguous.' },
      { text: 'Offer Reviewer #3 a co-author slot on your next paper.', effects: { sanity: -5, coffee: 1, revision: 8, ego: 9, damage: 7, xp: 111, hit: 17 }, outcome: 'The reviewer declines, but suggests 12 additional experiments.', log: '[ERROR] Negotiation produced additional reviewer comments.' }
    ]
  };

  const achievements = {
    survivor: { icon: '✦', name: 'Reviewer #2 Survivor', detail: 'Reached the editorial event horizon.' },
    quantum: { icon: '◌', name: 'Quantum Co-author Disappearance', detail: 'Observed availability at exactly 0%.' },
    phd: { icon: '☄', name: 'PhD-Level Suffering Without a PhD', detail: 'Overqualified in emotional damage.' },
    caffeine: { icon: '☕', name: 'Caffeine-Powered Researcher', detail: 'Converted coffee into peer review.' },
    emotional: { icon: '≈', name: 'Statistical Significance, Emotional Insignificance', detail: 'p < 0.05, feelings > 0.95.' },
    thanks: { icon: '♥', name: 'We Sincerely Thank the Reviewer', detail: 'Weaponized gratitude in a rebuttal.' },
    published: { icon: '★', name: 'Published at What Cost?', detail: 'Accepted, revised, emotionally cited.' }
  };

  const disasters = [
    { text: '[RANDOM EVENT] A collaborator responds “looks good!” to a 96-page draft.', effects: { sanity: -3, damage: 4, xp: 15 } },
    { text: '[RANDOM EVENT] Zotero has duplicated every citation and none of your will to live.', effects: { sanity: -4, damage: 5, revision: -2, xp: 12 } },
    { text: '[RANDOM EVENT] The journal portal logs you out at 99% upload.', effects: { sanity: -5, damage: 6, coffee: 1, xp: 19 } },
    { text: '[RANDOM EVENT] Someone says “Have you tried a mixed-effects model?”', effects: { sanity: -3, damage: 4, revision: 2, xp: 20 } },
    { text: '[RANDOM EVENT] You find an old plot. It is beautiful, undocumented, and impossible to recreate.', effects: { sanity: -4, damage: 3, ego: 2, xp: 18 } }
  ];

  const $ = (selector) => document.querySelector(selector);
  const refs = {
    intro: $('#intro-screen'), game: $('#game-screen'), ending: $('#ending-screen'), modal: $('#card-modal'),
    name: $('#player-name'), start: $('#start-game'), muteIntro: $('#mute-intro'), muteGame: $('#mute-game'),
    round: $('#round-label'), sanityValue: $('#sanity-value'), sanityBar: $('#sanity-bar'), coffeeValue: $('#coffee-value'), coffeePips: $('#coffee-pips'),
    revisionValue: $('#revision-value'), revisionBar: $('#revision-bar'), egoValue: $('#ego-value'), egoBar: $('#ego-bar'),
    damage: $('#damage-value'), xp: $('#xp-value'), bossHPBar: $('#boss-hp-bar'), bossHPValue: $('#boss-hp-value'),
    encounterLabel: $('#encounter-label'), encounterTitle: $('#encounter-title'), encounterCopy: $('#encounter-copy'), choiceList: $('#choice-list'), consequence: $('#consequence'),
    consequenceTitle: $('#consequence-title'), consequenceCopy: $('#consequence-copy'), gameTerminal: $('#game-terminal'), achievementToast: $('#achievement-toast'), achievementToastName: $('#achievement-toast-name'),
    endingKicker: $('#ending-kicker'), endingTitle: $('#ending-title'), endingSummary: $('#ending-summary'), finalStats: $('#final-stats'), achievementList: $('#achievement-list'),
    viewCard: $('#view-card'), again: $('#play-again'), closeCard: $('#close-card'), closeArea: $('#modal-close-area'), download: $('#download-card'), share: $('#share-card'), shareStatus: $('#share-status'), canvas: $('#achievement-canvas')
  };

  let state;
  let audioContext;
  let muted = false;
  let toastTimer;

  function freshState() {
    return { name: 'Nabin Pandey', index: 0, sanity: 100, coffee: 2, revision: 0, ego: 50, damage: 0, xp: 0, reviewer: 100, unlocked: new Set(), secret: false, ended: false };
  }

  function clamp(value, min = 0, max = 100) { return Math.max(min, Math.min(max, value)); }
  function sanitizeName(value) { return (value || '').trim().replace(/[<>]/g, '').slice(0, 22) || 'Nabin Pandey'; }

  function log(text, type = '') {
    const line = document.createElement('div');
    line.className = `log-${type || 'info'}`;
    line.textContent = `> ${text}`;
    refs.gameTerminal.prepend(line);
    while (refs.gameTerminal.children.length > 7) refs.gameTerminal.lastElementChild.remove();
  }

  function playTone(type = 'click') {
    if (muted) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioContext.createOscillator(); const gain = audioContext.createGain();
      const modes = { click: [440, .04, 'square'], hit: [130, .11, 'sawtooth'], win: [740, .16, 'square'], bad: [170, .12, 'triangle'], unlock: [620, .25, 'sine'] };
      const [freq, duration, wave] = modes[type] || modes.click;
      osc.type = wave; osc.frequency.setValueAtTime(freq, audioContext.currentTime); osc.frequency.exponentialRampToValueAtTime(Math.max(60, freq * 1.45), audioContext.currentTime + duration);
      gain.gain.setValueAtTime(.055, audioContext.currentTime); gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + duration);
      osc.connect(gain).connect(audioContext.destination); osc.start(); osc.stop(audioContext.currentTime + duration);
    } catch (_) { /* Audio is decorative; the dissertation continues without it. */ }
  }

  function setMute() {
    muted = !muted;
    const label = muted ? '♩' : '♫'; refs.muteIntro.textContent = label; refs.muteGame.textContent = label;
    localStorage.setItem('reviewer2-muted', muted ? '1' : '0');
  }

  function renderHUD() {
    refs.sanityValue.textContent = `${Math.round(state.sanity)}%`; refs.sanityBar.style.width = `${state.sanity}%`;
    refs.coffeeValue.textContent = `${String(Math.round(state.coffee)).padStart(2, '0')} cups`;
    refs.coffeePips.innerHTML = Array.from({ length: 8 }, (_, i) => `<i class="${i < state.coffee ? 'filled' : ''}"></i>`).join('');
    refs.revisionValue.textContent = `${Math.round(state.revision)}%`; refs.revisionBar.style.width = `${state.revision}%`;
    refs.egoValue.textContent = `${Math.round(state.ego)}%`; refs.egoBar.style.width = `${state.ego}%`;
    refs.damage.textContent = String(Math.round(state.damage)).padStart(3, '0'); refs.xp.textContent = String(Math.round(state.xp)).padStart(3, '0');
    refs.bossHPBar.style.width = `${state.reviewer}%`; refs.bossHPValue.textContent = `${Math.round(state.reviewer)} / 100`;
  }

  function renderEncounter() {
    const encounter = state.secret && state.index === encounters.length ? secretBoss : encounters[state.index];
    if (!encounter) return finishGame();
    const total = encounters.length + (state.secret ? 1 : 0);
    refs.round.textContent = `ROUND ${String(state.index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    refs.encounterLabel.textContent = encounter.label; refs.encounterTitle.textContent = encounter.title; refs.encounterCopy.textContent = encounter.copy;
    refs.consequence.classList.add('hidden');
    refs.choiceList.innerHTML = '';
    encounter.choices.forEach((choice, index) => {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'choice'; button.dataset.key = String.fromCharCode(65 + index); button.textContent = choice.text;
      button.addEventListener('click', () => choose(choice)); refs.choiceList.append(button);
    });
    renderHUD();
  }

  function applyEffects(effects) {
    ['sanity', 'revision', 'ego', 'damage', 'xp'].forEach((key) => {
      if (effects[key] === undefined) return;
      state[key] = key === 'xp' ? Math.max(0, Math.min(999, state[key] + effects[key])) : clamp(state[key] + effects[key]);
    });
    if (effects.coffee !== undefined) state.coffee = clamp(state.coffee + effects.coffee, 0, 8);
    if (effects.hit !== undefined) state.reviewer = clamp(state.reviewer - effects.hit);
  }

  function unlock(key) {
    if (state.unlocked.has(key)) return;
    state.unlocked.add(key); const achievement = achievements[key];
    refs.achievementToastName.textContent = achievement.name; refs.achievementToast.classList.remove('hidden'); playTone('unlock');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => refs.achievementToast.classList.add('hidden'), 3200);
  }

  function choose(choice) {
    refs.choiceList.querySelectorAll('button').forEach((button) => { button.disabled = true; });
    applyEffects(choice.effects); if (choice.secret) state.secret = true; if (choice.achievement) unlock(choice.achievement);
    if (state.coffee >= 6) unlock('caffeine'); if (state.damage >= 42 || state.sanity <= 48) unlock('phd'); if (state.damage >= 35 && state.index >= 6) unlock('emotional');
    refs.consequenceTitle.textContent = choice.outcome; refs.consequenceCopy.textContent = state.sanity < 14 ? 'Your sanity meter emits a soft, unpublishable noise.' : 'Revision protocol updated. Emotional citations pending.'; refs.consequence.classList.remove('hidden');
    log(choice.log, choice.log.includes('[SUCCESS]') ? 'success' : choice.log.includes('[ERROR]') ? 'error' : choice.log.includes('[WARNING]') ? 'warning' : 'info');
    playTone(choice.effects.hit >= 17 ? 'hit' : 'click'); renderHUD();
    if (Math.random() < .37 && state.index < encounters.length) {
      const disaster = disasters[Math.floor(Math.random() * disasters.length)];
      setTimeout(() => { applyEffects(disaster.effects); log(disaster.text, 'warning'); renderHUD(); playTone('bad'); }, 540);
    }
    const wasSecretBoss = state.secret && state.index === encounters.length;
    setTimeout(() => {
      state.index += 1;
      if (wasSecretBoss) finishGame();
      else if (state.index >= encounters.length && state.secret) renderEncounter();
      else if (state.index >= encounters.length) finishGame();
      else renderEncounter();
    }, 2100);
  }

  function finishGame() {
    state.ended = true; unlock('survivor');
    if (state.revision >= 80) unlock('published');
    refs.game.classList.add('hidden'); refs.ending.classList.remove('hidden');
    let kicker = 'EDITORIAL DECISION RECEIVED', title = 'Accepted.<br><em>Minor changes*</em>', summary = `Against improbable odds, ${state.name} submitted the revision, thanked every reviewer, and learned that “minor” is a genre of speculative fiction.`;
    if (state.sanity <= 18 || state.damage >= 78) { kicker = 'POST-ACCEPTANCE DEBRIEF'; title = 'Published.<br><em>At what cost?</em>'; summary = `The paper made it through. ${state.name}'s sleep schedule did not. Please observe a respectful silence for the original analysis notebook.`; }
    else if (state.revision < 70) { kicker = 'DECISION: REJECT & RESUBMIT'; title = 'Rejected.<br><em>With enthusiasm.</em>'; summary = `The editor encourages ${state.name} to address “a few remaining concerns,” a phrase currently estimated at 89 pages.`; }
    else if (state.ego >= 76) { kicker = 'UNEXPECTED CAREER EVENT'; title = 'Accepted.<br><em>Now review this?</em>'; summary = `The paper is accepted. ${state.name}'s academic ego has become powerful enough to receive an invitation to review 47 minutes later.`; }
    refs.endingKicker.textContent = kicker; refs.endingTitle.innerHTML = title; refs.endingSummary.textContent = summary;
    refs.finalStats.innerHTML = [
      ['RESEARCH XP', String(Math.round(state.xp)).padStart(3, '0')], ['COFFEE CONSUMED', `${Math.round(state.coffee)} cups`], ['EMOTIONAL DAMAGE', String(Math.round(state.damage)).padStart(3, '0')], ['REVIEWER HP', `${Math.round(state.reviewer)} / 100`]
    ].map(([label, value]) => `<div class="final-stat"><span>${label}</span><b>${value}</b></div>`).join('');
    refs.achievementList.innerHTML = Object.entries(achievements).map(([key, a]) => `<article class="achievement ${state.unlocked.has(key) ? 'unlocked' : ''}"><span class="achievement-icon">${a.icon}</span><div><h3>${a.name}</h3><p>${state.unlocked.has(key) ? a.detail : 'Classified until your next revision.'}</p></div></article>`).join('');
    playTone('win'); window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startGame() {
    state = freshState(); state.name = sanitizeName(refs.name.value); refs.name.value = state.name;
    refs.intro.classList.add('hidden'); refs.ending.classList.add('hidden'); refs.game.classList.remove('hidden'); refs.gameTerminal.innerHTML = '';
    log('[ERROR 404] Co-authors not found', 'error'); log('[WARNING] Coffee levels critically low', 'warning'); log('[INFO] Multiplayer mode converted to single-player', 'info'); log('Connection established: Nabin Pandey vs. Reviewer #2.', 'success');
    renderEncounter(); playTone('win'); window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function drawCard() {
    const canvas = refs.canvas, ctx = canvas.getContext('2d'); const w = canvas.width, h = canvas.height;
    const gradient = ctx.createLinearGradient(0, 0, w, h); gradient.addColorStop(0, '#0a0a1d'); gradient.addColorStop(.56, '#161034'); gradient.addColorStop(1, '#071c2b'); ctx.fillStyle = gradient; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 110; i++) { const x = (i * 113) % w; const y = (i * 191) % h; ctx.fillStyle = i % 4 ? 'rgba(105,239,255,.20)' : 'rgba(249,223,121,.32)'; ctx.fillRect(x, y, 4, 4); }
    ctx.strokeStyle = 'rgba(105,239,255,.55)'; ctx.lineWidth = 4; ctx.strokeRect(38, 38, w - 76, h - 76); ctx.strokeStyle = 'rgba(167,125,255,.38)'; ctx.strokeRect(57, 57, w - 114, h - 114);
    ctx.fillStyle = '#69efff'; ctx.font = '28px "Press Start 2P", monospace'; ctx.fillText('R2//404', 85, 123);
    ctx.fillStyle = '#f9df79'; ctx.font = '18px "DM Mono", monospace'; ctx.fillText('CERTIFIED REVIEWER SURVIVOR', 86, 165);
    ctx.fillStyle = '#f3f4ff'; ctx.font = '46px "Space Grotesk", sans-serif'; ctx.fillText('Surviving Reviewer #2', 86, 249);
    ctx.fillStyle = '#a77dff'; ctx.font = '32px "Space Grotesk", sans-serif'; ctx.fillText('Co-authors Not Found: Error 404', 86, 294);
    ctx.fillStyle = '#151530'; ctx.fillRect(85, 352, 910, 323); ctx.strokeStyle = '#ff6e7d'; ctx.lineWidth = 3; ctx.strokeRect(85, 352, 910, 323);
    ctx.fillStyle = '#ff6e7d'; ctx.font = '18px "Press Start 2P", monospace'; ctx.fillText('OPERATIVE', 125, 414); ctx.fillStyle = '#f3f4ff'; ctx.font = '55px "Space Grotesk", sans-serif'; ctx.fillText(state.name, 125, 482);
    ctx.fillStyle = '#9a9bbd'; ctx.font = '22px "DM Mono", monospace'; ctx.fillText('CO-AUTHOR AVAILABILITY: 0%', 125, 540); ctx.fillText('SLEEP: STATISTICALLY INSIGNIFICANT', 125, 581); ctx.fillText('REVIEWER SATISFACTION: FAILED TO CONVERGE', 125, 622);
    const stats = [['RESEARCH XP', String(Math.round(state.xp)).padStart(3, '0')], ['COFFEE', `${Math.round(state.coffee)} CUPS`], ['DAMAGE', String(Math.round(state.damage)).padStart(3, '0')]];
    stats.forEach((stat, i) => { const x = 86 + i * 305; ctx.fillStyle = '#222147'; ctx.fillRect(x, 741, 280, 152); ctx.strokeStyle = i === 0 ? '#69efff' : i === 1 ? '#f9df79' : '#ff6e7d'; ctx.strokeRect(x, 741, 280, 152); ctx.fillStyle = '#aaaac7'; ctx.font = '15px "Press Start 2P", monospace'; ctx.fillText(stat[0], x + 20, 786); ctx.fillStyle = '#f3f4ff'; ctx.font = '34px "Space Grotesk", sans-serif'; ctx.fillText(stat[1], x + 20, 849); });
    ctx.fillStyle = '#70f8b0'; ctx.font = '21px "DM Mono", monospace'; ctx.fillText('[SUCCESS] Emotional damage peer-reviewed', 86, 1011);
    ctx.fillStyle = '#f3f4ff'; ctx.font = '36px "Space Grotesk", sans-serif'; ctx.fillText(state.unlocked.has('published') ? 'PUBLISHED AT WHAT COST?' : 'REVISION SURVIVOR', 86, 1087);
    ctx.fillStyle = '#8f90af'; ctx.font = '16px "DM Mono", monospace'; ctx.fillText('ACADEMIC SATIRE • CREATED BY NABIN PANDEY', 86, 1220); ctx.fillText('because peer review wasn\'t painful enough.', 86, 1254);
  }

  function openCard() { drawCard(); refs.modal.classList.remove('hidden'); playTone('unlock'); }
  function closeCard() { refs.modal.classList.add('hidden'); }
  function downloadCard() { drawCard(); const link = document.createElement('a'); link.download = `reviewer-2-survivor-${state.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'card'}.png`; link.href = refs.canvas.toDataURL('image/png'); link.click(); refs.shareStatus.textContent = 'PNG downloaded. This belongs in the lab group chat.'; playTone('win'); }
  async function shareCard() {
    const text = `${state.name} survived Reviewer #2 with ${state.xp} Research XP and ${state.damage} emotional damage. Co-authors: 0% available. #Reviewer2 #AcademicSatire`;
    try { if (navigator.share) { await navigator.share({ title: 'Surviving Reviewer #2', text, url: location.href }); refs.shareStatus.textContent = 'Score deployed into the social graph.'; } else { await navigator.clipboard.writeText(`${text} ${location.href}`); refs.shareStatus.textContent = 'Share caption copied. Add it to your Story.'; } playTone('win'); } catch (_) { refs.shareStatus.textContent = 'Share cancelled. The achievement remains extremely real.'; }
  }

  function initCanvas() {
    const canvas = $('#fx-canvas'); const ctx = canvas.getContext('2d'); const points = Array.from({ length: 75 }, () => ({ x: Math.random(), y: Math.random(), s: Math.random() * 1.8 + .35, a: Math.random() * .65 + .15, d: Math.random() * .0004 + .00008 }));
    let frame = 0;
    function draw() { const w = canvas.width = window.innerWidth * devicePixelRatio, h = canvas.height = window.innerHeight * devicePixelRatio; ctx.clearRect(0, 0, w, h); points.forEach((p, index) => { p.y -= p.d; if (p.y < 0) p.y = 1; ctx.fillStyle = index % 6 ? `rgba(105,239,255,${p.a})` : `rgba(167,125,255,${p.a})`; ctx.fillRect(p.x * w, p.y * h, p.s * devicePixelRatio, p.s * devicePixelRatio); }); frame = requestAnimationFrame(draw); }
    draw(); window.addEventListener('beforeunload', () => cancelAnimationFrame(frame));
  }

  refs.start.addEventListener('click', startGame); refs.name.addEventListener('keydown', (event) => { if (event.key === 'Enter') startGame(); }); refs.muteIntro.addEventListener('click', setMute); refs.muteGame.addEventListener('click', setMute);
  refs.again.addEventListener('click', () => { refs.ending.classList.add('hidden'); refs.intro.classList.remove('hidden'); refs.name.focus(); window.scrollTo({ top: 0, behavior: 'smooth' }); }); refs.viewCard.addEventListener('click', openCard); refs.closeCard.addEventListener('click', closeCard); refs.closeArea.addEventListener('click', closeCard); refs.download.addEventListener('click', downloadCard); refs.share.addEventListener('click', shareCard);
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeCard(); });
  muted = localStorage.getItem('reviewer2-muted') === '1'; if (muted) { refs.muteIntro.textContent = '♩'; refs.muteGame.textContent = '♩'; }
  initCanvas();
})();
