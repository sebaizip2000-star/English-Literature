// The 4ET1 specification for the parts written so far, reworded. U = unseen poetry, P = the poetry anthology (both Paper 1).
// Pearson does not number these points, so the numbers and letters are ours. R = Of Mice and Men (the ranch), I = An Inspector Calls, M = Macbeth.
const poemPts=(n)=>[['P'+n+'a','What happens, who is speaking and what the poem means'],['P'+n+'b','The language and images, and their effect on the reader'],['P'+n+'c','The form and structure, and why the poet chose them'],['P'+n+'d','Links and contrasts with other anthology poems']];
const POEMS=[['if','If—','Rudyard Kipling'],['prayer','Prayer Before Birth','Louis MacNeice'],['blessing','Blessing','Imtiaz Dharker'],['tongue','Search For My Tongue','Sujata Bhatt'],['half-past','Half-past Two','U A Fanthorpe'],['piano','Piano','D H Lawrence'],['hide','Hide and Seek','Vernon Scannell'],['sonnet','Sonnet 116','William Shakespeare'],['belle','La Belle Dame sans Merci','John Keats'],['thirty-nine','Poem at Thirty-Nine','Alice Walker'],['war','War Photographer','Carol Ann Duffy'],['tyger','The Tyger','William Blake'],['duchess','My Last Duchess','Robert Browning'],['half-caste','Half-caste','John Agard'],['gentle','Do not go gentle into that good night','Dylan Thomas'],['remember','Remember','Christina Rossetti']];
const SPEC = [
 {n:1, key:'unseen', name:'Unseen poetry', full:'Unseen poetry, 20 marks', paper:'Paper 1, Section A', subs:[
  {id:'reading', sym:'U1', name:'Reading a new poem', pts:[
   ['U1a','Work out what an unfamiliar poem is about, who speaks and how the mood changes'],
   ['U1b','Choose evidence from the whole poem']]},
  {id:'language', sym:'U2', name:'Language and imagery', pts:[
   ['U2a','How word choice, imagery and sound create effects'],
   ['U2b','Use literary terms accurately, always with their effect']]},
  {id:'form', sym:'U3', name:'Form and structure', pts:[
   ['U3a','How stanzas, line length, rhyme and rhythm create effects'],
   ['U3b','How a poem is ordered: openings, turning points and endings']]},
  {id:'answer', sym:'U4', name:'Writing the 20 mark answer', pts:[
   ['U4a','Write a focused answer that analyses language, form and structure together'],
   ['U4b','Plan and time the answer']]}]},
 {n:2, key:'anthology', name:'Poetry anthology', full:'The 16 anthology poems, 30 marks', paper:'Paper 1, Section B', subs:[
  ...POEMS.map(([id,name],i)=>({id, sym:'P'+(i+1), name, pts:poemPts(i+1)})),
  {id:'comparing', sym:'P17', name:'Comparing two poems', pts:[
   ['P17a','Compare how two poets present an idea, using language, form and structure'],
   ['P17b','Choose the best second poem for the question']]}]},
 {n:5, key:'macbeth', name:'Macbeth', full:'Macbeth, 30 marks', paper:'Paper 2, Section B', subs:[
  {id:'mac-story', text:'macbeth', sym:'M1', name:'The story and Shakespeare’s world', pts:[
   ['M1a','The main events in order, and what each one changes'],
   ['M1b','The context: James I, the Divine Right of Kings, witchcraft, and men and women'],
   ['M1c','How the play works as a tragedy on stage']]},
  {id:'mac-macbeth', text:'macbeth', sym:'M2', name:'Macbeth', pts:[
   ['M2a','What Macbeth is like and how he changes'],
   ['M2b','Who or what is to blame for his fall']]},
  {id:'mac-lady', text:'macbeth', sym:'M3', name:'Lady Macbeth and the marriage', pts:[
   ['M3a','What Lady Macbeth is like and how she changes'],
   ['M3b','The relationship between Macbeth and Lady Macbeth'],
   ['M3c','Ideas about men, women and courage']]},
  {id:'mac-witches', text:'macbeth', sym:'M4', name:'The Witches, fate and the supernatural', pts:[
   ['M4a','What the Witches say, and how it comes true'],
   ['M4b','Fate against free choice, and the other supernatural events']]},
  {id:'mac-good', text:'macbeth', sym:'M5', name:'Banquo, Duncan, Macduff and Malcolm', pts:[
   ['M5a','Banquo as a contrast to Macbeth'],
   ['M5b','Macduff and his family'],
   ['M5c','Duncan and Malcolm as kings']]},
  {id:'mac-ambition', text:'macbeth', sym:'M6', name:'Ambition and power', pts:[
   ['M6a','How ambition is presented and what it costs'],
   ['M6b','Good and bad uses of power']]},
  {id:'mac-guilt', text:'macbeth', sym:'M7', name:'Guilt, conscience and madness', pts:[
   ['M7a','How guilt affects Macbeth and Lady Macbeth in opposite ways'],
   ['M7b','Blood, sleep and visions as signs of guilt']]},
  {id:'mac-order', text:'macbeth', sym:'M8', name:'Violence, loyalty and order', pts:[
   ['M8a','Violence and cruelty, and how they grow'],
   ['M8b','Loyalty and betrayal'],
   ['M8c','How order is broken and restored']]},
  {id:'mac-looks', text:'macbeth', sym:'M9', name:'Appearance, contrasts and symbols', pts:[
   ['M9a','Appearance against reality'],
   ['M9b','Contrasts and symbols: light, dark, blood, sleep and weather']]}]}
];
