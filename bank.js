// The quote bank: everything in the pop-up window, the quote cards in the notes, Quick learn and the quote gym.
// "= id | poem or text | where | themes", then "t the exact words" (bold = the part to remember; " / " = a line break),
// "p the point it proves", "m method: effect" (for Of Mice and Men, m is the context, because that is what earns the marks), "z word: why it is worth zooming in on" (optional).
// Of Mice and Men quotes also have "l link: how it connects to the rest of the novel".
// Books and plays also have "s who says it: the moment" and "c the characters it is about". A * after the id marks the core set, which is learnt first.
// Every quote must be found word for word in the text by eng-tools/verify.js. Keep them short. Keep ids: saved stars and gym progress use them.
const THEMES={love:'Love',loss:'Loss and memory',death:'Death',child:'Childhood',family:'Parents and children',power:'Power and control',suffer:'Suffering',self:'Identity and language',faith:'Faith and wonder',nature:'Nature',time:'Time',grit:'Strength and courage',ambition:'Ambition',guilt:'Guilt and conscience',magic:'Witches and fate',king:'Kings and order',men:'Men and women',looks:'Appearance and reality',violence:'Violence',dream:'Dreams and the future',lonely:'Loneliness',friend:'Friendship',prej:'Prejudice',animal:'Animals',duty:'Responsibility',klass:'Class and money',young:'Young and old',repute:'Secrets and reputation',blame:'Blame and regret'};
const BANKTEXT=`
= if-head | if | stanza 1 | grit,power
t **keep your head** when all about you / Are losing theirs
p Real strength is staying calm when other people panic.
m Contrast: one steady person against a crowd that has lost control.
z keep: a short, firm verb. Calm is something you hold on to.
= if-dream | if | stanza 2 | grit,self
t **not make dreams your master**
p Ambition is good, but it must not control you.
m Personification: a dream could become a slave driver, so even good things need limits.
z master: a word about power. You should be in charge.
= if-impostors | if | stanza 2 | grit,power
t treat those **two impostors** just the same
p Success and failure are both temporary, so do not trust either.
m Personification: Triumph and Disaster become tricksters who only pretend to matter.
z impostors: something false, which makes winning sound as empty as losing.
= if-tools | if | stanza 2 | grit
t build ’em up with **worn-out tools**
p A strong person starts again, even with nothing left.
m Metaphor: the tools stand for your own tired body and spirit.
z worn-out: admits how hard it is, so the advice feels honest.
= if-hold | if | stanza 3 | grit
t the **Will** which says to them: **‘Hold on!’**
p Willpower keeps you going after your body gives up.
m Direct speech and an exclamation mark: the Will shouts like a commander.
= if-minute | if | stanza 4 | time,grit
t the **unforgiving minute**
p Time does not wait, so use every second.
m Personification: time is a harsh judge that gives no second chances.
z unforgiving: suggests that wasted time cannot be won back.
= if-son | if | last line | family,grit
t you’ll be **a Man, my son!**
p The poem is a father’s lesson, given with love.
m The delayed ending: 31 lines of “if” lead to this one reward.
z my son: turns general advice into something private and warm.

= prayer-born | prayer | start of most stanzas | child,suffer
t I am **not yet born**
p The speaker is completely innocent and cannot protect itself.
m Repetition like a prayer: each stanza starts again with the same helpless fact.
z yet: birth is coming whether the child wants it or not.
= prayer-lies | prayer | stanza 2 | power,suffer
t with **wise lies** lure me
p Powerful people trick others by sounding clever.
m Oxymoron and internal rhyme: the soft sound is as tempting as the lie.
z lure: a word for trapping animals.
= prayer-light | prayer | stanza 3 | faith,nature
t a **white light**
p The child hopes for goodness to guide it.
m Symbolism: white suggests purity, against the “black racks” before it.
= prayer-robot | prayer | stanza 7 | power,suffer
t a **lethal automaton**
p War turns people into killing machines.
m Metaphor: a soldier becomes a robot that obeys without thinking.
z automaton: no feelings, no choice and no blame.
= prayer-cog | prayer | stanza 7 | power,self
t a **cog in a machine**
p Society can take away what makes a person unique.
m Metaphor: a cog is tiny, replaceable and like all the others.
= prayer-kill | prayer | last line | death,suffer
t **Otherwise kill me.**
p Death would be better than a life without humanity.
m A blunt three-word sentence: after long, tumbling stanzas, it stops us dead.
z kill: a shocking request from an unborn child.

= blessing-pod | blessing | line 1 | suffer,nature
t The **skin cracks** like a pod
p Drought hurts both the land and the people.
m Simile: dry skin splits like a seed case. It could be the earth’s skin or a person’s.
z cracks: a hard, sharp sound for a painful image.
= blessing-god | blessing | stanza 2 | faith
t the voice of a **kindly god**
p Water is so precious that it feels holy.
m Metaphor: one drip sounds like a god speaking.
z kindly: the people depend on mercy, not on rights.
= blessing-silver | blessing | stanza 3 | faith,suffer
t **silver crashes** to the ground
p To poor people, water is worth more than money.
m Metaphor of precious metal: the burst pipe is like treasure falling from the sky.
z crashes: loud and sudden after the quiet “drip”.
= blessing-crowd | blessing | stanza 3 | faith
t a **congregation**
p The crowd gathers like people at worship.
m Religious imagery: water brings everyone together as a church does.
= blessing-hands | blessing | stanza 3 | suffer
t **frantic hands**
p People are desperate, because the water may stop at any moment.
m Short line and adjective: panic hides under the joy.
z frantic: this is about survival, not fun.
= blessing-sun | blessing | stanza 4 | child,nature
t the **liquid sun**
p For the children, the water is pure joy.
m Metaphor: light and water become one golden thing. The sun that dried the land now shines in the water.
= blessing-bones | blessing | last line | child,suffer
t their **small bones**
p The joy will not last, because the children are still hungry and weak.
m Ending on a fragile image: we are left with their bodies, not the water.
z small: gentle and worrying at the same time.

= tongue-lost | tongue | line 2 | self,loss
t I have **lost my tongue**
p The speaker fears losing her first language.
m Play on an idiom: we say it of someone shy, but here it means losing part of yourself.
= tongue-rot | tongue | lines 10 to 14 | self,loss
t **rot and die** in your mouth
p A language that is not used decays.
m Extended metaphor: the language is a living thing that can die inside you.
z rot: disgusting on purpose. The loss is physical.
= tongue-stump | tongue | last section | self,nature
t a **stump of a shoot**
p Her language survives, even after being cut down.
m Plant metaphor: a stump looks dead, but a shoot is new life.
z shoot: small, but growing.
= tongue-knots | tongue | last section | self,power
t it **ties the other tongue in knots**
p Her mother tongue is stronger than English.
m Personification: the two languages fight, and Gujarati wins.
= tongue-bud | tongue | last section | self,nature
t the **bud opens**
p Her identity comes back to life.
m Repetition: she says it twice, as if watching a flower open in slow motion.
= tongue-blossoms | tongue | last line | self,nature
t it **blossoms** out of my mouth
p Her first language is beautiful, and it is not lost.
m The metaphor finishes in full flower, replacing the rotting image from the first part.

= past-wrong | half-past | stanza 1 | child,power
t **Something Very Wrong**
p A child sees adult rules as huge and frightening.
m Capital letters: they copy how important the teacher makes it sound.
= past-forget | half-past | stanza 1 | child,time
t **(I forget what it was)**
p The crime did not matter, but the fear did.
m Brackets, like an aside from the adult he became: they gently mock the teacher.
= past-click | half-past | stanza 6 | child,time,self
t he couldn’t **click its language**
p Time is like a foreign language to the boy.
m Metaphor and onomatopoeia: “click” is the sound of a clock and of understanding.
= past-nail | half-past | stanza 8 | child,time
t the **silent noise** his hangnail made
p Without clock time, he notices tiny things.
m Oxymoron: the quiet is so deep that even silence has a sound.
= past-clockless | half-past | stanza 11 | child,time
t the **clockless land**
p Not knowing the time set him free.
m Metaphor: timelessness is a place, like a country in a fairy tale.
= past-scuttle | half-past | stanza 9 | power,child
t **scuttling** in
p The powerful teacher suddenly looks small.
m Animal verb: she moves like a beetle or a crab, so we stop fearing her.

= piano-dusk | piano | line 1 | loss,time
t **Softly, in the dusk**
p Memory arrives gently, between day and night.
m Soft s sounds: they are hushed, like the start of a dream.
z dusk: a time of fading, like the past.
= piano-vista | piano | stanza 1 | time,loss
t down the **vista of years**
p The past feels far off but clear.
m Metaphor: his life is a long view that he can look along.
= piano-boom | piano | stanza 1 | child
t the **boom** of the **tingling** strings
p The child’s world was full of sound.
m Onomatopoeia: we hear the piano from underneath, as he did.
= piano-feet | piano | stanza 1 | family,child
t the **small, poised feet** of a mother
p He remembers his mother with tenderness.
m Precise detail from a child’s height: he can only see her feet.
z poised: elegant and calm.
= piano-insidious | piano | stanza 2 | power,loss
t the **insidious mastery** of song
p Music makes him remember against his will.
m Language of attack: “insidious” means doing harm slowly and secretly.
z mastery: the song is in charge, not him.
= piano-manhood | piano | stanza 3 | loss,self
t my **manhood is cast** / Down
p The memory breaks his adult self-control.
m Enjambment: the line drops just as he does.
= piano-flood | piano | stanza 3 | loss
t the **flood of remembrance**
p He cannot stop the past from overwhelming him.
m Metaphor: memory is like water, too strong to hold back. It also hints at tears.
= piano-weep | piano | last line | loss,child
t I **weep like a child** for the past
p He grieves for a childhood that he can never have back.
m Simile: the grown man becomes the child he remembers.

= hide-loud | hide | line 1 | child
t **Call loud**
p At first the child is confident and excited.
m Imperative and short sentences: they sound breathless, like a game.
= hide-salty | hide | line 3 | child,nature
t this **salty dark**
p The child enjoys the hiding place, but it is already a little strange.
m Sensory language that mixes taste and sight: the dark feels thick.
= hide-dumb | hide | line 11 | child
t **Stay dumb.**
p The child wants to win so much that he makes himself silent.
m Very short imperatives: they sound like a heartbeat, or held breath.
= hide-bites | hide | near the end | suffer,child
t the **cold bites**
p The game has turned painful.
m Personification: the cold attacks him like an animal.
= hide-garden | hide | near the end | nature,suffer
t The **darkening garden watches**
p The world now seems to be against him.
m Personification: the friendly garden has become a silent, creepy witness.
z darkening: the light goes, and so does his innocence.
= hide-where | hide | last line | child,loss
t **where are they** who sought you?
p He has been abandoned, and he finally knows it.
m A question with no answer: the poem stops before anyone comforts him.

= son-minds | sonnet | line 1 | love
t the **marriage of true minds**
p Real love joins people’s minds, not only their bodies.
m Metaphor: marriage makes love sound sacred and permanent.
z true: honest and faithful, as well as real.
= son-alters | sonnet | lines 2 to 3 | love,time
t **love is not love** / Which **alters**
p Love that changes was never real love.
m Paradox: he defines love by saying what it is not.
= son-mark | sonnet | line 5 | love,grit
t an **ever-fixèd mark**
p Love is a guide that never moves.
m Metaphor: like a sea mark or lighthouse, it keeps people safe.
z ever: leaves no room for doubt.
= son-tempests | sonnet | line 6 | love,grit,nature
t looks on **tempests** and is **never shaken**
p Love survives any trouble.
m Metaphor of storms: hard times are violent but they pass.
= son-fool | sonnet | line 9 | love,time
t Love’s **not Time’s fool**
p Time can take beauty, but not love.
m Personification: Time is a cruel king and love refuses to be his jester.
= son-doom | sonnet | line 12 | love,death
t the **edge of doom**
p Love lasts until the end of the world.
m Hyperbole: “doom” means Judgement Day, so love outlasts everything.
= son-writ | sonnet | line 14 | love
t I **never writ**, nor no man **ever loved**
p He is completely sure that he is right.
m The final couplet is a bold challenge: to prove him wrong, you would have to say that this poem does not exist.

= belle-loiter | belle | stanza 1 | love,suffer
t **Alone and palely loitering**
p Love has left the knight weak and lost.
m Long l sounds: the line drags, as he does.
z loitering: hanging about with no purpose, which is wrong for a knight.
= belle-birds | belle | stanza 1 and last line | nature,death
t **no birds sing**
p The world has died around him.
m Pathetic fallacy: three heavy beats end the stanza early, like silence falling.
= belle-lily | belle | stanza 3 | death,nature
t I see a **lily** on thy brow
p He looks close to death.
m Symbolism: lilies are white and linked with funerals.
= belle-wild | belle | stanza 4 | love,power
t her **eyes were wild**
p The lady is beautiful, but there are warning signs.
m Ambiguity: “wild” could mean free, magical or dangerous.
= belle-strange | belle | stanza 7 | love,power
t in **language strange**
p He hears “I love thee true” because he wants to.
m Inverted word order: it sounds foreign, so we doubt his version.
= belle-pale | belle | stanza 10 | power,death
t **pale kings** and princes too
p She has destroyed even powerful men.
m Repetition of “pale”: the knight is only the latest victim.
= belle-thrall | belle | stanza 10 | power,love
t Thee hath **in thrall**
p Love can be a kind of slavery.
m Archaic word for slavery: the victims’ warning comes too late.
= belle-hill | belle | stanza 11 | loss,nature
t the **cold hill’s side**
p He wakes from the dream to loneliness.
m Contrast with the warm, sweet dream: the love was never real, or it is over.

= nine-miss | thirty-nine | lines 1 and 27 | loss,family
t **How I miss** my father
p Her grief is still fresh.
m Repeated later with an exclamation mark: the feeling grows as she remembers.
= nine-tired | thirty-nine | opening | family,suffer
t **so tired**
p Hard work took her father’s energy, and some of her time with him.
m Very short line: it sounds worn out itself.
= nine-escape | thirty-nine | first half | family,self
t a way / to **escape**
p He taught her about money so that her life could be freer than his.
m Short, broken lines: they are like the “bits of paper” she is describing.
= nine-beating | thirty-nine | first half | family,suffer
t did not **always** mean / a **beating**
p Their relationship was loving but not perfect.
m Line break: “a beating” lands alone, which makes it a shock.
z always: a quiet admission that it sometimes did.
= nine-dancing | thirty-nine | second half | family,love
t like a person / **dancing**
p She remembers him full of joy and grace.
m Simile: cooking becomes an art and he is free at last.
= nine-sharing | thirty-nine | second half | family,love
t the **voluptuous** / sharing
p He loved generously, through food.
m Rich adjective: a long, luxurious word after so many plain ones.
= nine-woman | thirty-nine | last lines | self,family
t the **woman I’ve become**
p She is proud of herself, and sure that he would be too.
m Move from past to present: his lessons live on in her.

= war-alone | war | line 1 | suffer
t he is **finally alone**
p The photographer needs peace after what he has seen.
m “Finally” suggests relief, but “alone” suggests that no one can share it.
= war-spools | war | stanza 1 | suffer
t **spools of suffering**
p Real people’s pain has been reduced to rolls of film.
m Sibilance and metaphor: the soft, hissing sounds feel sad and secret.
= war-rows | war | stanza 1 | suffer,death
t **ordered rows**
p He tries to control the chaos.
m Double meaning: the rows of film also look like war graves.
= war-grass | war | stanza 1 | death,faith
t **All flesh is grass**
p Human life is fragile, and it is cut down easily.
m Biblical quotation in a short sentence: he sounds like the priest he is compared with.
= war-ghost | war | stanza 3 | death,suffer
t a **half-formed ghost**
p The dead come back to haunt him.
m Metaphor: a photo slowly developing looks like a dying man returning.
= war-agonies | war | stanza 4 | suffer
t A **hundred agonies**
p There is far more suffering than we ever see.
m Metaphor: each photo is called an agony. The editor will use only a handful.
= war-care | war | last line | suffer,power
t they **do not care**
p The public feels sorry for a moment, then forgets.
m Blunt, simple ending: the photographer’s bitterness is final.

= tyger-bright | tyger | line 1 | nature,power
t **burning bright**
p The tiger is beautiful and dangerous.
m Metaphor with alliteration: it glows like fire, and the beat is strong.
= tyger-symmetry | tyger | stanza 1 | nature,faith
t thy **fearful symmetry**
p Its perfection is what makes it frightening.
m Oxymoron: “symmetry” is beautiful and “fearful” is terrible, and they belong together.
= tyger-skies | tyger | stanza 2 | faith
t **distant deeps or skies**
p The tiger’s maker is beyond our understanding.
m Alliteration and contrast: did it come from hell or from heaven?
= tyger-hammer | tyger | stanza 4 | power
t **What the hammer?** what the chain
p Creating the tiger took violent strength.
m Extended metaphor of a blacksmith: short questions beat like hammer blows.
= tyger-grasp | tyger | stanza 4 | power,faith
t Dare its **deadly terrors** clasp
p Whoever made it must be even more powerful than the tiger.
m Alliteration of hard d sounds: it sounds threatening.
= tyger-lamb | tyger | stanza 5 | faith,nature
t he who made **the Lamb**
p How can one God make both gentle and terrible things?
m Symbolism: the Lamb stands for innocence and for Jesus.
= tyger-dare | tyger | last line | power,faith
t **Dare frame** thy fearful symmetry
p By the end, the question is who would be brave enough.
m One changed word: “Could” in stanza 1 becomes “Dare”.

= duke-last | duchess | line 1 | power,love
t **my last Duchess**
p The Duke sees his wife as a possession.
m Possessive pronoun: “my” matters more to him than her name, which he never says.
z last: sounds as if there will be more.
= duke-alive | duchess | line 2 | death,power
t Looking **as if she were alive**
p He is strangely calm about her death.
m Dramatic irony: we begin to suspect him before he explains.
= duke-curtain | duchess | lines 9 to 10 | power
t none puts by / The **curtain** I have drawn for you, **but I**
p He finally controls who sees her.
m Symbolism: the curtain gives him the power that he lacked when she lived.
= duke-glad | duchess | line 22 | love,power
t **too soon made glad**
p Her only crime was being happy.
m Dramatic monologue: he means to criticise her, but he condemns himself.
= duke-name | duchess | line 33 | power,self
t a **nine-hundred-years-old name**
p He values his family status above love.
m Hyphenated phrase: it is long and proud, like his family history.
= duke-stoop | duchess | lines 42 to 43 | power
t I choose / **Never to stoop**
p He was too proud to tell her what was wrong.
m Enjambment and a firm verb: talking to his wife would be beneath him.
= duke-commands | duchess | lines 45 to 46 | power,death
t I **gave commands**; / Then **all smiles stopped** together
p He almost certainly had her killed.
m Euphemism and short clauses: he speaks of murder as if it were tidy business.
= duke-neptune | duchess | lines 54 to 55 | power,nature
t **Taming** a sea-horse
p He enjoys images of power over weaker things.
m Symbolism: the statue mirrors how he treated his wife, and warns the next one.

= caste-leg | half-caste | opening | self
t **standing on one leg**
p The speaker mocks the idea of being half a person.
m Humour and a visual joke: he acts out the insult to show how silly it is.
= caste-explain | half-caste | repeated | self,power
t **Explain yuself**
p He makes the person who insults him do the explaining.
m Imperative in dialect: he takes charge, in his own voice.
= caste-weather | half-caste | first half | self,nature
t **half-caste weather**
p If mixing were bad, English weather would be too.
m Satire: he uses the insult on something ordinary, and it becomes nonsense.
= caste-shadow | half-caste | near the end | self,suffer
t cast **half-a-shadow**
p The insult treats him as if he were not fully human.
m Absurd image and pun on “caste”: it is funny, then sad.
= caste-mind | half-caste | near the end | self,power
t de **whole of yu mind**
p The problem is the listener’s narrow thinking.
m Reversal: it is the other person who has been using only half.
= caste-story | half-caste | last lines | self
t de **other half** / of my story
p There is much more to him than a label.
m Open ending: he will finish only when he is listened to properly.

= gentle-burn | gentle | stanza 1 | grit,death
t Old age should **burn and rave**
p Old people should fight death with passion.
m Metaphor of fire: it goes against the idea that old age is quiet.
= gentle-rage | gentle | refrain | grit,death
t **Rage, rage**
p He begs his father to fight.
m Repeated imperative with two strong beats: it is an order that sounds like a cry.
= gentle-light | gentle | refrain | death,time
t the **dying of the light**
p Death is like the end of a day.
m Metaphor: light is life. The refrain keeps returning, like a fear he cannot shake off.
= gentle-lightning | gentle | stanza 2 | grit,nature
t **forked no lightning**
p Wise men fight because their words did not change the world.
m Metaphor: lightning is a sudden, brilliant effect.
= gentle-blinding | gentle | stanza 5 | death,grit
t **blinding sight**
p Dying men suddenly see clearly.
m Paradox and a pun on “grave”: seeing best at the moment of going blind.
= gentle-curse | gentle | last stanza | family,love
t **Curse, bless**, me now
p He wants any strong feeling, as long as his father is alive to give it.
m Opposites side by side: anger and love have become the same thing.
= gentle-father | gentle | last stanza | family,death
t **my father**
p The general advice was always for one man.
m Delayed revelation: it arrives only in the last stanza, so the poem suddenly becomes personal.

= rem-silent | remember | line 2 | death
t the **silent land**
p Death is a far-off place with no voices.
m Euphemism: she avoids the word “death”, to be gentle with the person she loves.
= rem-hand | remember | line 3 | love,loss
t hold me **by the hand**
p What they will lose is simple closeness.
m Small, physical detail: it makes the loss feel real.
= rem-turn | remember | line 4 | love,loss
t half **turn to go** yet **turning stay**
p She does not want to leave.
m Balanced phrase: the line hesitates, as she does.
= rem-day | remember | line 5 | time,love
t **day by day**
p She misses ordinary life together most.
m Repetition: it has the rhythm of a shared routine that will stop.
= rem-yet | remember | line 9 | loss,love
t **Yet** if you should forget me
p She changes her mind and sets the other person free.
m Volta: the word “Yet” turns the poem from a request to permission.
= rem-smile | remember | line 13 | love,loss
t **Better by far** you should **forget and smile**
p True love puts the other person’s happiness first.
m Contrast: “forget” wins over the word “remember” that filled the first part.
= mac-fair* | macbeth | Act 1 Scene 1 | looks,magic
t **Fair is foul**, and foul is fair
s The Witches: the first scene of the play
c The Witches
p Nothing in this play can be trusted.
m Paradox and alliteration: opposites swap places, so good and evil are confused from the start.
z foul: disgusting as well as evil. Macbeth’s first line in the play echoes these words.

= mac-stars* | macbeth | Act 1 Scene 4 | ambition,guilt,looks
t **Stars, hide** your fires
s Macbeth, aside: Duncan has just named Malcolm as his heir
c Macbeth
p Macbeth already knows that his ambition is wrong.
m Imperative and light imagery: he orders the sky to go dark so that nobody, even God, can see his thoughts.
z hide: you only hide what you are ashamed of.

= mac-unsex* | macbeth | Act 1 Scene 5 | men,magic,ambition,power
t **unsex me** here
s Lady Macbeth: calling on evil spirits after reading Macbeth’s letter
c Lady Macbeth
p Lady Macbeth thinks she must give up being a woman to be cruel.
m Imperative to spirits: she sounds like a witch, which would have horrified a Jacobean audience.
z unsex: women were expected to be gentle, so she wants that part removed.

= mac-serpent* | macbeth | Act 1 Scene 5 | looks,men,ambition
t look like the **innocent flower**, / But be the **serpent** under’t
s Lady Macbeth to Macbeth: planning how to welcome Duncan
c Lady Macbeth,Macbeth
p Lady Macbeth teaches Macbeth to hide evil behind a kind face.
m Simile, metaphor and contrast: he must look like a harmless flower and be a deadly snake.
z serpent: the snake that tempted Eve, so she is tempting Macbeth in the same way.

= mac-vaulting* | macbeth | Act 1 Scene 7 | ambition,guilt
t **Vaulting ambition**
s Macbeth, alone: listing the reasons not to kill Duncan
c Macbeth
p Ambition is his only reason for murder, and he knows it may destroy him.
m Metaphor of a rider who leaps too far and falls: he predicts his own downfall.
z vaulting: jumping over what should stop you, such as loyalty and God’s law.

= mac-neptune* | macbeth | Act 2 Scene 2 | guilt,violence,faith
t Will all great **Neptune’s ocean** wash this blood
s Macbeth: straight after killing Duncan
c Macbeth
p Macbeth’s guilt is so great that nothing can remove it.
m Hyperbole and a rhetorical question: a whole ocean is not enough for one man’s hands.
z blood: it becomes the play’s symbol of guilt.

= mac-water* | macbeth | Act 2 Scene 2 | guilt,looks
t A **little water** clears us of this deed
s Lady Macbeth: moments after Macbeth’s line about the ocean
c Lady Macbeth,Macbeth
p Lady Macbeth thinks that guilt is easy to wash away, and she is wrong.
m Contrast and dramatic irony: his “ocean” against her “little water”. Later she cannot get clean.
z little: she treats murder like a small mess.

= mac-scorpions* | macbeth | Act 3 Scene 2 | guilt,suffer,looks
t **full of scorpions** is my mind
s Macbeth to his wife: afraid of Banquo, and now king
c Macbeth
p Being king brings Macbeth fear, not happiness.
m Metaphor: his thoughts sting and poison him from the inside.
z full: there is no room left for peace.

= mac-stepped* | macbeth | Act 3 Scene 4 | violence,guilt
t I am **in blood**
s Macbeth: after Banquo’s ghost ruins the banquet
c Macbeth
p Macbeth decides that it is easier to go on killing than to stop.
m Metaphor: he is wading across a river of blood, already half way.
z in: he is inside it now, not just stained by it. He says that he has gone too far to turn back.

= mac-spot* | macbeth | Act 5 Scene 1 | guilt,suffer,men
t **Out, damned spot!**
s Lady Macbeth: sleepwalking, trying to wash her hands
c Lady Macbeth
p Guilt has destroyed the woman who once seemed fearless.
m Imperative and broken prose: she used to command spirits, and now she cannot command a stain.
z damned: she fears that she is going to hell.

= mac-shadow* | macbeth | Act 5 Scene 5 | death,time,ambition
t Life’s but a **walking shadow**
s Macbeth: he has just heard that his wife is dead
c Macbeth
p Macbeth gave up everything for power, and now nothing has any meaning.
m Metaphor: life is dark, empty and without substance, like an actor who is soon forgotten.
z shadow: something with no light in it.

= mac-butcher* | macbeth | Act 5 Scene 8 | violence,king,power
t this **dead butcher** and his **fiend-like queen**
s Malcolm: the last speech, as the new king
c Macbeth,Lady Macbeth,Malcolm
p By the end, the great hero is remembered only as a killer.
m Metaphor and contrast: “butcher” replaces the “brave Macbeth” of Act 1.
z butcher: someone who kills without feeling. But is that fair to the man who could not sleep?

= mac-brave | macbeth | Act 1 Scene 2 | grit,violence,king
t **brave Macbeth**
s The Captain: reporting on the battle
c Macbeth
p Macbeth begins as a loyal hero.
m Epithet, which is a describing word attached to a name: we hear his good reputation before we meet him, so his fall is greater.
z brave: he is praised for killing here, when he does it for his king.

= mac-darkness | macbeth | Act 1 Scene 3 | magic,looks
t The **instruments of darkness**
s Banquo to Macbeth: warning him about the Witches
c Banquo,The Witches
p Banquo sees that the Witches may be setting a trap.
m Metaphor: they are tools of the devil who tell small truths to do great harm.
z darkness: linked with evil all through the play.

= mac-milk | macbeth | Act 1 Scene 5 | men,ambition
t too full o’ the **milk of human kindness**
s Lady Macbeth: thinking about her husband’s weakness
c Macbeth,Lady Macbeth
p Macbeth is not naturally cruel, and she thinks that is a fault.
m Metaphor of mother’s milk: she makes kindness sound weak and female.
z kindness: also means what is natural to humans.

= mac-durst | macbeth | Act 1 Scene 7 | men,power,violence
t When you **durst do it**, then you were a **man**
s Lady Macbeth: persuading Macbeth to go ahead
c Lady Macbeth,Macbeth
p She controls Macbeth by attacking his manhood.
m Monosyllables: every word is short and blunt, and she links being a man with being willing to kill.
z durst: dared. She makes murder sound like courage.

= mac-dagger | macbeth | Act 2 Scene 1 | guilt,magic,looks
t A **dagger of the mind**
s Macbeth, alone: on his way to kill Duncan
c Macbeth
p His own mind is starting to turn against him.
m Metaphor in a soliloquy: we share his confusion about what is real.
z mind: suggests guilt before the crime has even happened.

= mac-sleep | macbeth | Act 2 Scene 2 | guilt,suffer
t **Macbeth does murder sleep**
s Macbeth: repeating a voice that he thinks he heard
c Macbeth
p By killing a sleeping king, he has killed his own peace.
m Personification, and he uses his own name: he already feels like a stranger to himself.
z sleep: a symbol of innocence. Later his wife cannot rest either.

= mac-golden | macbeth | Act 2 Scene 3 | king,looks,violence
t his **golden blood**
s Macbeth: describing Duncan’s body to the others
c Duncan,Macbeth
p Duncan was a precious and holy king, so killing him was a crime against God.
m Metaphor and colour imagery: gold suggests royalty and great worth.
z golden: Macbeth says it to hide his guilt, but it is also true.

= mac-foully | macbeth | Act 3 Scene 1 | looks,king,magic
t Thou play’dst most **foully** for’t
s Banquo, alone: he suspects how Macbeth became king
c Banquo,Macbeth
p Banquo guesses the truth but says nothing, so he is not perfect.
m Metaphor of a dirty game: “foully” echoes the Witches’ “foul”.
z foully: means both wickedly and by cheating.

= mac-bleed | macbeth | Act 4 Scene 3 | king,violence,suffer
t **Bleed, bleed**, poor country!
s Macduff to Malcolm: in England
c Macduff
p A bad king makes the whole country suffer.
m Personification and repetition: Scotland is a wounded body.
z poor: Macduff grieves for Scotland as he would for a person.

= mac-feel | macbeth | Act 4 Scene 3 | men,suffer,family
t I must also **feel it as a man**
s Macduff: told to fight his grief after his family’s murder
c Macduff
p Being a man means feeling things, not only fighting.
m Structural contrast with Lady Macbeth’s idea of a man in Act 1: Macduff gives the play a better one.
z feel: the thing that Macbeth has stopped doing.
= ins-hive* | inspector | Act One | duty,klass
t like **bees in a hive**
s Mr Birling: laughing at the idea of community, just before the Inspector arrives
c Mr Birling
p Birling thinks that caring for everyone is ridiculous.
m Simile and timing: he is still giving this speech when the doorbell rings, as if the Inspector has come to answer him.
z hive: bees survive by working together, so his insult is really a good argument.

= ins-unsinkable* | inspector | Act One | klass,looks,power
t **absolutely unsinkable**
s Mr Birling: showing off about the Titanic at dinner
c Mr Birling
p Birling sounds certain and is completely wrong.
m Dramatic irony: the audience knows that the ship sank, so we stop trusting everything else he says.
z absolutely: too much confidence. Pride comes before a fall.

= ins-people* | inspector | Act One | klass,young,duty
t aren’t **cheap labour**, they’re **people**
s Sheila to her father: she has just heard why Eva was sacked
c Sheila,Eva Smith
p Sheila sees workers as human beings, and her father sees them as a cost.
m Antithesis: “labour” is set against “people”, so Priestley’s whole message fits into one line.
z people: a plain word that her father has forgotten.

= ins-wall* | inspector | Act Two | klass,blame,young
t a kind of **wall**
s Sheila: warning her mother not to pretend that she is different from Eva
c Sheila,Mrs Birling
p The rich try to separate themselves from people like Eva.
m Metaphor: class is a barrier that people build themselves, so it can be knocked down.
z wall: it protects the family from the truth, but not for long.

= ins-sort* | inspector | Act Two | klass,power,men
t a girl of **that sort**
s Mrs Birling: refusing to believe that Eva turned down stolen money
c Mrs Birling,Eva Smith
p Mrs Birling judges people by their class, not by what they do.
m Irony: she looks down on Eva, who has better morals than the woman judging her.
z sort: Eva is a type, not a person with a name.

= ins-killed* | inspector | Act Three | blame,family,duty
t you **killed her**
s Eric to his mother: he has found out that she turned Eva away
c Eric,Mrs Birling
p Mrs Birling’s cruelty has destroyed her own grandchild.
m Emotive verb in a short declarative sentence: the shy son finally says what nobody else will.
z killed: he does not soften it, unlike the rest of his family.

= ins-body* | inspector | Act Three | duty
t **members of one body**
s The Inspector: his last speech before he leaves
c The Inspector
p Everyone in society is connected.
m Metaphor: if one part of a body is hurt, all of it suffers.
z one: the opposite of Birling’s belief that each man is on his own.

= ins-fire* | inspector | Act Three | duty,time,violence
t **fire and blood** and anguish
s The Inspector: warning of what comes if people do not learn
c The Inspector
p A selfish society will end in disaster.
m List of three and religious imagery: it sounds like a sermon about hell. An audience in 1945 would think of two world wars.
z anguish: deep mental pain, not only injury.

= ins-shy* | inspector | Act One, stage directions | young,looks
t **half shy**, half assertive
s Priestley: the first description of Eric
c Eric
p Eric is not at ease in his own home.
m Stage direction and repetition: “half” comes twice, because he is caught between boy and man, and he is hiding something.
z half: nothing about him is complete yet, so he can still change.

= ins-superior* | inspector | Act One, stage directions | klass,power,men
t her husband’s **social superior**
s Priestley: the first description of Mrs Birling
c Mrs Birling,Mr Birling
p Class matters even inside the Birlings’ marriage.
m Stage direction: she is defined by rank before she says a word.
z superior: she looks down on people all through the play.

= ins-ring* | inspector | end of Act Three | blame,love,looks
t **Everything’s all right** now
s Gerald to Sheila: offering the engagement ring again
c Gerald,Sheila
p Gerald has learnt nothing. He only wanted to avoid trouble.
m Dramatic irony: moments later the telephone rings, and nothing is all right.
z now: for him the problem has gone, because there may be no scandal.

= ins-millions* | inspector | Act Three | klass,duty
t millions of **Eva Smiths**
s The Inspector: his last speech
c The Inspector,Eva Smith
p Eva stands for every poor worker.
m Symbolism: Eva is a symbol of every poor worker, so one girl’s story becomes a whole country’s.
z Smiths: a very common surname, also the word for ordinary workers.

= ins-light | inspector | opening stage directions | looks
t **pink and intimate**
s Priestley: how the stage is lit before the Inspector comes in
c The Inspector
p The family see themselves through rose-tinted glasses.
m Lighting as a symbol: it changes to something brighter and harder when the Inspector arrives.
z pink: soft and flattering, so it hides the truth.

= ins-scandal | inspector | Act Three | repute,klass
t a **public scandal**
s Mr Birling: more worried by the newspapers than by Eva’s death
c Mr Birling
p Birling cares about his reputation, not about the girl.
m Irony: a girl has died, and what frightens him is the newspapers. His priorities are upside down.
z public: what matters is who finds out.

= ins-himself | inspector | Act One | duty,klass
t look after **himself** and his own
s Mr Birling: giving advice to Eric and Gerald
c Mr Birling
p Birling believes in every man for himself.
m Confident statement that the whole play goes on to prove wrong.
z own: he includes his family, and then fails to look after them too.

= ins-chain | inspector | Act One | blame,duty
t a **chain of events**
s The Inspector: explaining why he must question all of them
c The Inspector
p Small acts by different people can join up to destroy someone.
m Metaphor and structure: each act adds another link, and the play takes the links one at a time.
z chain: suggests being trapped as well as being joined.

= ins-sport | inspector | Act Three | klass,men,young
t a **good sport**
s Eric: describing Eva
c Eric,Eva Smith
p Even Eric used Eva without really seeing her as a person.
m Colloquial language: the light tone of the slang clashes with how badly he treated her.
z sport: something you do for fun.
= mice-loneliest* | mice | Section 1 | lonely,friend
t the **loneliest guys** in the world
s George to Lennie: by the pool, on the first evening
c George
p Ranch workers have no home, no family and nobody who cares about them.
l George says it just before he adds that he and Lennie are different.
m Migrant workers moved from job to job in the Depression, so friendships rarely lasted.
z loneliest: George says it to show Lennie that they are different, because they have each other.

= mice-fatta* | mice | Sections 1 and 3 | dream,friend
t live off the **fatta the lan’**
s Lennie: joining in with the story of their farm
c Lennie,George
p The dream is about freedom, safety and never being hungry.
l The same words come back in Section 6, just before Lennie is shot.
m This is their version of the American Dream: own your land and answer to nobody.
z fatta: food matters to people who often go without.

= mice-lookafter* | mice | Section 1 | friend,duty
t you got me to **look after you**
s Lennie to George: he knows this part of the story by heart
c Lennie,George
p Their friendship protects them both from loneliness.
l George keeps the promise until the last page, when looking after him means killing him.
m Most men travelled alone, so other characters find the pair strange or suspicious.
z after: caring for someone is rare in this world.

= mice-paws* | mice | Section 1 | animal
t the way a **bear** drags his **paws**
s Steinbeck: the first description of Lennie walking
c Lennie
p Lennie is strong but does not understand his own strength.
l He is compared with a bear, a horse, a dog and a bull before the novel ends.
m There was no help for people with learning disabilities. He is safe only while George is there.
z paws: he is compared with animals from the start, which hints at how he will die.

= mice-can* | mice | Section 3 | prej,lonely,blame
t I ought to of **shot that dog** myself
s Candy to George: after Carlson has killed his old dog
c Candy
p Candy feels that he let his only friend down.
l George remembers this. In the end he shoots Lennie himself.
m Old and disabled workers had no pension. He fears that he will be got rid of in the same way.
z myself: George remembers this. In the end he does not leave Lennie to strangers.

= mice-somebody* | mice | Section 4 | lonely,prej
t A guy **needs somebody**
s Crooks to Lennie: alone together in the harness room
c Crooks
p Everybody needs company, however proud they seem.
l Curley’s wife says almost the same thing in the barn a day later.
m Segregation kept Crooks out of the bunkhouse because he was Black.
z needs: not wants. Loneliness makes people ill.

= mice-heaven* | mice | Section 4 | dream
t Nobody never **gets to heaven**
s Crooks to Lennie: he does not believe in the farm
c Crooks
p Crooks has seen too many dreams fail.
l He is right. The farm is lost in the very next section.
m Few poor workers ever saved enough to buy land, so the American Dream was mostly out of reach.
z heaven: owning land seems as far away as the next life.

= mice-lonelywife* | mice | Section 5 | lonely,men
t I **get awful lonely**
s Curley’s wife to Lennie: in the barn, shortly before she dies
c Curley’s wife
p She looks for company, not for trouble.
l It is almost what Crooks says: “A guy needs somebody”.
m Women depended on their husbands, and she is the only woman on the ranch.
z awful: she cannot hide it any longer. “Lonely” is the word that the men use too. She is more like them than they think.

= mice-somethin* | mice | Section 5 | dream,men
t I coulda made **somethin’ of myself**
s Curley’s wife to Lennie: telling him about her chance to be in films
c Curley’s wife
p She had a dream too, and she feels that her life has been wasted.
l George and Lennie’s dream is still ahead of them. Hers is already over, and both end that afternoon.
m Hollywood offered an escape, but most young women had few choices except marriage.
z coulda: it is already in the past.

= mice-prince* | mice | Section 2 | power,friend
t the **prince of the ranch**
s Steinbeck: Slim comes into the bunkhouse
c Slim
p Slim is wise, fair and respected by everyone.
l Curley is the boss’s son, but nobody would ever call him a prince.
m He is skilled, so his job is safe. This was unusual when so many people were out of work.
z prince: he is born to lead. The boss owns the ranch, but Slim rules it.

= mice-scared* | mice | Section 2 | lonely,friend
t **scared** of each other
s Slim to George: wondering why men do not travel together
c Slim,George
p Fear and mistrust keep people alone.
l George and Lennie are the exception, which is why everyone is curious about them.
m When there were too few jobs, every other worker was a rival.
z scared: these are tough men, so the word is a surprise.

= mice-hadda* | mice | Section 6, the last page | duty,friend,death
t You **hadda**, George
s Slim to George: after George has shot Lennie
c Slim,George
p George’s choice was cruel and kind at the same time.
l He is the only person who understands. Carlson has no idea what is wrong.
m Lennie would have faced a lynch mob, or been locked up. There was no fair trial or care waiting for him.
z hadda: Slim says that there was no choice, but George still has to live with it.

= mice-terrier | mice | Section 3 | violence,animal
t like a **terrier**
s Steinbeck: Curley stepping up to Lennie to start the fight
c Curley
p Curley is small, aggressive and always looking for trouble.
l Lennie is compared with a bear. We can guess who would win.
m The boss’s son can hit workers without losing his place, and they would lose theirs.
z terrier: a little dog that picks fights to look big.

= mice-aloof | mice | Section 4 | prej,lonely
t a **proud, aloof** man
s Steinbeck: describing Crooks
c Crooks
p Crooks keeps his distance to protect himself.
l He soon lets Lennie in, so the pride is hiding loneliness.
m He lives with racism every day, so he tries to keep people out before they can hurt him.
z proud: he owns books, including a law book. He knows his rights, but he cannot use them.

= mice-tree | mice | Section 4 | prej,power,violence
t **strung up** on a tree
s Curley’s wife to Crooks: threatening him
c Curley’s wife,Crooks
p Even a powerless white woman has power over a Black man.
l She has no power over Curley, so she uses her power over Crooks.
m Lynching was a real danger. Her word would be believed and his would not.
z strung: such a casual word for murder.

= mice-bad | mice | Section 5 | violence,blame
t I done **another bad thing**
s Lennie, alone: he realises what he has done to Curley’s wife
c Lennie
p Lennie knows that he has done wrong, but does not really understand it.
l He also killed the mouse and the puppy without meaning to.
m The law and the ranch would treat him as a murderer, not as someone who needed care.
z another: he counts it with the puppy. He has no word for murder. He speaks like a child who has broken something.

= mice-eatin | mice | last line | lonely,friend
t **eatin’ them two** guys
s Carlson: watching Slim and George walk away
c Carlson
p Most people in this world cannot understand friendship.
l Carlson also shot Candy’s dog, and did not see why Candy was upset.
m Hard, lonely lives have taught men like Carlson not to feel.
z them two: he cannot see why anyone would grieve, so the novel ends without comfort.

= mice-easy | mice | Section 1 | friend,lonely
t live **so easy**
s George to Lennie: losing his temper by the pool
c George,Lennie
p George often wishes for freedom, but he never leaves Lennie.
l Seconds later he feels ashamed, and tells Lennie the story of the farm.
m A man on his own could find work more easily and spend his pay as he liked.
z easy: without Lennie his life would be easy, and also empty.

= mice-bull | mice | Section 2 | animal,violence
t strong as a **bull**
s George to the boss: recommending Lennie as a worker
c Lennie,George
p Lennie is valued for his strength and nothing else.
l The same strength later crushes Curley’s hand and kills Curley’s wife.
m Ranch owners paid for strong bodies. Nobody cared what happened to the man.
z bull: a useful animal until it becomes dangerous.

= mice-fambly | mice | Section 6 | lonely,friend
t got **no fambly**
s George to Lennie: telling him the story of the farm for the last time
c George
p Ranch workers have nobody who would notice if they disappeared.
l He says almost the same thing in Section 1. This time he is about to lose the only family he has.
m Migrant workers left home to find work, and many never went back.
z fambly: George and Lennie have made their own family out of two people.

= mice-purty | mice | Section 3 | dream,prej
t They’ll **can me** purty soon
s Candy to George: offering his savings for the farm
c Candy
p Candy knows that he will be thrown out when he is too old to work.
l It comes just after the shooting of his dog, which was also old and no longer useful.
m Workers like Candy had no pension, so losing his job could mean starving.
z can: slang for sack. He sounds like rubbish being thrown away.

= mice-dog | mice | Section 3 | animal,death
t ain’t no good **to himself**
s Slim to Candy: agreeing that the old dog should be shot
c Candy,Slim
p On the ranch, anything weak or old is got rid of.
l George later shoots Lennie in the same way, in the back of the head.
m There was no help for the old or disabled, so a worker had to be useful to survive.
z good: a life is measured by how useful it is.

= mice-eye | mice | Section 2 | men,prej
t got **the eye**
s Candy to George: gossiping about Curley’s wife
c Curley’s wife,Candy
p The men have decided what she is before we even meet her.
l Candy blames her again when he finds her body and sees the dream is over.
m A wife who talked to other men was quickly called immoral in the 1930s.
z eye: it means that she flirts. Candy never asks if she is lonely.

= mice-madeup | mice | Section 2 | men,looks
t **heavily** made up
s Steinbeck: her first appearance, in the bunkhouse doorway
c Curley’s wife
p She dresses to be noticed, on a ranch where there is nowhere to go.
l Later we learn that she wanted to be a film star. She is still dressing for that life.
m Cinema was a cheap escape from poverty, and its stars were copied everywhere.
z heavily: she tries too hard, because nobody pays her any real attention.

= mice-jail | mice | Section 2 | men,prej
t **jail** bait
s George to Lennie: warning him after she leaves
c Curley’s wife,George
p George sees her as a danger and not as a person.
l His fear comes true. Lennie kills her, and it costs him his life.
m In Weed a girl accused Lennie, and men with guns came after him. People believed the worst quickly.
z bait: she is described as part of a trap.

= mice-name | mice | The whole novel | men,prej
t **Curley’s** wife
s Everyone: what people call her all through the novel
c Curley’s wife,Curley
p She has no name, so she is treated as something that Curley owns.
l Crooks is usually called “the stable buck” in the same way. A label replaces the person.
m A wife in the 1930s was expected to obey, and she depended on her husband’s money.
z Curley’s: the apostrophe shows that she belongs to him.

= mice-bindle | mice | Section 4 | power,prej
t **bindle** stiffs
s Curley’s wife: to Crooks, Candy and Lennie
c Curley’s wife,Crooks
p She insults the men because she is hurt that they want her to leave.
l She came in for company. Minutes later she is threatening Crooks.
m A bindle was the rolled blanket a homeless worker carried. Everything he owned was in it.
z stiffs: slang for a tramp, but it also means dead bodies.

= mice-nothing | mice | Section 4 | prej,power
t reduced himself **to nothing**
s Steinbeck: Crooks after Curley’s wife threatens him
c Crooks
p Crooks protects himself by hiding every feeling.
l At the start of the evening he was “proud, aloof”. By the end he gives up his place on the farm.
m A Black man could be lynched because of a white woman’s word, so he could not answer back.
z himself: he has to do it to himself, because that is how he has learnt to stay alive.

= mice-young | mice | Section 5 | death,men
t **sweet** and young
s Steinbeck: describing Curley’s wife after her death
c Curley’s wife
p She looks peaceful only when she is dead.
l Before this the men only called her a danger. It is the first kind description of her.
m Women like her had little chance of happiness, because their lives depended on the man they married.
z young: we have almost forgotten that she is hardly more than a girl.

= mice-machine | mice | Section 3 | violence,power
t caught **in a machine**
s Slim to Curley: telling him how to explain his broken hand
c Slim,Curley,Lennie
p Slim has more real power than the boss’s son.
l Curley agrees because he is afraid of being laughed at.
m Workers were often hurt by farm machines and nobody asked questions, so the lie is easy to believe.
z machine: ranch life crushes people, just as a machine does.

= mice-guts | mice | Section 5 | violence,blame
t **shoot the guts** outta
s Curley: after his wife’s body is found
c Curley
p Curley wants revenge more than he wants justice.
l He never touches his wife or says goodbye. Slim is the one who checks her gently.
m Mobs sometimes killed people before the law arrived, so Lennie would never have a trial.
z guts: he wants Lennie to suffer, and not only to die.

= mice-understand | mice | Section 2 | friend,power
t **understanding** beyond thought
s Steinbeck: describing the way that Slim speaks
c Slim
p Slim understands people without being told.
l George trusts him at once, and tells him what happened in Weed.
m Men who moved from ranch to ranch learnt not to trust anybody, so this is unusual.
z beyond: it is wiser than cleverness. Slim knows what people feel.

= mice-word | mice | Section 2 | power
t **his word** was taken on any subject
s Steinbeck: describing Slim’s authority
c Slim
p Everybody on the ranch respects Slim’s opinion.
l When he agrees that Candy’s dog should die, the argument is over.
m The boss and Curley have power because they own land. Slim has earned his.
z any: it covers far more than work.

= mice-hates | mice | Section 2 | violence,power
t **hates** big guys
s Candy to George: explaining why Curley picks on Lennie
c Curley
p Curley attacks other men because he feels small.
l It warns us about the fight. He chooses Lennie, who does not want to hurt anyone.
m Fights were common among men with no family, no future and nothing to do.
z hates: it is not a fair fight that he wants. He wants to feel big.

= mice-cage | mice | Section 5 | death,prej
t put him **in a cage**
s Slim to George: what would happen to Lennie if he lived
c Lennie,Slim
p There is no safe place for Lennie in this society.
l It is why George shoots him. A quick death is kinder than being locked up.
m Many people with learning disabilities were locked in institutions for life.
z cage: people put animals in cages, and Lennie has been treated like an animal since Section 1.

= mice-work | mice | Section 4 | dream,prej
t work **for nothing**
s Crooks: asking to join the farm
c Crooks
p Crooks wants a home and friends more than he wants money.
l Minutes earlier he laughed at the dream. Soon afterwards he says that he was only joking.
m Black workers were given the worst places to live and were kept apart. A shared home would be a new life.
z nothing: he asks for so little, and he still does not get it.

= mice-buck | mice | Sections 2 and 4 | prej
t **stable** buck
s The men: what they call Crooks
c Crooks
p The men see his race and his job before they see him.
l Slim calls him Crooks. Curley’s wife has no name at all.
m Racist language was normal in the 1930s, and nobody on the ranch questions it.
z buck: a word for a male animal, so he is placed beside the horses.

= mice-shed | mice | Section 4 | prej,lonely
t a **little shed**
s Steinbeck: describing where Crooks lives
c Crooks
p Crooks is kept away from everybody else.
l The other men share a bunkhouse, where they talk and play cards without him.
m Segregation kept Black and white people apart, even where they worked together.
z little: a small space for a man who has been made to feel small.

= mac-damnation | macbeth | Act 1 Scene 7 | guilt,faith
t **deep damnation**
s Macbeth, alone: listing the reasons not to kill Duncan
c Macbeth
p Macbeth knows that murder will send him to hell, and he still does it.
m Alliteration: the heavy d sounds are like a drum or a funeral bell.
z damnation: he is thinking about God’s punishment, and not only about being caught.

= mac-amen | macbeth | Act 2 Scene 2 | guilt,faith
t I **could not say** ‘Amen’
s Macbeth to his wife: straight after the murder
c Macbeth
p Macbeth feels cut off from God.
m Plain, simple words: he is too shocked for the grand speeches of Act 1.
z Amen: the end of a prayer. He needed a blessing and could not ask for it.

= mac-gory | macbeth | Act 3 Scene 4 | guilt,magic,violence
t never shake thy **gory locks** at me
s Macbeth to Banquo’s ghost: at the banquet
c Macbeth,Banquo
p The people Macbeth kills do not leave him alone.
m Imperative: he gives orders to a ghost, and the ghost does not obey.
z gory: covered in blood, so the sign of guilt has come back.

= mac-fears | macbeth | Act 5 Scene 5 | guilt,loss
t I have almost **forgot the taste** of fears
s Macbeth: hearing women scream in the castle
c Macbeth
p Killing has left Macbeth unable to feel.
m Metaphor: fear is like a food that he used to know and can no longer taste.
z almost: a small part of him still remembers being human.

= mac-undone | macbeth | Act 5 Scene 1 | guilt,suffer
t what’s done **cannot be undone**
s Lady Macbeth: sleepwalking, near the end of the scene
c Lady Macbeth
p Lady Macbeth finally understands that she cannot escape what she did.
m Repetition: “done” and “undone” go round in a circle, like her thoughts.
z cannot: it is final. In Act 3 she told Macbeth that “what’s done is done”.

= mac-kings | macbeth | Act 1 Scene 3 | magic,king,ambition
t Thou shalt **get kings**
s The Witches to Banquo: his children will rule, although he never will
c Banquo,The Witches
p The Witches say what will happen, but they never tell anyone to act.
m Prophecy with “shalt”: it sounds certain, and so it tempts people.
z get: be the father of. It means that Macbeth’s own crown leads nowhere.

= mac-woman | macbeth | Act 4 Scene 1 | magic,looks
t **none of woman born**
s The second apparition: telling Macbeth that no such man can harm him
c The Witches,Macbeth,Macduff
p The Witches give Macbeth false confidence.
m Equivocation: the words are true but deceive him, because Macduff was cut from his mother’s body.
z none: it sounds as if nobody can hurt him. That is the trap.

= mac-bold | macbeth | Act 4 Scene 1 | violence,magic
t Be **bloody, bold**, and resolute
s The second apparition: advising Macbeth
c The Witches,Macbeth
p Evil pushes Macbeth to kill without thinking.
m Imperative, alliteration and a list of three: it is as easy to remember as a spell.
z bloody: violence comes first. Once he feared blood, and now he is told to enjoy it.

= mac-fiends | macbeth | Act 5 Scene 8 | magic,looks
t these **juggling fiends**
s Macbeth: he has just learnt how Macduff was born
c Macbeth,The Witches
p Macbeth sees too late that the Witches have tricked him.
m Metaphor: they have juggled with words like performers at a fair.
z fiends: devils. Banquo warned him about this in Act 1.

= mac-brains | macbeth | Act 1 Scene 7 | men,violence,family
t **dash’d the brains** out
s Lady Macbeth: saying what she would do to her own baby to keep a promise
c Lady Macbeth
p Lady Macbeth uses horror to shame her husband into murder.
m Violent imagery: a mother and baby should be the most gentle picture there is.
z dash’d: quick and careless, as if the child were an object.

= mac-royalty | macbeth | Act 3 Scene 1 | king,ambition
t his **royalty of nature**
s Macbeth, alone: explaining why he is afraid of Banquo
c Banquo,Macbeth
p Macbeth is jealous because Banquo is naturally noble.
m Metaphor: Banquo is like a king inside, although Macbeth has the crown.
z nature: Banquo was born with it. Macbeth had to steal his.

= mac-cursed | macbeth | Act 2 Scene 1 | guilt,ambition,faith
t the **cursed thoughts**
s Banquo: praying for help on the night of the murder
c Banquo
p Banquo is tempted too, but he asks God to help him resist.
m Religious imagery: he treats temptation as something evil to fight.
z cursed: he names his thoughts as wrong. Macbeth wants to hide his.

= mac-horror | macbeth | Act 2 Scene 3 | violence,king
t **O horror**, horror, horror!
s Macduff: he has just found Duncan’s body
c Macduff
p Macduff’s shock is real, so we trust him.
m Repetition of one word: he is too shocked to make a sentence.
z horror: three times, like the Witches’ chants. Evil has come into the castle.

= mac-pretty | macbeth | Act 4 Scene 3 | family,suffer,violence
t **All my pretty ones?**
s Macduff: hearing that his wife and children have been murdered
c Macduff
p Macbeth’s victims are innocent, and somebody loved them.
m Rhetorical question: he cannot take in what he has heard.
z pretty: a tender word for children, spoken by a soldier.

= mac-hound | macbeth | Act 5 Scene 8 | violence,king
t **Turn, hell-hound**, turn!
s Macduff to Macbeth: meeting him in battle
c Macduff,Macbeth
p Macduff fights for justice against a man who has become evil.
m Repeated imperative and metaphor: he gives orders to the king as if he were a dog.
z hell-hound: an animal from hell, which is where Macbeth belongs now.

= mac-meek | macbeth | Act 1 Scene 7 | king,guilt
t Hath borne his faculties **so meek**
s Macbeth, alone: admitting that Duncan is a good king
c Duncan,Macbeth
p Duncan used his power gently, so there is no excuse for killing him.
m Contrast: “faculties” means royal powers, and “meek” means humble.
z meek: a word from the Bible. It makes Duncan seem holy.

= mac-trust | macbeth | Act 1 Scene 4 | king,looks
t An **absolute trust**
s Duncan: talking about the traitor, the Thane of Cawdor
c Duncan,Macbeth
p Duncan trusts people too easily.
m Dramatic irony and timing: Macbeth, the next traitor, walks in as he says it.
z absolute: complete, with no doubt at all. He makes the same mistake twice.

= mac-robe | macbeth | Act 5 Scene 2 | king,power,looks
t a **giant’s robe** / Upon a dwarfish thief
s Angus: talking about Macbeth as king
c Macbeth
p Macbeth was never fit to be king.
m Simile and clothing imagery: the title hangs loosely on him.
z thief: he stole the crown. It does not belong to him.

= ins-costs | inspector | Act One | klass,power
t **lower costs** and **higher prices**
s Mr Birling: his toast at the engagement dinner
c Mr Birling,Gerald
p Birling sees everything, even his daughter’s marriage, as business.
m Antithesis: “lower” is set against “higher”, so greed sounds like a neat slogan.
z lower: lower costs mean lower wages for girls like Eva.

= ins-earth | inspector | Act One | klass,power
t **asking for the earth**
s Mr Birling: why he refused his workers a small pay rise
c Mr Birling,Eva Smith
p Birling calls it greed when poor people ask for enough to live on.
m Hyperbole: the workers only wanted a little more money each week, and he makes it sound like greed.
z earth: the Inspector uses the word again, and says that asking for the earth is better than taking it.

= ins-noblame | inspector | Act Two | blame,duty
t I accept **no blame**
s Mrs Birling: after she admits that she turned Eva away
c Mrs Birling
p Mrs Birling refuses to see that she has done wrong.
m Short declarative sentence: she closes the subject as if she were in charge.
z no: there is no doubt in it at all, so her fall is greater when she learns about the baby.

= ins-father | inspector | Act Two | blame,family,duty
t look for the **father of the child**
s Mrs Birling: telling the Inspector what she said to Eva
c Mrs Birling,Eva Smith,Eric
p She blames somebody else, and it turns out to be her own son.
m Dramatic irony: the audience guesses that it is Eric before she does.
z father: the word destroys her own family.

= ins-impert | inspector | Act Two | klass,repute
t **gross impertinence**
s Mrs Birling: why she disliked Eva, who had used the name Birling
c Mrs Birling,Eva Smith
p She cares more about good manners than about a starving girl.
m Formal register: she hides cruelty behind polite, pompous words.
z gross: disgusting. She uses it about a name, and not about a death.

= ins-onlyboy | inspector | Act Two | family,young,looks
t He’s **only a boy**
s Mrs Birling: shocked by the idea that Eric drinks
c Mrs Birling,Eric
p The Birlings do not know their own children.
m Dramatic irony: the “boy” is an adult who drinks too much and is about to be a father.
z only: she talks him down, so she never has to take him seriously.

= ins-pleased | inspector | Act One, stage directions | young,klass
t **very pleased** with life
s Priestley: the first description of Sheila
c Sheila
p Sheila starts the play happy, spoilt and unaware of how poor people live.
m Stage direction: it gives an actor a cheerful mood that the Inspector will destroy.
z pleased: she has never had a reason not to be. Eva was young too, and had nothing.

= ins-never | inspector | Act One | blame,young
t I’ll **never, never** do it again
s Sheila: she realises that she cost Eva her job at Milwards
c Sheila
p Sheila admits her fault at once and wants to change.
m Repetition: it sounds like a child’s promise, but she keeps it.
z never: it is a promise about the future, which her parents refuse to make.

= ins-learnt | inspector | Act Three | young,blame
t you don’t seem to have **learnt anything**
s Sheila to her parents: after the Inspector has gone
c Sheila,Mr Birling,Mrs Birling
p The children have become wiser than their parents.
m Role reversal: a daughter tells her parents off, and she sounds like the Inspector.
z learnt: the whole play is a lesson, and she is the one who has understood it.

= ins-did | inspector | Act Three | blame,duty,young
t I **did what I did**
s Eric: when the others decide that the Inspector was a fake
c Eric
p Eric knows that his guilt is real, even if the Inspector was not.
m Repetition: he says the plain verb “did” twice, and makes no excuses.
z did: a fact that cannot be changed. His father only worries about what people know.

= ins-ashamed | inspector | Act Three | young,family,blame
t I’m **ashamed of you**
s Eric to his parents: throwing his mother’s words back at her
c Eric,Mr Birling,Mrs Birling
p The young judge the old, and they are right.
m Role reversal: his mother has just said the same thing to him.
z ashamed: his parents fear being shamed in public. He is ashamed of how they think.

= ins-trouble | inspector | Act Three | family,young
t not the kind of father a chap **could go to**
s Eric to Mr Birling: why he never asked for help
c Eric,Mr Birling
p Birling has failed as a father.
m Colloquial language: “chap” is plain and ordinary, and for once Eric tells his father the truth.
z could: he wanted help, and it was not possible to ask.

= ins-nasty | inspector | Act Three | violence,men,blame
t a chap **easily turns nasty**
s Eric: admitting that he forced his way into Eva’s room
c Eric,Eva Smith
p Eric used his power over a girl who could not refuse him.
m Euphemism: a mild phrase covers something terrible, because he is ashamed.
z chap: he says “a chap” and not “I”, so he still finds it hard to take all the blame.

= ins-fprince | inspector | Act Two | love,looks,men
t the wonderful **Fairy Prince**
s Sheila to Gerald: after he says that he rescued Daisy Renton
c Gerald,Sheila
p Gerald enjoyed being a hero, and Sheila can see it.
m Sarcasm and fairy-tale imagery: in real life this story has no happy ending.
z Prince: a rich man who rescues a poor girl, and who keeps all the power.

= ins-grateful | inspector | Act Two | love,klass,men
t **intensely** grateful
s Gerald: describing how Daisy Renton felt about him
c Gerald,Eva Smith
p Eva had so little that basic kindness seemed enormous.
m Intensifier: “intensely” makes the feeling seem out of proportion, which shows how badly everyone else treated her.
z grateful: you are grateful to somebody above you. It was never an equal relationship.

= ins-rope | inspector | Act Two | looks,blame,young
t **giving us the rope**
s Sheila: warning the others about the Inspector
c Sheila,The Inspector
p The Inspector lets people prove their own guilt, and Sheila is the first to notice.
m Metaphor of hanging: each lie or excuse pulls the noose tighter.
z rope: a word about execution, so the family are on trial.

= ins-slab | inspector | The Inspector’s questioning | death,suffer
t a **burnt-out inside** on a slab
s The Inspector: describing Eva’s body
c The Inspector,Eva Smith
p Eva’s death is real and horrible, and the family must face it.
m Graphic imagery: it breaks into the comfortable dining room.
z slab: a cold, hard surface for a body. She is treated as an object even in death.

= ins-amused | inspector | Act Three | young,blame
t as **amused** as we are
s Mrs Birling: sure that Sheila and Eric will soon laugh about it
c Mrs Birling
p Mrs Birling has learnt nothing at all.
m Dramatic irony: the telephone rings moments later.
z amused: a girl may be dead, and she thinks that it is a joke.

= ins-way | inspector | The last lines | time,duty
t a **police inspector** is on his way here
s Mr Birling: repeating what he has heard on the telephone
c Mr Birling,The Inspector
p Nobody can escape the consequences of what they do.
m Cyclical structure and a cliffhanger: the evening is about to start again.
z way: it is happening now. They had one chance to change, and the parents wasted it.

= ins-hardup | inspector | Act Two | klass,suffer
t **desperately** hard up
s Gerald: describing Eva when he met her
c Gerald,Eva Smith
p Poverty leaves Eva with no real choices.
m Intensifier and colloquial language: “desperately” is serious and “hard up” is casual, so Gerald sounds uncomfortable.
z desperately: without hope. She accepts his help because she is hungry.

= ins-pretty | inspector | Act Two | men,love
t **young and pretty** and warm-hearted
s Gerald: explaining why he was attracted to Daisy Renton
c Gerald,Eva Smith
p Men notice Eva’s looks first and her needs second.
m List of three: her kindness comes last.
z pretty: her looks help to cost her the job at Milwards, and attract men who use her.

= ins-behaved | inspector | Act One | looks,repute,family
t a nice **well-behaved** family
s Gerald: joking with Mr Birling before the Inspector comes
c Gerald,Mr Birling
p The family look respectable, and every one of them is hiding something.
m Dramatic irony: a joke at dinner turns out to be completely wrong.
z well-behaved: a phrase for children. It is about manners, and not about being good.
= ins-go | inspector | Act One | klass,power
t so she **had to go**
s Mr Birling: on sacking Eva
c Mr Birling,Eva Smith
p Birling sacks a good worker because she dared to speak up.
m Euphemism: “had to go” hides the word “sacked”, and makes his own choice sound like a rule that nobody could change.
z had: nobody forced him to do it. He is hiding behind the word.
= ins-accept | inspector | Act One | blame,duty
t I can’t **accept any responsibility**
s Mr Birling: to the Inspector
c Mr Birling
p Birling denies his guilt before he has even thought about it.
m Formal register: he talks like a company answering a complaint.
z any: he will not take even a small share, although he began the whole chain.
= ins-thousands | inspector | Act Three | blame,klass
t I’d give **thousands**
s Mr Birling: to the Inspector
c Mr Birling
p Birling thinks that guilt is a bill that he can pay.
m Irony: he refused Eva a few shillings, and now he offers a fortune when it cannot help her.
z thousands: money is the only language he knows, even when he is upset.
= ins-joke | inspector | Act Three | young,blame
t they **can’t even take a joke**
s Mr Birling: about Sheila and Eric
c Mr Birling,Sheila,Eric
p Birling turns a girl’s suffering into a joke as soon as he feels safe.
m Dramatic irony: the telephone rings as he is saying it.
z joke: the lesson of the whole evening has shrunk to one careless word.
= ins-deserving | inspector | Act Two | klass,power
t **deserving** cases
s Mrs Birling: about her charity
c Mrs Birling,Eva Smith
p Help for the poor depends on whether rich people approve of them.
m Irony and a judgemental adjective: she runs a charity and sounds like a judge, as if the poor were on trial.
z cases: files on a desk, and not women who are hungry.
= ins-door | inspector | Act Two | klass,blame
t you **slammed the door** in her face
s The Inspector: to Mrs Birling
c Mrs Birling,The Inspector,Eva Smith
p Mrs Birling was Eva’s last hope, and she refused her.
m Metaphor and a violent verb: a polite committee meeting is shown to be an act of cruelty.
z slammed: it was done with force. She enjoyed having the power to say no.
= ins-givein | inspector | Act Three | blame,repute
t the only one who **didn’t give in** to him
s Mrs Birling: after the Inspector has gone
c Mrs Birling
p Mrs Birling is proud of the very thing that she should be ashamed of.
m Irony: she boasts that she learnt nothing, and she thinks that it is a victory.
z only: she separates herself even from her own family, so that she can be above them.
= ins-beauty | inspector | Act One | young,klass
t isn’t it a **beauty**?
s Sheila: showing her mother the ring
c Sheila,Gerald
p At first Sheila’s whole world is made of expensive, pretty things.
m Rhetorical question and childish tone: she only wants to be admired, like a little girl with a toy.
z beauty: she judges by how things look. Later, a girl’s beauty makes her cruel.
= ins-temper | inspector | Act One | klass,blame
t I was in a **furious temper**
s Sheila: about the day at Milwards
c Sheila,Eva Smith
p A rich girl’s bad mood was enough to ruin a poor girl’s life.
m Emotive adjective and contrast: the anger is enormous and the reason is tiny.
z temper: a word for a spoilt child. Nobody had ever told her no.
= ins-power | inspector | Act One | power,klass
t you used the **power you had**
s The Inspector: to Sheila
c Sheila,The Inspector,Eva Smith
p Money gives Sheila power over working people, even when she does not notice it.
m Direct address and repetition: he says “you” twice, and makes her look at what she did, without raising his voice.
z power: a serious word for shopping. He shows her that spending money is never harmless.
= ins-respons | inspector | Act One | blame,duty
t So I’m **really responsible**?
s Sheila: to the Inspector
c Sheila
p Sheila says the word that her father refuses to say.
m Juxtaposition, which is part of the structure: her father has just refused any responsibility, so the two reactions are side by side.
z responsible: the key word of the play, and she is the first of the family to use it about herself.
= ins-fault | inspector | Act One | blame,young
t It was **my own fault**
s Sheila: about Eva’s dismissal
c Sheila
p Sheila blames herself, and she does not look for an excuse.
m Short declarative sentence: it is honest, and it contrasts with her parents’ long explanations.
z own: she takes all of it. Nobody else is offered a share.
= ins-frightens | inspector | Act Three | young,duty
t it **frightens me** the way you talk
s Sheila: to her parents
c Sheila
p Sheila now sees that the danger is her parents’ attitude, and not the Inspector.
m Structural contrast: in Act One she admired this family, and now it alarms her.
z frightens: people who will not learn will do the same thing again.
= ins-think | inspector | Act Three | young,love
t It’s too soon. **I must think.**
s Sheila: when Gerald offers the ring again
c Sheila,Gerald
p Sheila can no longer go back to being told what to do.
m Short sentences and a structural echo: the ring comes back from Act One, and this time she will not take it.
z think: in Act One she only wanted to be admired. Now she uses her own mind.
= ins-animal | inspector | Act Three | klass,men,violence
t as if she was **an animal**, a thing
s The Inspector: to Eric
c Eric,The Inspector,Eva Smith
p Eric treated Eva as something to use, and not as a person.
m Simile that gets worse: an animal can at least feel, and a thing cannot.
z thing: the lowest word he can find. It is how this society sees poor women.
= ins-hellish | inspector | Act Three | blame
t that’s the **hellish thing**
s Eric: on not remembering what he did
c Eric
p Eric is horrified by himself, and not by being found out.
m Religious imagery and broken syntax: he is so ashamed that he can hardly finish his sentences.
z hellish: he feels that he belongs in hell, so his conscience works better than his parents’.
= ins-helped | inspector | Act Three | blame,duty
t we all **helped to kill her**
s Eric: to the whole family
c Eric,Eva Smith
p Eric makes the whole family share the guilt, including himself.
m Repetition: he echoes the Inspector’s accusation after the Inspector has gone.
z all: he will not let anybody escape, and he does not leave himself out.
= ins-ourinsp | inspector | Act Three | duty,young
t He was **our police inspector** all right
s Eric: when the others call him a fake
c Eric,The Inspector
p Eric understands that the lesson is true, whoever taught it.
m Possessive pronoun and contrast: Eric accepts him as “our” inspector, while his parents try to prove that he was a fake.
z our: he came for them, and Eric accepts it.
= ins-wellbred | inspector | Act One, stage directions | klass,looks
t the easy **well-bred** young man-about-town
s Priestley’s first description of Gerald
c Gerald
p Gerald has the confidence that comes from being born at the top.
m Stage direction and irony: each word sounds pleasant, so we are fooled by him as well.
z easy: life has always been easy for him, and so has getting away with things.
= ins-citizens | inspector | Act One | klass,repute
t **respectable citizens** and not criminals
s Gerald: to the Inspector
c Gerald
p Gerald believes that rich people cannot be guilty.
m Antithesis and irony: he sets two groups against each other, and the play goes on to prove that they can be the same people.
z respectable: it is about how you look to others, and not about what you do.
= ins-felt | inspector | Act Two | love,men
t I **didn’t feel** about her as she felt about me
s Gerald: about Daisy Renton
c Gerald,Eva Smith
p Gerald knew that Eva loved him, and he let it carry on.
m Parallelism: the balanced sentence sounds polite, and it lets him avoid the word “used”.
z feel: she gave him real love. He gave her somewhere to stay.
= ins-suicide | inspector | Act One | blame,repute
t I don’t come into **this suicide business**
s Gerald: to Sheila
c Gerald
p Gerald’s first thought is to protect himself.
m Dismissive tone: the noun “business” makes a death sound like something that might only cause trouble.
z business: he talks about her exactly as Mr Birling does.
= ins-properly | inspector | Act Two | blame,loss
t taken it in **properly**
s Gerald: realising that she is dead
c Gerald
p For a moment Gerald’s grief is real.
m Broken syntax: he keeps stopping and starting, and his smooth manner breaks for the first time.
z properly: it has taken him this long. He heard the news much earlier.
= ins-whatgirl | inspector | Act Three | blame,klass
t **What girl?**
s Gerald: to Eric, near the end
c Gerald,Eva Smith
p Gerald argues Eva out of existence so that he can feel innocent.
m Rhetorical question: he does not want an answer, because he is pleased with his own cleverness.
z girl: he kept her for a whole summer, and now she is only part of an argument.
= ins-else | inspector | Act One | klass,power
t You **couldn’t have done** anything else
s Gerald: to Mr Birling, about sacking Eva
c Gerald,Mr Birling
p Gerald agrees with Mr Birling’s values from the beginning.
m Declarative sentence and certain tone: he supports an employer without asking one question about the girl.
z else: he cannot imagine another way to treat workers, and that is the problem.
= ins-massive | inspector | Act One, stage directions | power,looks
t **massiveness**, solidity and **purposefulness**
s Priestley’s first description of the Inspector
c The Inspector
p The Inspector has a moral strength that money cannot buy.
m Stage direction and a list of three: the abstract nouns describe a force more than a man.
z solidity: the Birlings’ world is about to fall apart, and he is the only solid thing in it.
= ins-takeit | inspector | Act One | klass,duty
t better to **ask for the earth** than to **take it**
s The Inspector: to Mr Birling
c The Inspector,Mr Birling
p The real thieves are the rich, and not the workers who want more pay.
m Antithesis: “ask” is set against “take”, and he turns Birling’s own phrase against him.
z take: a word for stealing, said calmly to a man who thinks that he is respectable.
= ins-privileges | inspector | Act Two | duty,klass
t **responsibilities** as well as **privileges**
s The Inspector: to Mr Birling
c The Inspector,Mr Birling
p Power is only acceptable if it is used to look after people.
m Juxtaposition: he puts the word that Birling forgets before the word that he enjoys.
z responsibilities: it comes first in the line, because it should come first in life.
= ins-pennies | inspector | Act One | klass,suffer
t **counting their pennies**
s The Inspector: about girls like Eva
c The Inspector,Eva Smith
p Thousands of women lived one wage away from starving.
m Symbolism and contrast: the pennies stand for poverty, inside a room full of champagne glasses.
z pennies: Mr Birling measures money in thousands, and they measure it in pennies.
= ins-share | inspector | Act Two | blame,duty
t we’ll have to **share our guilt**
s The Inspector: to Sheila and Gerald
c The Inspector
p Guilt belongs to everybody in a society that allows this to happen.
m Inclusive pronoun: “we” joins the rich people on stage with everybody who is watching.
z share: these people share nothing with the poor, so guilt is where they have to begin.
= ins-each | inspector | Act Three | blame,duty
t **each of you** helped to kill her
s The Inspector: before he leaves
c The Inspector,Eva Smith
p No single person killed Eva, and nobody in the room is innocent.
m Direct address: it sounds like the verdict at the end of a trial.
z each: he separates them, so that nobody can hide behind the others.
= ins-kid | inspector | Act Three | klass,young
t she treated me as if I were **a kid**
s Eric: about Eva
c Eva Smith,Eric
p Eva behaves like the adult, and the rich man behaves like a child.
m Simile and role reversal: the person with no power is the one who shows responsibility.
z kid: he has money, schooling and age on his side, and she still has to look after him.
= mice-quick | mice | Section 1 | power
t **small and quick**
s The first description of George
c George
p George survives by being clever, because he has nothing else.
l Lennie is described as his opposite, so each of them has what the other needs.
m Men competed for every job, so a worker had to stay alert to survive.
z quick: in mind as well as body. He has to think for two people.
= mice-eleven | mice | Section 3 | dream,suffer
t **eleven hours** a day
s George: about the work that they would leave behind
c George
p Ranch work wears men out and gives them nothing that lasts.
l He compares it with the farm, where they would keep what they grew.
m Ranch hands did long days of heavy work for about fifty dollars a month.
z eleven: an exact number. He has counted every one of those hours.
= mice-brush | mice | Sections 1 and 6 | friend,duty
t **hide in the brush**
s George: to Lennie, in case there is trouble
c George,Lennie
p George plans for disaster because he knows how the world treats Lennie.
l Lennie does exactly this in Section 6, and George knows where to find him.
m In Weed the two of them had already had to run from a mob.
z hide: a man like Lennie is only safe when nobody can see him.
= mice-never | mice | Section 5 | dream,loss
t **we’d never do her**
s George: to Candy, beside the body
c George,Candy
p George has always known, deep down, that the dream was impossible.
l Crooks said the same thing in Section 4, and George now sounds like him.
m In the Depression very few workers ever saved enough to buy land.
z never: one word ends the hope that began in Section 1.
= mice-forgot | mice | Section 1 | prej
t **I forgot**
s Lennie: to George
c Lennie
p Lennie cannot follow the rules of an adult world.
l He also forgets George’s warning about Curley’s wife, and that costs him his life.
m Learning disabilities were not understood, so people simply called him crazy.
z forgot: he says it like a child who expects to be told off.
= mice-baby | mice | Section 5 | prej,friend
t like a **big baby**
s Curley’s wife: to Lennie
c Lennie,Curley’s wife
p People see that Lennie is innocent, but they do not see that he is dangerous.
l She says it kindly, minutes before he kills her.
m Without any medical understanding, people treated a disabled man either as a baby or as a monster.
z baby: helpless. Someone should be looking after him.
= mice-bleated | mice | Section 3 | violence,animal
t **bleated**
s The narrator: when Curley attacks Lennie
c Lennie,Curley
p The strongest man on the ranch is completely helpless.
l Crushing Curley’s hand happens only because George orders him to fight back.
m Workers could not hit the boss’s son, so nobody steps in at first.
z bleated: the sound of a lamb. He is an innocent creature being hurt for fun.
= mice-alone | mice | Section 6 | lonely,friend
t leave ya **all alone**
s The giant rabbit in Lennie’s mind
c Lennie,George
p Lennie is more afraid of losing George than of dying.
l Crooks frightened him with the same idea in Section 4.
m A man like Lennie could not have survived the Depression without somebody to guide him.
z alone: the thing that everyone in the novel fears most.
= mice-rabbits | mice | Section 1 | dream
t **tend the rabbits**
s Lennie: about the farm
c Lennie,George
p For Lennie the dream means being trusted to care for something.
l The rabbit comes back in Section 6 to tell him that he has failed.
m Poor workers owned no land or animals, so even rabbits were part of a dream.
z tend: to look after gently. It is the one thing that his hands cannot do.
= mice-hand | mice | Section 3 | prej,suffer
t **lost my hand** right here on this ranch
s Candy: to George and Lennie
c Candy
p The ranch takes a man’s body and then has no more use for him.
l Curley’s hand is crushed soon afterwards, but he will never have to sweep floors.
m Farm machinery was dangerous, and an injured worker had few rights.
z right here: he has stayed with the people who ruined him, because he has nowhere to go.
= mice-help | mice | Section 3 | prej,lonely
t looked for **help** from face to face
s The narrator: as Carlson demands to shoot the dog
c Candy
p Candy has lived with these men for years, and none of them will defend him.
l Slim’s opinion decides it, and after that nobody argues.
m Every man was afraid for his own job, so people kept out of each other’s troubles.
z face: he asks each of them without speaking, and every one of them fails him.
= mice-pup | mice | Section 3 | friend,animal
t since he was **a pup**
s Candy: about his dog
c Candy
p Candy’s dog is his family, and the only one he has left.
l Slim gives him the chance of a new puppy, as if a friend could be replaced.
m Men who moved for work had no wives or children, so an animal was often their only company.
z pup: he is thinking of the dog as it was, and the others can only see what it is now.
= mice-wall | mice | Section 3 | lonely,loss
t **faced the wall**
s The narrator: after the shot is heard
c Candy
p Candy’s grief is silent, because nobody would understand it.
l In Section 6 Carlson cannot understand George’s grief either.
m Men on ranches were expected to be tough, so sadness had to be hidden.
z wall: he turns away from people who have turned away from him.
= mice-amazed | mice | Section 3 | dream,friend
t looked at one another, **amazed**
s The narrator: when Candy offers his money
c George,Lennie,Candy
p Candy’s savings make the dream seem possible for the first time.
l It is the happiest moment in the novel, and the fight with Curley follows at once.
m Three hundred dollars was several months’ wages, so a worker hardly ever had that much.
z amazed: they never really believed it until now.
= mice-tramp | mice | Section 5 | dream,prej,loss
t You God damn **tramp**
s Candy: to the dead body of Curley’s wife
c Candy,Curley’s wife
p Losing his dream makes a gentle old man cruel.
l Hours earlier he was proud to have friends and land. Now he blames a dead girl.
m An old worker with no pension had lost his only chance of safety.
z tramp: an insult for a woman, and also a word for a homeless man, which is what he is afraid of becoming.
= mice-rights | mice | Section 4 | prej,power
t You **got no rights**
s Crooks: to Curley’s wife, in his room
c Crooks,Curley’s wife
p Crooks stands up for himself once, and he is punished for it at once.
l Her threat of hanging comes seconds later, and he never speaks up again.
m Crooks owns a law book, but the law did not protect Black people.
z rights: he knows the word well. In this room it is she who has them, and not he.
= mice-nuts | mice | Section 4 | lonely,suffer
t A guy **goes nuts**
s Crooks: to Lennie
c Crooks
p Loneliness is as dangerous as an illness.
l His cruel joke about George not coming back shows what being alone has done to him.
m Segregation left him with nobody to talk to in the evenings, year after year.
z nuts: everyone calls Lennie this, and Crooks is afraid that it will happen to him.
= mice-books | mice | Section 4 | lonely
t Books **ain’t no good**
s Crooks: to Lennie
c Crooks
p An educated man would give up all his books for one friend.
l George plays cards alone in Section 2. Both are ways of filling empty time.
m He could read and knew the law, but no respectable job was open to him.
z good: books can teach him, and they cannot answer him.
= mice-foolin | mice | Section 4 | dream,prej
t **Jus’ foolin’**
s Crooks: taking back his offer
c Crooks
p Crooks kills his own dream before anybody else can do it.
l He offered to work for nothing only minutes before.
m For a Black man, hope was a risk. Anything he had could be taken from him.
z foolin’: he pretends that it was a joke, because it hurts less than losing it.
= mice-son | mice | Section 2 | power
t the **boss’s son**
s Candy: explaining who Curley is
c Curley
p Curley’s power was given to him, and he has never earned it.
l Slim has the opposite kind of power. He has no family name, only skill.
m In the Depression the owner’s family could sack anyone, because there was always another man waiting.
z son: it is all that anyone can say about him. Without his father he is nobody.
= mice-fish | mice | Section 3 | violence,animal
t **flopping** like a **fish**
s The narrator: as Lennie holds Curley’s fist
c Curley,Lennie
p A bully becomes helpless as soon as somebody stands up to him.
l Steinbeck uses the same image for his wife’s body in Section 5.
m The fight could still have cost Lennie his job, because Curley’s word counts for more.
z fish: out of the water. He cannot survive without his father’s protection.
= mice-glove | mice | Section 2 | men
t **glove** fulla **vaseline**
s Candy: about Curley’s hand
c Curley,Curley’s wife
p Curley boasts about his marriage and hurts his wife by doing it.
l That same hand is crushed by Lennie in Section 3.
m A wife was seen as belonging to her husband, so the men find this disgusting but say nothing to him.
z glove: he hides his hand, as he hides his weakness, and makes it into a boast.
= mice-nicefella | mice | Section 5 | men,lonely
t He **ain’t a nice fella**
s Curley’s wife: to Lennie, about Curley
c Curley’s wife,Curley
p She is married, and she has nobody to love.
l She tells Lennie because he is the first person who has listened.
m Divorce brought shame and poverty, so an unhappy wife usually had to stay.
z fella: a mild word. She has probably never dared to say even this much aloud.
= mice-movies | mice | Section 5 | dream,men
t coulda been **in the movies**
s Curley’s wife: to Lennie
c Curley’s wife
p Her dream was to be seen and admired by everyone.
l She is the only woman on a ranch where the men refuse even to look at her.
m Millions went to the cinema every week, and the films sold the idea that anybody could be a star.
z movies: a place where nothing is real, and neither were the promises made to her.
= mice-majesty | mice | Section 2 | power
t moved with a **majesty**
s The first description of Slim
c Slim
p Slim has a natural dignity that money and family cannot give.
l Curley enters the same room ready to fight, and Slim enters it calmly.
m Skilled men were hard to replace, so they were treated with respect.
z majesty: a word for a king. Steinbeck gives it to a working man.
= mice-string | mice | Section 3 | friend
t you an’ him **string along**
s Slim: to George
c Slim,George,Lennie
p Slim notices that friendship is unusual here, and he admires it.
l It is his kindness that makes George tell him the truth about Weed.
m Most men travelled alone, because jobs were short and nobody could afford to trust anyone.
z string: tied together. It sounds simple, but it also means that each is bound to the other.
= mac-minion | macbeth | Act 1 Scene 2 | grit,violence,king
t Like **valour’s minion**
s The Captain: reporting the battle to Duncan
c Macbeth
p Macbeth is admired because his violence serves his king.
m Personification: courage itself has chosen him as its favourite.
z minion: a favourite, and also a servant. Soon he will serve ambition instead.
= mac-crown | macbeth | Act 3 Scene 1 | king,ambition
t a **fruitless crown**
s Macbeth: alone, thinking about Banquo
c Macbeth
p Macbeth has given up his soul for something that he cannot pass on.
m Metaphor of a tree that bears nothing: the crown will die with him.
z fruitless: without children, and also without any reward.
= mac-edge | macbeth | Act 4 Scene 1 | violence,king
t give to the **edge o’ the sword**
s Macbeth: planning the attack on Macduff’s family
c Macbeth,Macduff
p Macbeth now kills children who are no danger to him.
m Euphemism and casual tone: he avoids the word “murder”, so it sounds like an order to a servant.
z sword: in Act 1 it defended Scotland. Now it kills a mother and her babies.
= mac-spirits | macbeth | Act 1 Scene 5 | magic,ambition,men
t **pour my spirits** in thine ear
s Lady Macbeth: waiting for her husband
c Lady Macbeth,Macbeth
p Lady Macbeth plans to take over her husband’s mind.
m Imagery of poison: her words will go in through his ear like a drug.
z spirits: her courage, and also demons. She sounds like a fourth witch.
= mac-infirm | macbeth | Act 2 Scene 2 | men,power
t **Infirm** of purpose!
s Lady Macbeth: to Macbeth, after the murder
c Lady Macbeth,Macbeth
p Lady Macbeth despises her husband for feeling guilty.
m Exclamation and insult: she takes command while he falls apart.
z infirm: weak or ill. In the end it is her own mind that becomes ill.
= mac-daggers | macbeth | Act 2 Scene 2 | violence,power
t **Give me** the daggers
s Lady Macbeth: to Macbeth, after the murder
c Lady Macbeth,Macbeth
p Lady Macbeth finishes the crime that her husband cannot finish.
m Imperative: four plain words, and she is giving orders to a famous soldier.
z me: the moment that puts Duncan’s blood on her own hands.
= mac-perfumes | macbeth | Act 5 Scene 1 | guilt,suffer
t All the **perfumes of Arabia**
s Lady Macbeth: sleepwalking
c Lady Macbeth
p Lady Macbeth finds that guilt cannot be covered up.
m Hyperbole: it echoes Macbeth’s “ocean”, so she feels at last what he felt in Act 2.
z perfumes: a smell can be hidden, but the stain is still there underneath.
= mac-fogair | macbeth | Act 1 Scene 1 | magic,nature
t the **fog and filthy air**
s The Witches: as they vanish
c The Witches
p The Witches poison the world that they enter.
m Pathetic fallacy and alliteration: the weather is as confused and dirty as the morals of the play.
z fog: it stops people from seeing clearly, and so do the Witches.
= mac-inhab | macbeth | Act 1 Scene 3 | magic,looks
t look **not like the inhabitants** o’ the earth
s Banquo: seeing the Witches
c The Witches,Banquo
p The Witches stand outside God’s natural order.
m Negative description: he can say only what they are not, because there is no word for what they are.
z earth: if they do not belong here, the audience will think of hell.
= mac-hail | macbeth | Act 1 Scene 3 | magic,ambition,king
t that shalt be **king hereafter**
s The Third Witch: to Macbeth
c The Witches,Macbeth
p The Witches give Macbeth an idea, and he does the rest.
m Prophecy with “shalt”: it sounds certain, but it does not tell him how or when.
z hereafter: some time in the future. He is the one who decides not to wait.
= mac-wicked | macbeth | Act 4 Scene 1 | magic,violence
t **Something wicked** this way comes
s The Second Witch: as Macbeth arrives
c The Witches,Macbeth
p Macbeth has become so evil that even witches call him wicked.
m Rhyming couplet, and irony: witches are describing a king.
z Something: they do not say “someone”. He has stopped being human.
= mac-double | macbeth | Act 5 Scene 8 | magic,looks
t palter with us in a **double sense**
s Macbeth: to Macduff, before he dies
c The Witches,Macbeth
p Macbeth was destroyed by words that were true and false at once.
m Irony: he understands how the Witches’ riddles worked only when it is too late.
z double: it echoes the spell “Double, double”, so the trick was there from the beginning.
= mac-confusion | macbeth | Act 3 Scene 5 | magic,power
t **draw him on** to his confusion
s Hecate: to the Witches
c The Witches,Macbeth
p The Witches want Macbeth to be ruined, and hope is their weapon.
m Dramatic irony: we hear the plan before Macbeth walks into it.
z confusion: in Shakespeare’s time it meant ruin, and not only being puzzled.
= mac-lesser | macbeth | Act 1 Scene 3 | magic,king,ambition
t **Lesser** than Macbeth, and **greater**
s The First Witch: to Banquo
c Banquo,The Witches
p Banquo will have less power than Macbeth, but he is the better man.
m Paradox: it sounds impossible, and the rest of the play explains it.
z greater: it is about goodness, and about the kings who will come from his family.
= mac-allegiance | macbeth | Act 2 Scene 1 | king,guilt
t **allegiance clear**
s Banquo: to Macbeth, just before the murder
c Banquo
p Banquo will not do anything that stains his loyalty.
m Dramatic irony: he says it to the man who is about to murder the king.
z clear: clean. Macbeth’s hands will be covered in blood within the hour.
= mac-fly | macbeth | Act 3 Scene 3 | family,violence
t **Fly**, good Fleance
s Banquo: as he is attacked
c Banquo
p Banquo dies trying to save his son.
m Repeated imperative: his last thought is for his child, and not for himself.
z Fly: because the boy escapes, the prophecy can still come true.
= mac-stick | macbeth | Act 3 Scene 1 | ambition,king
t Our fears in Banquo **stick deep**
s Macbeth: alone
c Banquo,Macbeth
p Banquo is dangerous to Macbeth simply because he is good.
m Metaphor: the fear is like a knife or a thorn in Macbeth’s own body.
z stick: he stabbed Duncan, and now it is fear that stabs him.
= mac-bloodwill | macbeth | Act 3 Scene 4 | guilt,violence
t **blood will have blood**
s Macbeth: after Banquo’s ghost has gone
c Macbeth,Banquo
p Murder always leads to punishment.
m Repetition: the line begins and ends with blood, so there is no way out of it.
z will: it is certain. Macbeth is predicting his own death.
= mac-doom | macbeth | Act 4 Scene 1 | magic,king,time
t the **crack of doom**
s Macbeth: seeing Banquo’s line of kings
c Macbeth,Banquo
p Banquo wins in the end, because his family will rule for ever.
m Hyperbole: the line of kings seems to stretch to Judgement Day.
z doom: for Banquo’s family it means for ever, and for Macbeth it means ruin.
= mac-temple | macbeth | Act 2 Scene 3 | king,faith
t The Lord’s **anointed temple**
s Macduff: after finding Duncan’s body
c Duncan,Macduff
p Killing Duncan is an attack on God.
m Religious metaphor: the king’s body is a holy building that has been broken into.
z anointed: touched with holy oil. God chose this king.
= mac-sacri | macbeth | Act 2 Scene 3 | king,faith,violence
t Most **sacrilegious murder**
s Macduff: telling the others
c Macduff,Duncan
p Macduff sees at once that this is worse than an ordinary murder.
m Religious imagery: he judges the crime by God’s law.
z sacrilegious: an attack on something holy.
= mac-tyrant | macbeth | Act 4 Scene 3 | king,power
t an **untitled tyrant**
s Macduff: to Malcolm, about Macbeth
c Macduff,Macbeth
p Macduff refuses to call a murderer his king.
m Alliteration: the hard t sounds are like spitting the words out.
z untitled: he has no right to the throne, whatever he calls himself.
= mac-villain | macbeth | Act 4 Scene 3 | king,ambition
t I would **not be the villain**
s Macduff: when Malcolm tests him
c Macduff
p Macduff would not do wrong even for a kingdom.
m Contrast: he goes on to refuse all of Scotland and the rich East, and Macbeth killed for less.
z villain: he uses a moral word. He thinks about what is right before what he could gain.
= mac-wren | macbeth | Act 4 Scene 2 | family,violence
t the **poor wren**
s Lady Macduff: before she is attacked
c Macduff,Lady Macbeth
p Macbeth’s victims are small, innocent and unprotected.
m Bird metaphor: the tiny wren fights the owl to protect her young.
z wren: a very small bird. A good mother will face something much stronger than herself.
= mac-voice | macbeth | Act 5 Scene 8 | violence,king
t My **voice** is in my **sword**
s Macduff: to Macbeth
c Macduff
p Macduff acts, and he does not need speeches.
m Metaphor: his grief is beyond words, so he will let justice speak.
z voice: Macbeth uses fine words to hide the truth. Macduff’s sword tells it.
= mac-timefree | macbeth | Act 5 Scene 8 | king,time
t **The time is free**
s Macduff: to Malcolm, holding Macbeth’s head
c Macduff,Malcolm
p Macbeth’s death frees the whole country.
m Short declarative sentence: after so much noise and blood, there is peace.
z free: Scotland was a prison under Macbeth, and time can move forward again.
= mac-seat | macbeth | Act 1 Scene 6 | looks,king
t This castle hath a **pleasant seat**
s Duncan: arriving at Macbeth’s castle
c Duncan
p Duncan cannot see danger when it looks beautiful.
m Dramatic irony: the audience knows that he is admiring the place where he will die.
z pleasant: a gentle, trusting word at the door of a murderer’s house.
= mac-face | macbeth | Act 1 Scene 4 | looks,king
t the mind’s construction **in the face**
s Duncan: about the traitor Cawdor
c Duncan
p Duncan knows that faces can lie, and he is still deceived by the next one.
m Dramatic irony and timing: Macbeth walks in just after he has said it.
z face: nobody can read a mind from a face, and that is how evil gets in.
= mac-owl | macbeth | Act 2 Scene 4 | nature,king,violence
t by a **mousing owl** hawk’d at and **kill’d**
s The Old Man: on the night of the murder
c Duncan,Macbeth
p Nature is turned upside down when a subject kills his king.
m Symbolism: a noble falcon is killed by a lower bird, as Duncan was by Macbeth.
z mousing: an owl should be hunting mice. It has forgotten its place.
= mac-entomb | macbeth | Act 2 Scene 4 | nature,king
t **darkness** does the face of earth **entomb**
s Ross: the day after the murder
c Duncan,Macbeth
p The whole world mourns for the murdered king.
m Pathetic fallacy and personification: the sun will not rise on a country that has killed its king.
z entomb: to put in a grave. Scotland itself has been buried.
= mac-grace | macbeth | Act 5 Scene 8 | king,faith
t by the **grace of Grace**
s Malcolm: in the last speech of the play
c Malcolm
p Malcolm’s power comes from God, and not from murder.
m Repetition and religious language: he gives the credit to God twice in one short phrase.
z grace: God’s blessing, which Macbeth lost when he could not say “Amen”.
= mice-future | mice | Section 1 | friend,dream
t We **got a future**
s George: to Lennie, beside the pool
c George,Lennie
p Friendship gives George something to look forward to.
l Crooks and Candy have no plans at all until they hear about George and Lennie’s.
m Most migrant workers lived from one month’s wages to the next.
z we: he never says “I” when he talks about the future.
= mice-leave | mice | Section 4 | friend,lonely
t George **wun’t go away** and leave me
s Lennie: to Crooks, who has told him that George might not come back
c Lennie,George,Crooks
p Lennie trusts George completely.
l In the final section he is frightened that George will leave him, and George does stay, in the most terrible way.
m Migrant workers moved on all the time, so a friend who stayed was very unusual.
z wun’t: he is certain, in the way that a child is certain about a parent.
= mice-chickens | mice | Section 3 | dream
t **tend the chickens**
s Candy: offering to help on the farm
c Candy
p Candy’s dream is very small. He wants a few easy jobs and a place to stay.
l Lennie dreams of tending rabbits, so the old man and the childlike man want the same gentle life.
m There were no monthly state pensions until 1940, so an old man had to be useful.
z tend: to look after something. He wants to be needed.
= mice-place | mice | Section 4 | power,prej
t you **keep your place** then
s Curley’s wife: to Crooks, before she threatens him
c Curley’s wife,Crooks
p Curley’s wife is cruel to the one person who has less power than she has.
l Curley expects her to stay in her own place, which is the house.
m In the 1930s a white woman’s word could have a Black man killed.
z place: a position in society, as well as a room in the barn.
= mice-right | mice | Section 5 | lonely,power
t Ain’t I got a **right to talk** to nobody?
s Curley’s wife: to Lennie in the barn
c Curley’s wife,Lennie
p She has so little power that she has to ask for an ordinary conversation.
l Crooks talks about his rights in Section 4, and she is the one who takes them away.
m A wife in the 1930s was expected to stay at home and obey her husband.
z right: she knows that she is being treated unfairly.
= ins-famous | inspector | Act Three | young,blame
t The famous younger generation who **know it all**
s Mr Birling: laughing at Sheila and Eric
c Mr Birling,Sheila,Eric
p Mr Birling will not learn from anybody younger than he is.
m Sarcasm and irony: he is the one who thinks that he knows everything, and he has been wrong all evening.
z famous: he says it to make them look foolish, but Priestley thinks that they are right.
= ins-overtired | inspector | Act Three | young,blame
t They’re **over-tired**
s Mrs Birling: about Sheila and Eric
c Mrs Birling,Sheila,Eric
p Mrs Birling refuses to take her children’s feelings seriously.
m Patronising tone: she explains their guilt away as if they were babies.
z over-tired: a word for small children, although Sheila is old enough to be married.
= mac-screw | macbeth | Act 1 Scene 7 | ambition,men
t **screw your courage** to the sticking-place
s Lady Macbeth: when Macbeth asks what will happen if they fail
c Lady Macbeth,Macbeth
p Lady Macbeth gives her husband the courage to commit murder.
m Metaphor and imperative: courage is tightened like a string or a weapon, until it is ready to use.
z screw: a forceful, mechanical word. She treats his courage like a tool.
`;
const TEXTS=Object.fromEntries(POEMS.map(([id,n,by])=>[id,{name:n,by,group:'Poetry anthology'}]));
const BOOKS={mice:['Of Mice and Men','John Steinbeck'],inspector:['An Inspector Calls','J B Priestley'],macbeth:['Macbeth','William Shakespeare']};
for(const [id,[n,by]] of Object.entries(BOOKS)) TEXTS[id]={name:n,by,group:'Books and plays',book:true};
const BANK=[], QUOTE={};
{
 let e=null; for(const l of BANKTEXT.split('\n').map(x=>x.trim()).filter(Boolean)){
  if(l.startsWith('= ')){ const c=l.slice(2).split(' | '); if(c.length!==4) throw Error('Quote bank: '+l); const core=c[0].endsWith('*');
   e={id:c[0].replace('*',''),core,text:c[1],where:c[2],themes:c[3].split(','),t:'',p:'',m:'',z:'',s:'',c:'',l:''};
   if(QUOTE[e.id]||!TEXTS[e.text]||e.themes.some(t=>!THEMES[t])) throw Error('Quote bank entry: '+l); BANK.push(e); QUOTE[e.id]=e; }
  else { const k=l[0]; if(l[1]!==' '||!'tpmzscl'.includes(k)||e[k]) throw Error('Quote bank line: '+l); e[k]=l.slice(2); }
 }
 for(const x of BANK){ if(!x.t||!x.p||!x.m||!/\*\*/.test(x.t)||TEXTS[x.text].book&&!(x.s&&x.c&&x.z&&(x.l||x.text!=='mice'))) throw Error('Quote bank part missing: '+x.id); x.plain=x.t.replace(/\*\*/g,''); x.chars=x.c?x.c.split(','):[]; }
}
