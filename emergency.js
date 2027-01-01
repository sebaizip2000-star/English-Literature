// The emergency course: a short route through what comes up most and what most often loses marks in the examiner reports.
// Each stop: id (saved progress uses it, so keep it), name, why, need = what it relies on, lose = notes text,
// from = [topic id, [section ids]] to show from the full notes. Its quick check uses that topic's quiz questions on the same spec points.
const EMERGENCY=[
{id:'marks',name:'What each question marks',why:'Many good essays lose marks by answering a different kind of question.',
 need:`- *Of Mice and Men*: **events and context**. No language analysis.
- *An Inspector Calls*: **events and methods**. No context.
- *Macbeth*: **events, methods and context**.
- Poems: **language, form and structure**, and comparison for the anthology.`,
 lose:`- Historical facts in the anthology answer earn nothing.
- The full table is in the [Exam guide](#guide).`,
 from:[['mice-story',['world']]]},
{id:'mice-plot',name:'Of Mice and Men: the story',why:'It is worth 40 marks, and you have no book. Knowing the events is the quickest gain on either paper.',
 need:`- Six sections, four days, and it **ends where it began**.
- Know one event from **each** section.`,
 lose:`- Describing an event accurately counts as evidence, even without a quote.
- Use the novel and not a film.`,
 from:[['mice-story',['plot','places']]]},
{id:'mice-friends',name:'George and Lennie',why:'You can use their friendship in almost every question on this novel.',
 need:`- Most workers travelled **alone**. These two are different.
- “you got me to **look after you**” and “You **hadda**, George”.`,
 lose:`- Do not write that George is simply kind or simply cruel. Show **both**.`,
 from:[['mice-pair',['george','friends']]]},
{id:'mice-alone',name:'Crooks, Curley’s wife and loneliness',why:'Outsiders come up nearly every year, either as characters or as a theme.',
 need:`- “A guy **needs somebody**” and “I **get awful lonely**”.
- Section 4 has racism, loneliness, dreams and power all in one room.`,
 lose:`- Curley’s wife is a **victim and a bully**. Top answers say both.`,
 from:[['mice-lonely',['lonely']],['mice-power',['prejudice']]]},
{id:'mice-hope',name:'The dream',why:'Dreams, hope, the future and failure are all the same essay.',
 need:`- The farm means something different to **each** person.
- It is a small version of the **American Dream**.`,
 lose:`- Do not only say that it fails. Say what it **gives** them first.`,
 from:[['mice-dream',['dream','fails']]]},
{id:'aic-chain',name:'An Inspector Calls: the chain of events',why:'Each question expects you to use the whole play, including the ending.',
 need:`- Each person did one thing to Eva, and **together** they destroyed her.
- The telephone at the end makes them face it again.`,
 lose:`- Write about what the **audience** sees and hears, such as the lighting and the doorbell.`,
 from:[['ins-story',['plot','stage']]]},
{id:'aic-duty',name:'Responsibility',why:'It is the main message of the play, and it fits nearly any question.',
 need:`- The **Inspector** believes that we are all connected. **Mr Birling** believes in looking after yourself.
- **Sheila and Eric** change, and their parents do not.`,
 lose:`- Always say what **Priestley** wants, not only what the characters say.`,
 from:[['ins-duty',['duty']],['ins-sheila',['generations']]]},
{id:'aic-birlings',name:'Mr Birling and Sheila',why:'The best contrast in the play. One pair of characters gives you half of an essay.',
 need:`- He is **sure and wrong**. She is **unsure and learning**.`,
 lose:`- Dramatic irony is the method to name for Mr Birling: the audience knows that he is wrong.`,
 from:[['ins-birling',['arthur']],['ins-sheila',['sheila']]]},
{id:'mac-fall',name:'Macbeth: how he changes',why:'Almost every question on the play needs his journey from hero to tyrant.',
 need:`- Hero, murderer, tyrant, and finally an empty man.
- Use at least one moment from **Act 5**.`,
 lose:`- Do not retell. Say how each moment is **different** from the one before.`,
 from:[['mac-macbeth',['change','blame']]]},
{id:'mac-pair',name:'Lady Macbeth and guilt',why:'Her journey is the opposite of his, and showing this earns high marks.',
 need:`- He begins full of guilt and loses it. She begins without it and is **destroyed** by it.
- Blood and sleep are the two signs of guilt.`,
 lose:`- Join context to her: a Jacobean audience expected a wife to **obey**.`,
 from:[['mac-guilt',['cross','signs']]]},
{id:'mac-magic',name:'The Witches and ambition',why:'“Who is to blame?” is hidden inside many of the questions.',
 need:`- The Witches **suggest**. They never tell him to kill.
- Banquo hears the same words and chooses differently.`,
 lose:`- Context that works here: many people, including **King James**, believed in witches.`,
 from:[['mac-witches',['witches','fate']],['mac-ambition',['ambition']]]},
{id:'pairs',name:'Comparing two poems',why:'Writing about one poem only keeps you in Level 2.',
 need:`- Both poems in **every** paragraph.
- Learn the [**pairs**](#pairs), so that you do not have to choose in the exam.`,
 lose:`- Do not compare what a poem does **not** have.
- No facts about the poets’ lives.`,
 from:[['comparing',['how','choose']]]},
{id:'four-poems',name:'Four poems that go a long way',why:'War Photographer, Blessing, Piano and Poem at Thirty-Nine cover suffering, moments, memory and parents.',
 need:`- Learn these four first if you have very little time. Then add Sonnet 116 and Remember for love.
- For each one, know the **story**, three quotes and one point on **form**. They make two pages: [War Photographer and Blessing](#pair-war-blessing), and [Piano and Poem at Thirty-Nine](#pair-piano-nine).`,
 lose:`- The question may name a poem that you have not revised. Read through **all 16** at least once.`,
 from:[['war',['language']],['blessing',['language']],['piano',['form']]]},
{id:'new-poem',name:'The unseen poem',why:'It is the first thing on the paper, and it needs no learning, only a method.',
 need:`- Read twice, find the turn, and write four paragraphs.
- Thirty-five minutes, and no more.`,
 lose:`- Cover the **middle** and the end of the poem.
- Say something about **form or structure**.`,
 from:[['reading',['first','evidence']],['form',['structure']]]}
];
