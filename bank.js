// The quote bank: everything in the pop-up window, the quote cards in the notes, Quick learn and the quote gym.
// "= id | poem or text | where | themes", then "t the exact words" (bold = the part to remember; " / " = a line break),
// "p the point it proves", "m method: effect" (for Of Mice and Men, m is the context, because that is what earns the marks), "z word: why it is worth zooming in on" (optional).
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
m Contrasting images: a harmless flower and a deadly snake.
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
m Adjective from another soldier: we hear his good reputation before we meet him, so his fall is greater.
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
m Manipulation through short, simple words: she links being a man with being willing to kill.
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
m Metal imagery: gold suggests royalty and great worth.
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
m Contrast with Lady Macbeth’s idea of a man: Macduff gives the play a better one.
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
m Contrast between two nouns: the correction is simple, and it is Priestley’s message in one line.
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
m Dismissive phrase and irony: Eva has better morals than the woman judging her.
z sort: Eva is a type, not a person with a name.

= ins-killed* | inspector | Act Three | blame,family,duty
t you **killed her**
s Eric to his mother: he has found out that she turned Eva away
c Eric,Mrs Birling
p Mrs Birling’s cruelty has destroyed her own grandchild.
m Direct accusation in short words: the shy son finally says what nobody else will.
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
m List of three joined by “and”: it sounds like a sermon about hell. An audience in 1945 would think of two world wars.
z anguish: deep mental pain, not only injury.

= ins-shy* | inspector | Act One, stage directions | young,looks
t **half shy**, half assertive
s Priestley: the first description of Eric
c Eric
p Eric is not at ease in his own home.
m Stage direction with a balanced phrase: he is caught between boy and man, and he is hiding something.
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
m Plural name and a huge number: one girl’s story becomes a whole country’s.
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
m Contrast between a private death and a public fuss: his priorities are upside down.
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
m Metaphor that also describes the structure: each act adds another link.
z chain: suggests being trapped as well as being joined.

= ins-sport | inspector | Act Three | klass,men,young
t a **good sport**
s Eric: describing Eva
c Eric,Eva Smith
p Even Eric used Eva without really seeing her as a person.
m Casual slang: the light tone clashes with how badly he treated her.
z sport: something you do for fun.
= mice-loneliest* | mice | Section 1 | lonely,friend
t the **loneliest guys** in the world
s George to Lennie: by the pool, on the first evening
c George
p Ranch workers have no home, no family and nobody who cares about them.
m Migrant workers moved from job to job in the Depression, so friendships rarely lasted.
z loneliest: George says it to show Lennie that they are different, because they have each other.

= mice-fatta* | mice | Sections 1 and 3 | dream,friend
t live off the **fatta the lan’**
s Lennie: joining in with the story of their farm
c Lennie,George
p The dream is about freedom, safety and never being hungry.
m This is their version of the American Dream: own your land and answer to nobody.
z fatta: food matters to people who often go without.

= mice-lookafter* | mice | Section 1 | friend,duty
t you got me to **look after you**
s Lennie to George: he knows this part of the story by heart
c Lennie,George
p Their friendship protects them both from loneliness.
m Most men travelled alone, so other characters find the pair strange or suspicious.
z after: caring for someone is rare in this world.

= mice-paws* | mice | Section 1 | animal
t the way a **bear** drags his **paws**
s Steinbeck: the first description of Lennie walking
c Lennie
p Lennie is strong but does not understand his own strength.
m There was no help for people with learning disabilities. He is safe only while George is there.
z paws: he is compared with animals from the start, which hints at how he will die.

= mice-can* | mice | Section 3 | prej,lonely,blame
t I ought to of **shot that dog** myself
s Candy to George: after Carlson has killed his old dog
c Candy
p Candy feels that he let his only friend down.
m Old and disabled workers had no pension. He fears that he will be got rid of in the same way.
z myself: George remembers this. In the end he does not leave Lennie to strangers.

= mice-somebody* | mice | Section 4 | lonely,prej
t A guy **needs somebody**
s Crooks to Lennie: alone together in the harness room
c Crooks
p Everybody needs company, however proud they seem.
m Segregation kept Crooks out of the bunkhouse because he was Black.
z needs: not wants. Loneliness makes people ill.

= mice-heaven* | mice | Section 4 | dream
t Nobody never **gets to heaven**
s Crooks to Lennie: he does not believe in the farm
c Crooks
p Crooks has seen too many dreams fail.
m Few poor workers ever saved enough to buy land, so the American Dream was mostly out of reach.
z heaven: owning land seems as far away as the next life.

= mice-lonelywife* | mice | Section 5 | lonely,men
t I **get awful lonely**
s Curley’s wife to Lennie: in the barn, shortly before she dies
c Curley’s wife
p She looks for company, not for trouble.
m Women depended on their husbands, and she is the only woman on the ranch.
z awful: she cannot hide it any longer. “Lonely” is the word that the men use too. She is more like them than they think.

