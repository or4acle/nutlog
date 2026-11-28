export default function Page(){return <><h1>about</h1>{[
'This is my log. Sessions, edges, streaks, porn, tags, and clips of me coming.',
'I built it out of lust. I like knowing the numbers and I like that you can see them. The tags aren\'t curated. The counters don\'t flatter me.',
'Everything here is mine and everything here is public on purpose. Nothing is blurred.',
'The code is at the repo. It\'s a static site — no server, no account, no analytics. If you log something, it stays in your browser, not mine.',
"Updated when it's updated."
].map(x=><p key={x}>{x}</p>)}</>}
