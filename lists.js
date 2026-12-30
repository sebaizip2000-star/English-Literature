// Lists for the Quick learn pages: [id, name, why, lead, column heads, [[page title, rows, key], …]]. Keep ids and keys: saved progress uses them.
const rows=t=>t.trim().split('\n').map(l=>l.split('|').map(x=>x.trim()));
const LISTS=[
['context','Context in a sentence','Earns half the marks on Of Mice and Men, and a third on Macbeth','Each line is a fact, and then what it helps you to explain. An Inspector Calls and the poems have no context marks.',['Context','What it means','Use it for'],[
['Of Mice and Men',rows(`
The Great Depression | After the 1929 crash, about one worker in four had no job | Fear of being sacked, and rivalry between men
Migrant workers | Men who moved from ranch to ranch for work | Loneliness, and no home or savings
The American Dream | The belief that anyone can succeed by working hard | The farm, and Curley’s wife and Hollywood
Segregation | Black people were kept apart by law and by custom | Crooks’s room
Lynching | Murder by a mob, often after a false accusation | The threat to Crooks, and Curley’s hunt for Lennie
Women’s position | Few jobs, and dependence on a husband | Curley’s wife has no name and no way out
No state pension yet | Old workers could be left with nothing | Candy’s fear after his dog is shot
Disability | Little support, and people could be locked in institutions | Why George shoots Lennie
Soledad | A real town in California. The name means loneliness | Any essay on loneliness or setting`),'mice'],
['Macbeth',rows(`
King James I | He became king of England in 1603, soon before the play was written | Why killing a king is shown as terrible
Divine right | The belief that God chooses the king | Murdering Duncan is a sin as well as a crime
The Gunpowder Plot | An attempt to blow up the king in 1605 | Fear of traitors
Witchcraft | Many people believed in witches, and James wrote a book about them | The Witches would really frighten the audience
The Great Chain of Being | God put everything in order, with the king above his people | Storms and strange animals after the murder
Women’s position | Wives were expected to obey | Lady Macbeth would shock the audience
Banquo’s family | James was believed to be descended from Banquo | Why Banquo is shown as honest
Heaven and hell | Most people believed in both | Macbeth gives away his soul`),'macbeth']]],
['people','Who’s who','Know every character in one line','Cover the right-hand side and say what each character stands for.',['Character','Who they are','What they stand for'],[
['Of Mice and Men',rows(`
George | Small and quick. He looks after Lennie | Loyalty and responsibility
Lennie | Huge, gentle and disabled | Innocence, and the danger of strength
Candy | The old cleaner who has lost a hand | Fear of old age
Crooks | The Black stable worker | The damage that racism does
Curley’s wife | The only woman on the ranch | Loneliness and wasted dreams
Curley | The boss’s son, a former boxer | Power without respect
Slim | The skilled mule driver | Respect, fairness and kindness
Carlson | The worker who shoots the dog | A world without feeling
The boss | Owns the land and the jobs | Authority, and suspicion of friendship`),'mice'],
['An Inspector Calls',rows(`
Mr Birling | A rich factory owner | Selfish business
Mrs Birling | His wife, who leads a charity | Snobbery without pity
Sheila | Their daughter | The ability to change
Eric | Their son, who drinks too much | Guilt, and the hope of change
Gerald | Sheila’s fiancé, from a richer family | An upper class that does not learn
The Inspector | A mysterious police officer | Priestley’s conscience and message
Eva Smith | A working-class woman who has died | Every poor person who is ignored
Edna | The Birlings’ maid | The workers in the room whom nobody notices`),'inspector'],
['Macbeth',rows(`
Macbeth | A brave soldier who murders his king | Ambition that destroys
Lady Macbeth | His wife, who pushes him to act | Guilt that cannot be washed away
The Witches | Three women who tell the future | Temptation and evil
Banquo | Macbeth’s friend, who hears the prophecies too | The better choice
Duncan | The king of Scotland | Good but too trusting
Macduff | A noble whose family is murdered | Justice, and the courage to feel
Malcolm | Duncan’s son, the next king | Order restored
Fleance | Banquo’s son, who escapes | A future that Macbeth cannot control
Lady Macduff | Macduff’s wife | Innocent victims`),'macbeth']]],
['terms','Words for analysing','Name it, then explain what it does','A term earns marks only when you add its effect.',['Term','Meaning','Often suggests'],[
['Language',rows(`
Simile | A comparison with “like” or “as” | A quick, clear picture
Metaphor | Saying that one thing is another | A stronger link between two ideas
Personification | Giving human actions to a thing | A place or idea that seems alive
Alliteration | The same first sound repeated | Force, or gentleness, depending on the sound
Sibilance | Repeated s sounds | Whispering, sadness or menace
Onomatopoeia | A word that sounds like its meaning | The sound is really there
Oxymoron | Two opposite words together | Confusion or conflict
Imperative | A command | Power or desperation
Hyperbole | Exaggeration | Very strong feeling
Euphemism | A softer way of saying something unpleasant | Hiding or avoiding the truth
Symbol | An object that stands for an idea | A deeper meaning
Pathetic fallacy | Weather or nature that reflects feelings | The mood of a character or scene`),'language'],
['Form and structure',rows(`
Stanza | A group of lines in a poem | A step in the poem’s thinking
Enjambment | A sentence that runs over a line end | Speed, overflow or natural speech
Caesura | A strong pause inside a line | Hesitation or shock
Free verse | No regular rhyme or rhythm | Freedom, or natural speech
Couplet | Two rhyming lines together | A firm ending
Sonnet | Fourteen lines with a rhyme pattern | Love, or a serious argument
Volta | The turning point | A change of mind or mood
Ballad | A story in short, rhyming stanzas | A legend or a warning
Villanelle | Nineteen lines with two repeated lines | A thought that will not go away
Dramatic monologue | One character speaks to a silent listener | A speaker who gives himself away
Circular structure | The end returns to the start | Nothing has changed, or no escape
Foreshadowing | A hint of what will happen | A feeling that the ending cannot be avoided`),'form'],
['On stage',rows(`
Stage directions | Instructions for actors and lighting | What a character really feels
Dramatic irony | The audience knows more than a character | Tension, or a character who looks foolish
Soliloquy | A character speaks thoughts aloud, alone | Honest feelings
Aside | A comment that other characters do not hear | Secrets
Cliffhanger | An ending at a tense moment | The audience must wait
Climax | The point of greatest tension | A character’s fate is decided`),'stage']]],
['order','What happens when','Two or three events from each part will prove you know the whole text','Say the next event before you look.',['When','What happens','Why it matters'],[
['Of Mice and Men',rows(`
Section 1 | George and Lennie rest by the pool | Shows their friendship and their dream
Section 2 | They reach the ranch and meet Curley | Warnings of trouble
Section 3 | Candy’s dog is shot. Curley’s hand is crushed | The dream seems close, but violence is closer
Section 4 | The outsiders talk in Crooks’s room | Loneliness and prejudice
Section 5 | Lennie kills the puppy, then Curley’s wife | The dream ends
Section 6 | George shoots Lennie by the pool | An act of love, and a circle completed`),'mice'],
['An Inspector Calls',rows(`
Act 1, start | The family celebrates the engagement | They are proud and comfortable
Act 1 | Mr Birling sacked Eva | The first link in the chain
Act 1 | Sheila had her sacked from Milwards | Sheila is ashamed at once
Act 2 | Gerald kept Daisy Renton as his mistress | The engagement is broken
Act 2 | Mrs Birling refused to help her | She blames the father, who is her own son
Act 3 | Eric confesses about the baby and the stolen money | The family breaks apart
Act 3 | The Inspector’s last speech | Priestley’s message
Act 3, end | The telephone rings: a girl has died | They must face it all again`),'inspector'],
['Macbeth',rows(`
Act 1 | The Witches’ prophecies. Lady Macbeth’s plan | Ambition is woken
Act 2 | Duncan is murdered | Guilt begins immediately
Act 3 | Banquo is murdered. His ghost appears | Macbeth is now acting alone
Act 4 | New prophecies. Macduff’s family is killed | His worst crime, with no reason
Act 5 | Lady Macbeth sleepwalks and dies. Macbeth is killed | Guilt and justice`),'macbeth']]]
];