= mice-somethin* | mice | Section 5 | dream,men
t I coulda made **somethin’ of myself**
s Curley’s wife to Lennie: telling him about her chance to be in films
c Curley’s wife
p She had a dream too, and she feels that her life has been wasted.
m Hollywood offered an escape, but most young women had few choices except marriage.
z coulda: it is already in the past.

= mice-prince* | mice | Section 2 | power,friend
t the **prince of the ranch**
s Steinbeck: Slim comes into the bunkhouse
c Slim
p Slim is wise, fair and respected by everyone.
m He is skilled, so his job is safe. This was unusual when so many people were out of work.
z prince: he is born to lead. The boss owns the ranch, but Slim rules it.

= mice-scared* | mice | Section 2 | lonely,friend
t **scared** of each other
s Slim to George: wondering why men do not travel together
c Slim,George
p Fear and mistrust keep people alone.
m When there were too few jobs, every other worker was a rival.
z scared: these are tough men, so the word is a surprise.

= mice-hadda* | mice | Section 6, the last page | duty,friend,death
t You **hadda**, George
s Slim to George: after George has shot Lennie
c Slim,George
p George’s choice was cruel and kind at the same time.
m Lennie would have faced a lynch mob, or been locked up. There was no fair trial or care waiting for him.
z hadda: Slim says that there was no choice, but George still has to live with it.

= mice-terrier | mice | Section 3 | violence,animal
t like a **terrier**
s Steinbeck: Curley looking for somebody to fight
c Curley
p Curley is small, aggressive and always looking for trouble.
m The boss’s son can hit workers without losing his place, and they would lose theirs.
z terrier: a little dog that picks fights to look big.

= mice-aloof | mice | Section 4 | prej,lonely
t a **proud, aloof** man
s Steinbeck: describing Crooks
c Crooks
p Crooks keeps his distance to protect himself.
m He lives with racism every day, so he tries to keep people out before they can hurt him.
z proud: he owns books, including a law book. He knows his rights, but he cannot use them.

= mice-tree | mice | Section 4 | prej,power,violence
t **strung up** on a tree
s Curley’s wife to Crooks: threatening him
c Curley’s wife,Crooks
p Even a powerless white woman has power over a Black man.
m Lynching was a real danger. Her word would be believed and his would not.
z strung: such a casual word for murder.

= mice-bad | mice | Section 5 | violence,blame
t I done **another bad thing**
s Lennie, alone: he realises what he has done to Curley’s wife
c Lennie
p Lennie knows that he has done wrong, but does not really understand it.
m The law and the ranch would treat him as a murderer, not as someone who needed care.
z another: he counts it with the puppy. He has no word for murder. He speaks like a child who has broken something.

= mice-eatin | mice | last line | lonely,friend
t **eatin’ them two** guys
s Carlson: watching Slim and George walk away
c Carlson
p Most people in this world cannot understand friendship.
m Hard, lonely lives have taught men like Carlson not to feel.
z them two: he cannot see why anyone would grieve, so the novel ends without comfort.
`;
const TEXTS=Object.fromEntries(POEMS.map(([id,n,by])=>[id,{name:n,by,group:'Poetry anthology'}]));
const BOOKS={mice:['Of Mice and Men','John Steinbeck'],inspector:['An Inspector Calls','J B Priestley'],macbeth:['Macbeth','William Shakespeare']};
for(const [id,[n,by]] of Object.entries(BOOKS)) TEXTS[id]={name:n,by,group:'Books and plays',book:true};
const BANK=[], QUOTE={};
{
 let e=null; for(const l of BANKTEXT.split('\n').map(x=>x.trim()).filter(Boolean)){
  if(l.startsWith('= ')){ const c=l.slice(2).split(' | '); if(c.length!==4) throw Error('Quote bank: '+l); const core=c[0].endsWith('*');
   e={id:c[0].replace('*',''),core,text:c[1],where:c[2],themes:c[3].split(','),t:'',p:'',m:'',z:'',s:'',c:''};
   if(QUOTE[e.id]||!TEXTS[e.text]||e.themes.some(t=>!THEMES[t])) throw Error('Quote bank entry: '+l); BANK.push(e); QUOTE[e.id]=e; }
  else { const k=l[0]; if(l[1]!==' '||!'tpmzsc'.includes(k)||e[k]) throw Error('Quote bank line: '+l); e[k]=l.slice(2); }
 }
 for(const x of BANK){ if(!x.t||!x.p||!x.m||!/\*\*/.test(x.t)||TEXTS[x.text].book&&!(x.s&&x.c&&x.z)) throw Error('Quote bank part missing: '+x.id); x.plain=x.t.replace(/\*\*/g,''); x.chars=x.c?x.c.split(','):[]; }
}
