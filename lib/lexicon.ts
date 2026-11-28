export const lexicon = {
  nav: ['today','history','heatmap','edging','streaks','porn diet','journal','tags','mood','gallery','links','wrapped','stats','settings'],
  came:'came', logOne:'log one', cameToThis:'came to this', loads:'loads', edgesHeld:'edges held', heldIt:'held it',
  cameOutcome:'came', howLong:'how long', howHard:'how hard', moodBefore:'mood before', moodAfter:'mood after',
  whatYouCameTo:'what you came to', site:'site', clip:'clip', clips:'clips', shot:'shot', shots:'shots', lastTime:'last time',
  beenFourDays:"it's been 4 days",
  home:"or4acle's log of coming. public because he likes being watched.",
  empty:{heatmap:'Nothing logged. Come once and it fills in.',gallery:'No clips yet. Import the ones you actually use.',links:'No links yet. Save what you came to.',streaks:'No streak running. Start one and try not to break it.',journal:'Nothing written. Write down the good ones.',history:'Nothing here yet.'},
  errors:{file:"Couldn't read the file. Check the format and try again.",storage:'Storage is 82% full. Delete some clips or switch to light mode.',snapshot:'Snapshot not written. Grant folder access again.',duplicate:'Duplicate. Already in the gallery.'},
  toasts:{logged:'Logged.',undone:'Undone.',tenDays:"10 days. Don't break it."}
} as const;
