/* Content of the website. To add a paper, talk, award, article or country, add one entry to the matching list.
   Rule: only published papers and conference talks appear here, never manuscripts under review. */

/* Set to true once the PDFs are uploaded. File names: Haertel_year_journal_short-title.pdf */
const PDF_READY = true;

const ME = "Härtel, T. M.";

/* Research lines: n = numeral in the lens model */
const LINES = {
  cues: { n: "I", name: "Cues" },
  judge: { n: "II", name: "Judgments" },
  conseq: { n: "III", name: "Consequences" },
  work: { n: "", name: "New work and AI" }
};

/* Journal articles, newest issue first.
   q = question, s = study, r = result, p = in practice. Every sentence is based on the paper itself. */
const PAPERS = [
  {
    id: "tasks", y: 2026, au: "Härtel, T. M.",
    t: "From tasks to traits: Can LLMs infer personality from brief assessment center behavior?",
    j: "International Journal of Selection and Assessment", ab: "IJSA", vol: "34(3), e70074",
    doi: "10.1111/ijsa.70074", osf: "https://osf.io/c3x8z/", oa: true, pdf: "Haertel_2026_IJSA_From-tasks-to-traits.pdf", l: ["judge"], ic: "group", cover: "From tasks to traits",
    q: "Can AI read personality from a short assessment center exercise?",
    s: "363 people took part in online group discussions. Software transcribed them, and Google’s Gemini rated personality and intelligence from the transcripts. Trained raters judged 100 of the transcripts as well.",
    r: "The AI ratings showed modest links with the test results for all traits except conscientiousness, clearest for openness and intelligence. For most traits, they were at least as close to the tests as the judgments of the trained raters.",
    p: "The AI ratings are not ready as a stand-alone basis for selection. They blurred different traits, were less accurate for women on some traits and depended on audio quality and on how much people said. They may become one low-cost source among several."
  },
  {
    id: "blink", y: 2026, au: "Härtel, T. M.",
    t: "In the blink of an AI: Exploring large language models’ capability to infer traits from LinkedIn",
    j: "Journal of Business and Psychology", ab: "JBP", vol: "41, 47–69",
    doi: "10.1007/s10869-025-10087-8", osf: "https://osf.io/v7yjx/", oa: true, pdf: "Haertel_2026_JBP_In-the-blink-of-an-AI.pdf", l: ["judge"], ic: "eye", cover: "In the blink of an AI",
    q: "Can recruiters rely on Microsoft Copilot to judge personality from LinkedIn?",
    s: "Copilot rated the personality and intelligence of 406 LinkedIn users from their profiles, twice for each person. The ratings were compared with test results.",
    r: "For intelligence, openness and extraversion, Copilot’s ratings were linked to the test results, though only weakly. It read some informative cues with a certain sensitivity and consistency. For the other traits there was no such link, and its two ratings often differed. Copilot also blurred different traits, was mostly too positive and favored older people on several traits without a basis in the tests.",
    p: "Do not use such ratings in hiring, at least for now. Validated personality tests are fair, inexpensive and easy to administer."
  },
  {
    id: "pixels", y: 2025, au: "Härtel, T. M., & Hoch, F.",
    t: "From pixels to personality: Trait expression and impression formation based on contextual virtual meeting cues",
    j: "Journal of Occupational and Organizational Psychology", ab: "JOOP", vol: "98(4), e70074",
    doi: "10.1111/joop.70074", osf: "https://osf.io/r8nt4/", oa: true, pdf: "Haertel_2025_JOOP_From-pixels-to-personality.pdf", l: ["cues"], ic: "call", cover: "From pixels to personality",
    q: "What does a video-call background reveal, and does it shape first impressions?",
    s: "362 people solved group tasks on Zoom from their own setups. Raters coded 26 features such as books, lighting and position in the frame. These were compared with test results and with the impressions of the other group members.",
    r: "Some features were informative, for example visible books pointed to openness and intelligence. But the links were weaker than popular advice suggests, and others used such features only sporadically when forming an impression. People who were well lit, with both shoulders in the frame, appeared more competent.",
    p: "Do not judge people by their background. In your own calls, make sure others can see and hear you well, then focus on the content."
  },
  {
    id: "pathways", y: 2025, au: "Härtel, T. M., Hoch, F., & Back, M. D.",
    t: "Differential behavioral pathways linking personality to leadership emergence and effectiveness in groups",
    j: "Personality and Social Psychology Bulletin", ab: "PSPB", vol: "51(11), 2166–2182",
    doi: "10.1177/01461672241246388", osf: "https://osf.io/6s9uf/", oa: true, pdf: "Haertel_2025_PSPB_Differential-behavioral-pathways.pdf", l: ["conseq"], ic: "podium", cover: "Who rises, who leads well",
    q: "Is the person who is seen as a leader also the one who leads well?",
    s: "364 people took turns leading small online groups through short tasks. Raters coded their behavior on video, and group members rated each other.",
    r: "Not necessarily. Extraverted people were seen as leaders because they came across as assertive. Agreeable and emotionally stable people were rated as more effective because they came across as trustworthy and calm, but this hardly helped them to be seen as leaders.",
    p: "When you select leaders, do not let an assertive first impression decide alone. Design the selection so that trustworthiness and calm count, too."
  },
  {
    id: "facevalue", y: 2025, au: "Härtel, T. M.",
    t: "(Don’t) take me at face value: Decoding personality signals in LinkedIn profile pictures",
    j: "Personality and Individual Differences", ab: "PAID", vol: "246, 113297",
    doi: "10.1016/j.paid.2025.113297", osf: "https://osf.io/nmz45/", oa: true, pdf: "Haertel_2025_PAID_Take-me-at-face-value.pdf", l: ["cues"], ic: "photo", cover: "(Don’t) take me at face value",
    q: "What does a profile photo reveal about personality?",
    s: "381 LinkedIn users completed a personality questionnaire. Their profile photos were coded for 21 features such as background, clothing and facial expression.",
    r: "Some features were informative. Agreeable people smiled more and looked into the camera, open people more often showed leisure or nature settings. Formal clothing said nothing about conscientiousness. Overall, photos revealed very little.",
    p: "Do not read personality into photos. Organizations can ask for applications without them, so that recruiters focus on more valid information."
  },
  {
    id: "remote", y: 2025, au: "Hüttemann, D.*, Härtel, T. M.*, & Müller, J.", shared: true,
    t: "Examining the extended full-range leadership model and leadership effectiveness in remote work contexts: The moderating role of VUCA environments",
    j: "Leadership & Organization Development Journal", ab: "LODJ", vol: "46(1), 1–22",
    doi: "10.1108/LODJ-07-2024-0475", osf: "https://osf.io/3jynw/", oa: false, l: ["work"], ic: "compass", cover: "Leading remote teams",
    q: "What makes leadership effective when teams work remotely?",
    s: "529 employees who work remotely described their leaders’ behavior, rated how effective these leaders are and judged how volatile and uncertain their organization’s environment is.",
    r: "Leaders were rated as more effective when they watched the organization’s environment, removed obstacles and gave feedback on performance. This mattered in addition to inspiring and rewarding people, and even more so in uncertain environments.",
    p: "Train leaders in these behaviors and include them in 360-degree feedback. In uncertain times, leaders seem to show them less, although they matter more."
  },
  {
    id: "linkedin", y: 2024, au: "Härtel, T. M., Schuler, B. A., & Back, M. D.",
    t: "‘LinkedIn, LinkedIn on the screen, who is the greatest and smartest ever seen?’: A machine learning approach using valid LinkedIn cues to predict narcissism and intelligence",
    j: "Journal of Occupational and Organizational Psychology", ab: "JOOP", vol: "97(4), 1572–1602",
    doi: "10.1111/joop.12531", osf: "https://osf.io/4ruqj/", oa: true, pdf: "Haertel_2024_JOOP_LinkedIn-on-the-screen.pdf", l: ["cues", "judge"], ic: "profile", cover: "LinkedIn, LinkedIn on the screen",
    q: "Do LinkedIn profiles reveal narcissism and intelligence?",
    s: "406 LinkedIn users completed a narcissism questionnaire and intelligence tests. A machine learning model used 64 coded profile features to predict the results.",
    r: "Yes, to some extent. A background picture and less smiling pointed to narcissism, many listed accomplishments to intelligence. By using such features consistently, the model reached an accuracy at the upper end of what earlier studies found for recruiters.",
    p: "Recruiters can be trained to look at the features that matter. Automated assessments are not ready for selection yet, because fairness and the link to job performance still need to be tested."
  },
  {
    id: "resume", y: 2024, au: "Härtel, T. M., Breil, S. M., Grunenberg, E., & Back, M. D.",
    t: "Relationships between resumé cues and applicants’ personality",
    j: "Applied Psychology", ab: "APPS", vol: "73(4), 1728–1771",
    doi: "10.1111/apps.12522", osf: "https://osf.io/ux54z/", oa: true, pdf: "Haertel_2024_APPS_Resume-cues-and-personality.pdf", l: ["cues"], ic: "resume", cover: "Resumé cues and personality",
    q: "What does a resumé reveal about personality?",
    s: "141 business students applied for a fictional position and completed personality questionnaires. Raters coded their resumés, and 70 features were analyzed.",
    r: "Some features were informative. Better grades and more internships pointed to conscientiousness, creative hobbies to openness, jobs at top-tier consultancies or auditing firms to narcissism. But most of the 70 features said nothing about personality.",
    p: "Use impressions from resumés at most for a first screening of very large applicant pools. For selection, rely on established tools such as personality tests."
  },
  {
    id: "telework", y: 2023, au: "Härtel, T. M., Hüttemann, D., & Müller, J.",
    t: "Associations between the implementation of telework strategies and job performance: Moderating influences of boundary management preferences and telework experience",
    j: "Frontiers in Psychology", ab: "Frontiers", vol: "14, 1099138",
    doi: "10.3389/fpsyg.2023.1099138", osf: "https://osf.io/gqpdf/", oa: true, pdf: "Haertel_2023_Frontiers_Telework-strategies.pdf", l: ["work"], ic: "home", cover: "Telework strategies",
    q: "Which strategies help people perform well when they work from home?",
    s: "548 teleworkers reported which of 85 strategies they use, how well they perform and how strictly they like to separate work and private life.",
    r: "Performance was most closely linked to a focused work attitude, for example setting goals, and to staying in touch with colleagues. Strategies that separate work from private life, often recommended as best practice, mattered less.",
    p: "Start with goals, focus and contact, then tailor the advice. People who like clear boundaries benefit from sticking to agreed hours. Beginners need structure, experienced teleworkers flexibility."
  },
  {
    id: "narcissism", y: 2023, au: "Härtel, T. M., Leckelt, M., Grosz, M. P., Küfner, A. C. P., Geukes, K., & Back, M. D.",
    t: "Pathways from narcissism to leadership emergence in social groups",
    j: "European Journal of Personality", ab: "EJP", vol: "37(1), 72–94",
    doi: "10.1177/08902070211046266", osf: "https://osf.io/4hpuf/", oa: true, pdf: "Haertel_2023_EJP_Pathways-from-narcissism.pdf", l: ["conseq"], ic: "mirror", cover: "Narcissism and leadership",
    q: "Why do narcissists so often become leaders?",
    s: "311 people solved a task in small groups. Raters coded their behavior on video, and group members rated each other.",
    r: "The self-confident side of narcissism helps. These people act dominantly and expressively, appear assertive and are therefore seen as leaders. The hostile side of narcissism does not help.",
    p: "Being seen as a leader is not the same as leading well. When you fill leadership roles, look beyond assertiveness to qualities that matter for effectiveness, such as trustworthiness."
  }
];

/* Talks without a published paper yet. Their summaries appear with the talks, not under publications. */
const CONFERENCE = [
  {
    id: "jobads", y: 2026, au: "Härtel, T. M., & Langenberg, A.",
    t: "Shall I A(I)pply to this job ad? Effects of ad content, AI disclosure, and AI attitudes",
    ab: "AOM", l: ["work"], ic: "ad", cover: "Shall I A(I)pply?",
  },
  {
    id: "interviews", y: 2026, au: "Härtel, T. M., & Schmidt, T.",
    t: "No more “tell me about yourself”: Generative AI for scaling structured job interview guides",
    ab: "AOM", l: ["work"], ic: "chat", cover: "No more “tell me about yourself”",
  }
];

const DISSERTATION = { y: 2023, t: "Predicting personality and mapping its impacts in rapidly evolving business environments: A behavioral process perspective", o: "Doctoral dissertation, Osnabrück University", u: "https://doi.org/10.48693/433" };

/* Popular science. mast = name on the cover, d = issue or note, by = author, c = cover colour, ic = motif */
const OWN = [
  { y: 2026, mast: "Brunswik Society", o: "The Brunswik Society Newsletter", d: "41, 26–29", t: "Your Zoom background is not your new suit: Trait expression and impression formation in virtual meetings", lang: "English", c: "cues", ic: "call", u: "https://brunswiksociety.org/wp-content/uploads/2026/12/2026-Brunswik-Society-Newsletter-4.pdf" },
  { y: 2025, mast: "In-Mind", o: "The Inquisitive Mind", t: "Resumé under the X-ray: What a CV really reveals about personality", lang: "English", c: "judge", ic: "resume", u: "https://www.in-mind.org/blog/post/resume-under-the-x-ray-what-a-cv-really-reveals-about-personality" },
  { y: 2025, mast: "In-Mind", o: "The Inquisitive Mind Germany", t: "Lebenslauf im Röntgenblick: Was ein CV wirklich über die Persönlichkeit verrät", lang: "German", c: "conseq", ic: "resume", u: "https://de.in-mind.org/blog/post/lebenslauf-im-roentgenblick-was-ein-cv-wirklich-ueber-die-persoenlichkeit-verraet" },
  { y: 2024, mast: "Brunswik Society", o: "The Brunswik Society Newsletter", d: "39, 33–36", t: "From bullet points to personality insights: What’s hiding in your resumé?", lang: "English", c: "work", ic: "resume", u: "https://brunswiksociety.org/wp-content/uploads/2024/12/2024-Brunswik-Society-Newsletter.pdf" }
];

const MEDIA = [
  { y: 2026, mast: "Wirtschafts\u00adWoche", o: "WirtschaftsWoche", by: "D. Reintjes", t: "Alles Narzissten! So denkt eine KI über unsere LinkedIn-Profile", lang: "German", c: "judge", ic: "eye", u: "https://www.wiwo.de/erfolg/management/alles-narzissten-so-denkt-eine-ki-ueber-unsere-linkedin-profile/100212462.html" },
  { y: 2026, mast: "Leading Talent Acquisi\u00adtion", o: "Leading Talent Acquisition", by: "M. Fischer", t: "KI bewertet Kandidaten in Sekunden – aber wie gut ist dieses Urteil wirklich?", lang: "German", c: "work", ic: "eye", u: "https://www.talentacquisitionleader.com/post/ki-bewertet-kandidaten-in-sekunden-aber-wie-gut-ist-dieses-urteil-wirklich" },
  { y: 2026, mast: "Michaels Gedanken", o: "Michaels Gedanken", by: "M. Rueetschli", t: "Digitaler Narzissmus auf LinkedIn: Was deine Selbstdarstellung wirklich über dich verrät", lang: "German", c: "conseq", ic: "mirror", u: "https://www.rueetschli.net/p/digitaler-narzissmus-auf-linkedin" },
  { y: 2025, mast: "Psychology Today", o: "Psychology Today", by: "S. K. Whitbourne", t: "The one-two personality punch to get ahead", lang: "English", c: "cues", ic: "podium", u: "https://www.psychologytoday.com/us/blog/fulfillment-at-any-age/202512/the-one-two-personality-punch-to-get-ahead" },
  { y: 2025, mast: "Spektrum der Wissen\u00adschaft", o: "Spektrum der Wissenschaft", by: "C. Gelitz", t: "Was Fotos auf LinkedIn aussagen", lang: "German", c: "conseq", ic: "photo", u: "https://www.spektrum.de/news/was-profilbildern-auf-linkedin-verraten/2284144" },
  { y: 2025, mast: "FOCUS online", o: "FOCUS online", d: "reprint of the Spektrum article", t: "Was Ihr Profilbild auf LinkedIn über Ihre Persönlichkeit verrät", lang: "German", c: "judge", ic: "photo", u: "https://www.focus.de/finanzen/was-ihr-profilbild-auf-linkedin-ueber-ihre-persoenlichkeit-verraet_6ebe3b9d-7b8b-4db6-aeaf-e71b425f3d45.html" },
  { y: 2025, mast: "CHIP", o: "CHIP", t: "Profilbilder bei LinkedIn: Das sagen sie über die Persönlichkeit aus", lang: "German", c: "work", ic: "photo", u: "https://www.chip.de/news/wifi-dsl-internet/profilbilder-bei-linkedin-das-sagen-sie-ueber-die-persoenlichkeit-aus_f6d4cede-4c81-4cb1-a03a-2f8aa82257cb.html" },
  { y: 2025, mast: "Galaxus Magazin", o: "Galaxus Magazin", d: "reprint of the Spektrum article", t: "Was Fotos auf LinkedIn aussagen", lang: "German, English and French", c: "cues", ic: "photo", u: "https://www.galaxus.ch/de/page/was-fotos-auf-linkedin-aussagen-39353" },
  { y: 2025, mast: "Psychology Times", o: "Psychology Times", by: "S. D. Yeğencik", t: "The reflection of personality patterns on LinkedIn profiles", lang: "English", c: "work", ic: "profile", u: "https://psychologytimes.co.uk/the-reflection-of-personality-patterns-on-linkedin-profiles/" },
  { y: 2025, mast: "Medium", o: "Medium", by: "L. Elliott", t: "Is your LinkedIn profile making you look like a narcissist?", lang: "English", c: "judge", ic: "mirror", u: "https://medium.com/@truthlieswork/is-your-linkedin-profile-making-you-look-like-a-narcissist-a7af097df3df" },
  { y: 2025, mast: "Psicología al Día", o: "Psicología al Día", t: "La IA es sorprendentemente buena para predecir el narcisismo basándose en los perfiles de LinkedIn", lang: "Spanish", c: "conseq", ic: "eye", u: "https://psicologiaaldia.com.mx/redes-sociales/la-ia-es-sorprendentemente-buena-para-predecir-el-narcisismo-basandose-en-los-perfiles-de-linkedin/" },
  { y: 2024, mast: "PsyPost", o: "PsyPost", by: "E. W. Dolan", t: "AI is surprisingly good at predicting narcissism based on LinkedIn profiles", lang: "English", c: "cues", ic: "profile", u: "https://www.psypost.org/ai-is-surprisingly-good-at-predicting-narcissism-based-on-linkedin-profiles/" },
  { y: 2024, mast: "Psychology Today", o: "Psychology Today", by: "J. Breeden", t: "LinkedIn profiles may indicate narcissistic traits", lang: "English", c: "judge", ic: "profile", u: "https://www.psychologytoday.com/intl/blog/detoxing-management/202407/linkedin-profiles-may-indicate-narcissistic-traits" },
  { y: 2024, mast: "Explora\u00adtions in Personality", o: "Explorations in Personality", by: "W. K. Campbell", t: "Personality profiling on LinkedIn", lang: "English", c: "work", ic: "profile", u: "https://wkeithcampbell.substack.com/p/personality-profiling-on-linkedin" },
  { y: 2024, mast: "Doctissimo", o: "Doctissimo", by: "F. Laquaye", t: "Vos collègues sont-ils narcissiques ? Voici ce que leur profil LinkedIn peut vous révéler", lang: "French", c: "conseq", ic: "mirror", u: "https://www.doctissimo.fr/psychologie/vos-collegues-sont-ils-narcissiques-voici-ce-que-leur-profil-linkedin-peut-vous-reveler/3faea4_ar.html" },
  { y: 2024, mast: "Business Mind", o: "Business Mind", by: "V. Warnock", t: "Decoding personality traits from LinkedIn profiles: The power of AI in predicting narcissism and intelligence", lang: "English", c: "cues", ic: "eye", u: "https://businessmind.ink/2025/03/decoding-personality-traits-from-linkedin-profiles-the-power-of-ai-in-predicting-narcissism-and-intelligence/" },
  { y: 2022, mast: "Gehirn & Geist", o: "Gehirn & Geist", d: "9, 12–18", by: "C. Hartmann", t: "Unsere dunkle Seite: Warum wir alle ein wenig narzisstisch und machthungrig sind", lang: "German", c: "judge", ic: "mirror", u: "https://www.spektrum.de/inhaltsverzeichnis/unsere-dunkle-seite-gehirn-und-geist-9-2022/1939057" }
];

/* Lens model on the home page. refs = ids of the papers behind a statement */
const LENS = {
  cues: [
    { id: "resume", ic: "resume", label: "Resumé", refs: ["resume"], f: "Better grades and more internships point to conscientiousness, creative hobbies to openness, jobs at top-tier consultancies to narcissism. Most other details, spelling mistakes included, say nothing about personality." },
    { id: "photo", ic: "photo", label: "Application photo", refs: ["facevalue"], f: "Agreeable people smile more, open people more often choose a leisure or nature setting. Overall, a photo reveals very little." },
    { id: "profile", ic: "profile", label: "LinkedIn profile", refs: ["linkedin", "blink"], f: "A background picture and less smiling point to narcissism, many listed accomplishments to intelligence. A machine learning model can use such cues well. Microsoft Copilot reads them with some sensitivity and consistency, but also makes mistakes." },
    { id: "call", ic: "call", label: "Video call", refs: ["pixels"], f: "Books in the background point to openness and intelligence. But the links are weaker than popular advice suggests, and others use the background only sporadically when forming an impression." },
    { id: "center", ic: "group", label: "Assessment center", refs: ["tasks"], f: "From the transcript of one group discussion, AI could infer personality to a modest degree. For most traits, it came at least as close to the test results as trained raters." }
  ],
  nodes: {
    person: { t: "Personality", f: "Nobody can see personality directly. We measure it with established tests and compare the results with what others conclude from the cues." },
    judge: { t: "Judgment", f: "Recruiters, colleagues, algorithms and chatbots only see the cues. Their judgment can only be accurate if the cues are informative and if they use them well." },
    decide: { t: "Decision", refs: ["pathways", "narcissism"], f: "Judgments have consequences. In groups, assertive people are seen as leaders. Trustworthy and calm people are rated as more effective, but this hardly helps them to get the position." }
  },
  /* f = what I study, r = what we found, short = label in the diagram */
  stages: {
    s1: { n: "I", name: "Cues", q: "What do cues reveal about a person?", short: ["What do cues", "reveal?"], href: "#research-cues",
      f: "I compare what recruiters see, from resumés to video calls, with the results of personality and intelligence tests.",
      r: "Each medium contains some informative cues, but the links are small and many cues say nothing about personality. Spelling and grammar mistakes on a resumé, for example, reveal nothing about conscientiousness, although many recruiters believe they do." },
    s2: { n: "II", name: "Judgments", q: "How accurately do humans and AI read them?", short: ["How accurately", "are they read?"], href: "#research-judgments",
      f: "I test how well people, algorithms and chatbots read these cues, and compare their judgments with personality and intelligence tests.",
      r: "A transparent algorithm that uses informative cues can keep up with recruiters. Chatbots read cues with some sensitivity and consistency. But just like humans, they also make mistakes, for example when they rely on cues that say nothing about personality. This needs more research before anyone uses them in hiring." },
    s3: { n: "III", name: "Consequences", q: "What follows from the judgment?", short: ["What", "follows?"], href: "#research-consequences",
      f: "I study who is seen as a leader, who leads well and why these are not always the same people.",
      r: "Groups see assertive people as leaders. Leading well depends more on trustworthiness and calm, but these hardly help anyone to rise. Good leaders can therefore be overlooked." }
  }
};

/* Research page, cues: one row for each medium. n = share of informative cues, yes = informative cues, no = common assumption that misleads.
   The drawing with the same id is in scenes.js. */
const CUES = [
  { id: "resume", name: "Resumé", n: "16 of 70 cues informative",
    yes: "Better grades and more internships point to conscientiousness, creative hobbies to openness, jobs at top-tier consultancies to narcissism.",
    no: "Recruiters see spelling and grammar mistakes as the clearest sign of low conscientiousness. The two were unrelated." },
  { id: "photo", name: "Application photo", n: "9 of 21 cues informative",
    yes: "Smiling and eye contact point to agreeableness, a leisure or nature setting to openness.",
    no: "Recruiters look for formal clothes as a sign of professionalism. They said nothing about conscientiousness." },
  { id: "profile", name: "LinkedIn profile", n: "10 of 48 cues informative for narcissism, 15 of 39 for intelligence",
    yes: "A background picture and public speaking skills point to narcissism, many listed accomplishments to intelligence.",
    no: "Recruiters read many followers as self-promotion. The number said nothing about narcissism." },
  { id: "call", name: "Video call", n: "14 of 26 cues informative",
    yes: "Books in the background point to openness and intelligence, photos to agreeableness.",
    no: "A messy background counts as a sign of poor organization. It said nothing about conscientiousness, only about openness." }
];

/* New work and AI: four stages of working life, two developments that change them.
   cat = stage on the home page (the drawing with the same id is in scenes.js), label = heading on the research page,
   t and f = question and short answer, long = text on the research page. A new study on one of the stages goes into refs. */
const SHIFTS = [
  { id: "ai", st: "AI in recruitment" },
  { id: "remote", st: "Remote work" }
];
const TOPICS = [
  { id: "ads", by: "ai", cat: "Attract", label: "Job ads with AI", refs: ["jobads"], t: "Do job ads get better when AI optimizes them?",
    f: "Not automatically. It depends on the strategy. Emphasizing financial benefits or the fit between person and job works well, humor backfires.",
    long: "We let ChatGPT rewrite the job ad of a multinational organization with six common strategies. AI did not improve the ad by itself. Emphasizing financial benefits or the fit between person and job worked best, and humor backfired. Telling people that AI was involved made no difference." },
  { id: "interviews", by: "ai", cat: "Select", label: "Interviews with AI", refs: ["interviews"], t: "Can AI help build structured job interviews?",
    f: "Yes. Experts rated interview questions written by AI higher than commonly used ones, even when they were skeptical of AI.",
    long: "Structured interviews are among the most valid selection methods, but preparing them takes time and expertise. We tested whether AI can help. ChatGPT agreed with experts on the relevant competencies about as much as the experts agreed with each other, and they rated its questions higher than commonly used ones." },
  { id: "performance", by: "remote", cat: "Perform", label: "Performance at home", refs: ["telework"], t: "Which strategies help people work well from home?",
    f: "Clear goals, focus and contact with colleagues are more closely linked to performance than strict boundaries between work and private life.",
    long: "Popular advice on working from home often recommends separating work and private life. In our study, clear goals, focus and contact with colleagues were more closely linked to performance. What helps also depends on how strictly someone likes to separate the two and on their experience with telework." },
  { id: "leadership", by: "remote", cat: "Lead", label: "Leading remote teams", refs: ["remote"], t: "What makes leadership effective when teams are remote?",
    f: "Leaders are rated as more effective when they watch the organization’s environment, remove obstacles and give feedback, above all in uncertain times.",
    long: "Inspiring and rewarding people is only part of leading a remote team. Leaders were rated as more effective when they also watched the organization’s environment, removed obstacles and gave feedback on performance. In uncertain environments, this mattered even more." }
];

/* Conference talks. by = presenting co-author, if not me. p = published paper, s = paper in CONFERENCE, u = entry in the AOM Proceedings */
const TALKS = [
  { y: 2026, c: "86th Annual Meeting of the Academy of Management (AOM)", city: "Philadelphia", items: [
    { t: "Shall I A(I)pply to this job ad? Effects of ad content, AI disclosure, and AI attitudes", by: "Alina Langenberg", s: "jobads", u: "10.5465/AMPROC.2026.12323abstract" },
    { t: "No more “tell me about yourself”: Generative AI for scaling structured job interview guides", s: "interviews", u: "10.5465/AMPROC.2026.12139abstract" }] },
  { y: 2026, c: "26th Annual Meeting of the European Academy of Management (EURAM)", city: "Kristiansand", items: [
    { t: "Shall I A(I)pply to this job ad? Effects of ad content, AI disclosure, and AI attitudes", by: "Alina Langenberg", s: "jobads", u: "10.5465/AMPROC.2026.12323abstract" },
    { t: "No more “tell me about yourself”: Generative AI for scaling structured job interview guides", by: "Tim Schmidt", s: "interviews", u: "10.5465/AMPROC.2026.12139abstract" }] },
  { y: 2026, c: "10th e-HRM International Conference", city: "Münster", items: [
    { t: "Shall I A(I)pply to this job ad? Effects of ad content, AI disclosure, and AI attitudes", by: "Alina Langenberg", s: "jobads", u: "10.5465/AMPROC.2026.12323abstract" },
    { t: "No more “tell me about yourself”: Generative AI for scaling structured job interview guides", s: "interviews", u: "10.5465/AMPROC.2026.12139abstract" },
    { t: "From tasks to traits: Can LLMs infer personality from brief assessment center behavior?", p: "tasks" }] },
  { y: 2025, c: "85th Annual Meeting of the Academy of Management (AOM)", city: "Copenhagen", items: [
    { t: "(Don’t) take me at face value: Decoding personality signals in LinkedIn profile pictures", p: "facevalue", u: "10.5465/AMPROC.2025.10647abstract" },
    { t: "In the blink of an AI: Large language models can infer traits from LinkedIn", p: "blink", u: "10.5465/AMPROC.2025.12565abstract" }] },
  { y: 2025, c: "25th Annual Meeting of the European Academy of Management (EURAM)", city: "Florence", items: [
    { t: "In the blink of an AI: Large language models can infer traits from LinkedIn", p: "blink" }] },
  { y: 2024, c: "84th Annual Meeting of the Academy of Management (AOM)", city: "Chicago", items: [
    { t: "Trait expression and impression formation based on contextual virtual meeting cues", p: "pixels", u: "10.5465/AMPROC.2024.13968abstract" }] },
  { y: 2024, c: "24th Annual Meeting of the European Academy of Management (EURAM)", city: "Bath", items: [
    { t: "Trait expression and impression formation based on contextual virtual meeting cues", p: "pixels" }] },
  { y: 2023, c: "83rd Annual Meeting of the Academy of Management (AOM)", city: "Boston", items: [
    { t: "Using valid cues to predict narcissism and intelligence from LinkedIn profiles", p: "linkedin", u: "10.5465/AMPROC.2023.12425abstract" },
    { t: "Differential impacts of behavioral pathways linking personality to leadership outcomes", p: "pathways", u: "10.5465/AMPROC.2023.15648abstract" }] },
  { y: 2023, c: "23rd Annual Meeting of the European Academy of Management (EURAM)", city: "Dublin", items: [
    { t: "Differential impacts of behavioral pathways linking personality to leadership outcomes", p: "pathways" }] },
  { y: 2019, c: "15th Conference of the Personality Psychology and Psychological Diagnostics Section, German Psychological Society (DPPD)", city: "Dresden", items: [
    { t: "Narcissists’ pathways to leadership in naturally emerging social groups", p: "narcissism" }] }
];

/* Latitude, longitude, then the place of the name: on wide screens (x, y, anchor) and on small ones (side of the dot) */
const CITIES = {
  Philadelphia: [39.95, -75.17, -16, 19, "end", "right-low"], Boston: [42.36, -71.06, 16, -7, "start", "right"], Chicago: [41.88, -87.63, 16, -7, "start", "above"],
  Dublin: [53.35, -6.26, -13, 18, "end", "left"], Bath: [51.38, -2.36, -10, 19, "end", "left-low"], "Münster": [51.96, 7.63, -4, 30, "end", "below"], Dresden: [51.05, 13.74, 14, 6, "start", "right"],
  Copenhagen: [55.68, 12.57, -7, -18, "start", "right"], Kristiansand: [58.15, 8.0, -16, -1, "end", "left"], Florence: [43.77, 11.26, -13, 6, "end", "right"]
};

/* Awards, newest first. st, a and y (or ys) = text on the stamp, sh = shape (o round, s square, f scalloped) */
const AWARDS = [
  { st: "EURAM", sh: "o", a: "Best Paper Award", y: "2026", t: "Best Paper Award", by: "26th Annual Meeting of the European Academy of Management", d: "Track on AI, big data, algorithmic management and emerging tech in human resource management, employment relations and organizational behaviour, for “Shall I A(I)pply to this job ad?” with Alina Langenberg" },
  { st: "e-HRM", sh: "s", a: "Best Paper Award", y: "2026", t: "Best Paper Award", by: "10th e-HRM International Conference", d: "Sponsored by The International Journal of Human Resource Management, for “Shall I A(I)pply to this job ad?” with Alina Langenberg" },
  { st: "AOM", sh: "f", a: "Best Reviewer Award", y: "2026", t: "Best Reviewer Award", by: "Academy of Management, Organizational Behavior Division", d: "86th Annual Meeting, Philadelphia" },
  { st: "AOM", sh: "f", a: "Best Reviewer Award", y: "2025", t: "Best Reviewer Award", by: "Academy of Management, Organizational Behavior Division", d: "85th Annual Meeting, Copenhagen" },
  { st: "Top 10%", sh: "s", a: "Most viewed paper", ys: "Wiley 2025", y: "2025", t: "Top 10% most viewed paper", by: "Wiley", d: "For the paper on narcissism and intelligence in LinkedIn profiles, with Benedikt Schuler and Mitja Back" },
  { st: "AOM", sh: "f", a: "Best Reviewer Award", y: "2024", t: "Best Reviewer Award", by: "Academy of Management, Organizational Behavior Division", d: "84th Annual Meeting, Chicago" },
  { st: "BPS", sh: "o", a: "Third most viewed", y: "2024", t: "Third most viewed article of the year", by: "Journals of the British Psychological Society", d: "For the paper on narcissism and intelligence in LinkedIn profiles, with Benedikt Schuler and Mitja Back", u: "https://www.bps.org.uk/news/our-most-viewed-journal-articles-2024" },
  { st: "EURAM", sh: "s", a: "Best Paper nominee", y: "2024", t: "Best Paper Award nomination", by: "24th Annual Meeting of the European Academy of Management", d: "Organizational Behavior General track, for “Trait expression and impression formation based on contextual virtual meeting cues” with Felix Hoch" },
  { st: "GFFW", sh: "o", a: "Dissertation award", y: "2024", t: "Dissertation award", by: "Society of Friends and Sponsors of the School of Business and Economics, Osnabrück University", d: "For an outstanding dissertation",
    img: { f: "gffw-2024", w: 1700, h: 980, alt: "Tobias Marc Härtel holding the certificate of the dissertation award, with five other people on stage" } }
];

/* Photos. Files lie in img/ as webp, w and h are their size in pixels, c = caption, s = second line.
   A list can be divided into groups: name = heading, at = conference, city = its city in the list of talks (if the heading differs), photos = the photos */
/* Photos. On the talks: m = place on the map (x, y, width on a stage of 1360 by 790), a = where its thread starts (share of width and height), b = bend of the thread */
const PHOTOS = {
  talks: [
    { f: "aom-2026", city: "Philadelphia", y: 2026, m: [250, 535, 205], a: [0.5, 0], w: 1100, h: 972, c: "The big sign in Philadelphia", s: "AOM 2026", alt: "Tobias Marc Härtel in front of the large AOM 2026 sign at the conference center in Philadelphia" },
    { f: "ehrm-2026-talk", city: "Münster", y: 2026, m: [1118, 60, 181], a: [0, 0.92], b: [1045, 252], w: 1100, h: 1027, c: "AI and personality in assessment centers", s: "e-HRM 2026, Münster", alt: "Tobias Marc Härtel next to the title slide of his talk From tasks to traits" },
    { f: "ehrm-2026-langenberg", city: "Münster", y: 2026, m: [1139, 335, 160], a: [0, 0.26], b: [1050, 330], w: 1012, h: 1100, c: "With Alina Langenberg", s: "e-HRM 2026, Münster", alt: "Selfie of Tobias Marc Härtel and Alina Langenberg at the conference" },
    { f: "euram-2025", city: "Florence", y: 2025, m: [850, 500, 195], a: [0.64, 0], w: 1100, h: 1034, c: "What AI reads from LinkedIn profiles", s: "EURAM 2025, Florence", alt: "Tobias Marc Härtel giving his talk In the blink of an AI in Florence" },
    { f: "aom-2024-talk", city: "Chicago", y: 2024, m: [61, 330, 160], a: [1, 0.4], w: 775, h: 853, c: "First impressions in video calls", s: "AOM 2024, Chicago", alt: "Tobias Marc Härtel presenting in front of a conference audience in Chicago" },
    { f: "aom-2024-chicago", city: "Chicago", y: 2024, m: [61, 70, 215], a: [1, 0.7], b: [306, 280], w: 1200, h: 955, c: "An evening in Chicago", s: "AOM 2024", alt: "Tobias Marc Härtel and a colleague on a rooftop with the Chicago skyline at night" },
    { f: "aom-2023", city: "Boston", y: 2023, m: [510, 375, 190], a: [0, 0.3], w: 1100, h: 1067, c: "Personality and leadership", s: "AOM 2023, Boston", alt: "Tobias Marc Härtel explaining a slide on personality and leadership in Boston" },
    { f: "euram-2023", city: "Dublin", y: 2023, m: [588, 85, 215], a: [1, 0.7], w: 1200, h: 913, c: "Personality and leadership", s: "EURAM 2023, Dublin", alt: "Tobias Marc Härtel presenting a slide on personality, leadership emergence and leadership effectiveness in Dublin" }
  ],
  travel: [
    { f: "fuji", w: 1100, h: 1100, c: "Mount Fuji, Japan", alt: "Tobias Marc Härtel on a street with Mount Fuji in the background" },
    { f: "kyoto", w: 938, h: 1100, c: "Fushimi Inari, Kyoto", alt: "Tobias Marc Härtel walking between the orange gates of a shrine" },
    { f: "tokyo", w: 930, h: 1240, c: "Akihabara, Tokyo", alt: "Tobias Marc Härtel crossing a street in Akihabara at night" },
    { f: "new-york", w: 1018, h: 1100, c: "New York", alt: "Tobias Marc Härtel on the waterfront with the Manhattan skyline behind him" }
  ],
  food: [
    { name: "Philadelphia", at: "AOM 2026", photos: [
      { f: "cheesesteak", w: 911, h: 1100, c: "Cheesesteak from Angelo’s, Philadelphia", alt: "Philly cheesesteak in a sesame roll, wrapped in paper" }] },
    { name: "Copenhagen", at: "AOM 2025", photos: [
      { f: "hot-dog", w: 1100, h: 1077, c: "Hot dog from DØP, Copenhagen", alt: "Hand holding a Danish hot dog with pickles and fried onions in front of a hot dog stand" }] },
    { name: "Florence and Milan", at: "EURAM 2025", city: "Florence", photos: [
      { f: "pizza-box", w: 932, h: 1100, c: "Pizza from L’Antica Pizzeria da Michele, Florence", alt: "Tobias Marc Härtel folding a slice of pizza from a takeaway box" },
      { f: "pizza-pocket", w: 932, h: 1100, c: "Panzerotto from Luini, Milan", alt: "Tobias Marc Härtel eating a panzerotto on the street, the cheese pulling long strings" }] },
    { name: "Chicago and New York", at: "AOM 2024", city: "Chicago", photos: [
      { f: "mr-beef", w: 930, h: 1240, c: "Italian beef at Mr. Beef, Chicago, known from The Bear", alt: "Tobias Marc Härtel eating an Italian beef sandwich at Mr. Beef" },
      { f: "portillos", w: 930, h: 1240, c: "Burger at Portillo’s, Chicago", alt: "Tobias Marc Härtel biting into a burger at Portillo’s, with fries and a large drink on a checkered tablecloth" },
      { f: "nathans", w: 1200, h: 984, c: "Nathan’s on Coney Island, New York", alt: "Tobias Marc Härtel in front of the painted wall of Nathan’s Famous" },
      { f: "burger", w: 999, h: 1100, c: "7th Street Burger, New York", alt: "Tobias Marc Härtel licking his fingers with a burger in his other hand" }] },
    { name: "Beyond conferences", photos: [
      { f: "sushi", w: 1100, h: 1078, c: "Sushi at Kura, Tokyo", alt: "Tobias Marc Härtel at a sushi counter with five plates of sushi" },
      { f: "kushikatsu", w: 1200, h: 890, c: "Outside a kushikatsu restaurant, Osaka", alt: "Four people sitting on stools under paper lanterns in front of a small Japanese restaurant" },
      { f: "ramen", w: 862, h: 1100, c: "Ramen, Berlin", alt: "Tobias Marc Härtel laughing over a bowl of ramen" },
      { f: "currywurst", w: 1100, h: 1100, c: "Currywurst with fries, Berlin", alt: "Paper tray with currywurst, fries and mayonnaise" }] }
  ]
};

/* f = format (lecture, seminar, exercise), n = note below the title */
const COURSES = [
  { f: "lecture", t: "Leadership in a Digital Economy: HR Analytics", lv: "Master", at: "Osnabrück University of Applied Sciences", y: "2025, 2026" },
  { f: "lecture", t: "Concepts and Methods of Human Resource Management: HR Analytics", lv: "Bachelor", at: "Osnabrück University of Applied Sciences", y: "2024 to 2026" },
  { f: "lecture", t: "Selected Topics in Corporate Management: HR Analytics", lv: "Bachelor", at: "Osnabrück University", y: "2024" },
  { f: "lecture", t: "Applied Introduction to People Analytics", n: "Guest lecture in the course “Responsible Leadership in the Digital Age”", lv: "Master", at: "University of Münster", y: "2024, 2025" },
  { f: "seminar", t: "Personnel Selection", lv: "Master", at: "Osnabrück University", y: "2022" },
  { f: "seminar", t: "Leadership", n: "Proseminar", lv: "Bachelor", at: "Osnabrück University", y: "2021" },
  { f: "seminar", t: "Personnel", n: "Proseminar", lv: "Bachelor", at: "Osnabrück University", y: "2020, 2022" },
  { f: "seminar", t: "Personality and Interpersonal Perception at Zero Acquaintance", lv: "Bachelor", at: "University of Münster", y: "2019" },
  { f: "exercise", t: "Organizational Behavior", lv: "Master", at: "Osnabrück University", y: "2021, 2022" },
  { f: "exercise", t: "Human Resource Management", lv: "Bachelor", at: "Osnabrück University", y: "2020 to 2023" }
];
const THESES = { n: 24, t: "24 bachelor’s and master’s theses since 2019", d: "Supervised at Osnabrück University, Osnabrück University of Applied Sciences and the North Westphalia Chamber of Commerce and Industry (IHK Nord Westfalen)." };
const CERTIFICATE = { t: "University Teaching Certificate Program (WIMHOS)", at: "Osnabrück University of Applied Sciences, 2025 to 2026, 94 hours",
  parts: ["Workshops on higher-education didactics", "Classroom observation in tandems with colleagues", "Collegial and individual teaching coaching"] };

/* CV entries. y = years, t = title (always in title case), at = details.
   Timeline: s = title, o = institution, k = short form of the institution on phones. Every bar reads "title, institution". */
const POSITIONS = [
  { s: "Tandem Professor", o: "Osnabrück University of Applied Sciences", k: "Osnabrück", y: "Since 2024", t: "Tandem Professor", at: "Faculty of Management, Culture and Technology, Osnabrück University of Applied Sciences, 50%" },
  { s: "Research and Teaching Associate", o: "Osnabrück University", k: "Osnabrück", y: "2019 to 2024", t: "Research and Teaching Associate", at: "Chair of Management (Prof. Müller), Osnabrück University" },
  { s: "Research and Teaching Associate", o: "University of Münster", k: "Münster", y: "2019 to 2020", t: "Research and Teaching Associate", at: "Chair of Psychological Assessment and Personality Psychology (Prof. Back), University of Münster" },
  { s: "Student Tutor", o: "University of Münster", k: "Münster", y: "2019", t: "Student Tutor", at: "Advanced Research in Work Psychology (Master), Chair of Work Psychology (Prof. Binnewies), University of Münster" },
  { s: "Student Research Assistant", o: "University of Münster", k: "Münster", y: "2015 to 2019", t: "Student Research Assistant", at: "Chair of Social Psychology (Prof. Echterhoff), University of Münster" },
  { s: "Student Research Assistant", o: "University Hospital Münster", k: "Münster", y: "2015 to 2016", t: "Student Research Assistant", at: "Chair of Cognitive Neuropsychiatry (Prof. Ohrmann), University Hospital Münster" },
  { s: "Student Tutor", o: "University of Münster", k: "Münster", y: "2015 to 2016", t: "Student Tutor", at: "Diagnostic Interviewing (Bachelor), Chair of Developmental Psychology (Prof. Kärtner), University of Münster" },
  { s: "Student Tutor", o: "University of Münster", k: "Münster", y: "2014 to 2015", t: "Student Tutor", at: "Statistics I and II (Bachelor), Chair of Statistics and Methods (Prof. Holling), University of Münster" },
  { s: "Research Intern", o: "University of Münster", k: "Münster", y: "2014", t: "Research Intern", at: "Chair of Social Psychology (Prof. Echterhoff), University of Münster" }
];
const PRACTICE = [
  { s: "People Analytics Specialist", o: "BASF Coatings", y: "Since 2024", t: "People Analytics Specialist", at: "Global Data, Analytics and Digital Solutions, BASF Coatings, 50%" },
  { s: "Student Employee", o: "Youth Education Center Münster", k: "Youth Education Center", y: "2019", t: "Student Employee for Potential Assessments", at: "Youth Education Center Münster" },
  { s: "Intern and Student Employee", o: "Cologne Institute for Management Consulting", k: "Cologne Institute", y: "2018 to 2019", t: "Intern and Student Employee", at: "Cologne Institute for Management Consulting" },
  { s: "Student Employee", o: "Sparkassenakademie North Rhine-Westphalia", k: "Sparkassenakademie", y: "2016 to 2017", t: "Student Employee", at: "Sparkassenakademie North Rhine-Westphalia" },
  { s: "Intern", o: "University Hospital Münster", y: "2015", t: "Intern", at: "Clinic for Psychotherapy and Psychiatry, University Hospital Münster" }
];
const EDUCATION = [
  { s: "Doctorate in Business Economics", o: "Osnabrück University", k: "Osnabrück", y: "2019 to 2023", t: "Doctorate in Business Economics (Dr. rer. pol.)", at: "Osnabrück University, summa cum laude" },
  { s: "M.Sc. Psychology", o: "University of Münster", k: "Münster", y: "2016 to 2019", t: "M.Sc. Psychology", at: "University of Münster, grade 1.0" },
  { s: "Semester Abroad", o: "Swinburne University of Technology", k: "Melbourne", y: "2018", t: "Semester Abroad, Human Resource Management", at: "Swinburne University of Technology, Melbourne, Australia" },
  { s: "Semester Abroad", o: "California State University, Fullerton", k: "Fullerton", y: "2017", t: "Semester Abroad, Psychology", at: "California State University, Fullerton, USA" },
  { s: "B.Sc. Psychology", o: "University of Münster", k: "Münster", y: "2013 to 2016", t: "B.Sc. Psychology", at: "University of Münster, grade 1.2" }
];
const SCHOLARSHIPS = [
  { y: "2016 to 2019", t: "German Academic Scholarship Foundation", at: "Studienstiftung des deutschen Volkes" },
  { y: "2014 to 2016", t: "German National Scholarship", at: "Deutschlandstipendium" }
];

/* amt = amount on the right */
const FUNDING = [
  { g: "Research", items: [
    { y: "2026 to 2029", t: "Research Center DAISI, Digital AI-Driven Sustainable Value Chains", at: "Co-investigator, Osnabrück University of Applied Sciences. TExAS initiative, funded by the Lower Saxony Ministry for Science and Culture and the Volkswagen Foundation. Amount for the whole center.", amt: "€480,000" },
    { y: "2020", t: "Online Group Interaction Study (OGIS)", at: "Young talent development fund, School of Business and Economics, University of Münster", amt: "€6,000" }] },
  { g: "Travel and publication", items: [
    { y: "2019 to 2024", t: "Five travel grants", at: "German Academic Exchange Service (DAAD), University Society Osnabrück and University of Münster, for AOM 2023 and 2024, EURAM 2023 and DPPD 2019", amt: "€5,890" },
    { y: "2023", t: "Open access funding for the telework study", at: "German Research Foundation (DFG) and Open Access Publishing Fund of Osnabrück University", amt: "$3,473" }] }
];

const COMMITTEES = [
  { y: "2021 to 2022", t: "Member of the Master Selection Committee for Business Administration", at: "Osnabrück University" },
  { y: "2020", t: "Deputy member of the Examination Board", at: "Osnabrück University" }
];

const MEMBERSHIPS = [
  { st: "AOM", t: "Academy of Management", u: "https://aom.org/" },
  { st: "EURAM", t: "European Academy of Management", u: "https://euram.academy/" },
  { st: "Brunswik", t: "The Brunswik Society", u: "https://brunswiksociety.org/" }
];

const REVIEWING = ["Academy of Management Discoveries", "Acta Psychologica", "Baltic Journal of Management", "BMC Psychology", "Cogent Business & Management", "Collabra: Psychology", "Discover Psychology", "Discover Sustainability", "European Journal of Personality", "Frontiers in Psychology", "International Journal of Human-Computer Interaction", "International Journal of Human Resource Management", "Journal of Business Research", "Journal of Health Psychology", "Journal of Managerial Psychology", "Journal of Personality", "Journal of Personnel Psychology", "Leadership & Organization Development Journal", "New Ideas in Psychology", "Personality and Individual Differences", "Personality and Social Psychology Bulletin", "Personality Science", "Scientific Reports", "Social Sciences & Humanities Open"];

/* Travel: countries and US states with at least one night. The code is the ISO number (countries) or FIPS code (states). */
const TRAVEL = {
  regions: [
    { name: "Europe", view: "europe", items: [["040", "Austria"], ["056", "Belgium"], ["191", "Croatia"], ["203", "Czechia"], ["208", "Denmark"], ["250", "France"], ["276", "Germany"], ["300", "Greece"], ["348", "Hungary"], ["372", "Ireland"], ["380", "Italy"], ["528", "Netherlands"], ["578", "Norway"], ["616", "Poland"], ["620", "Portugal"], ["724", "Spain"], ["752", "Sweden"], ["756", "Switzerland"], ["826", "United Kingdom"]] },
    { name: "Asia and the Middle East", view: "world", items: [["360", "Indonesia"], ["392", "Japan"], ["792", "Turkey"], ["784", "United Arab Emirates"]] },
    { name: "Oceania", view: "world", items: [["036", "Australia"], ["554", "New Zealand"]] },
    { name: "North America", view: "usa", items: [["840", "United States"]] }
  ],
  states: [["04", "Arizona"], ["06", "California"], ["17", "Illinois"], ["25", "Massachusetts"], ["32", "Nevada"], ["36", "New York"], ["42", "Pennsylvania"]]
};

/* Bookshelf, from left to right. t = text on the spine, w and h = size, c = colour (green, navy, red, wine, brass, black, paper, sage),
   p = pattern (lines, bands, plate), lean = leans against the book before it, balloon = a balloon is tied to it.
   An array inside the list is a pile of lying books, from top to bottom. */
const BOOKS = [
  { t: "King", w: 34, h: 168, c: "wine", p: "lines" }, { t: "King", w: 39, h: 157, c: "black", p: "bands" }, { t: "King", w: 28, h: 176, c: "green", p: "lines" },
  { t: "Kracht", w: 24, h: 138, c: "paper", p: "lines" }, { t: "King", w: 41, h: 166, c: "navy", p: "plate" }, { t: "King", w: 30, h: 149, c: "brass", p: "lines" },
  { t: "Ellis", w: 26, h: 143, c: "sage", p: "bands" }, { t: "King", w: 47, h: 172, c: "red", p: "bands", balloon: true }, { t: "King", w: 31, h: 160, c: "black", p: "lines" },
  { t: "King", w: 36, h: 152, c: "green", p: "plate" }, { t: "Kracht", w: 23, h: 134, c: "wine", p: "lines" }, { t: "Ellis", w: 25, h: 147, c: "paper", p: "bands" },
  { t: "King", w: 38, h: 163, c: "black", p: "plate" }, { t: "King", w: 30, h: 174, c: "wine", p: "bands" }, { t: "King", w: 42, h: 155, c: "navy", p: "lines" },
  { t: "King", w: 31, h: 160, c: "brass", p: "lines", lean: true },
  [{ t: "Noise", w: 158, h: 27, c: "brass" }, { t: "Nudge", w: 172, h: 25, c: "green" }, { t: "Work Rules!", w: 178, h: 28, c: "wine" }, { t: "Freakonomics", w: 188, h: 30, c: "paper" }, { t: "Thinking, Fast and Slow", w: 206, h: 36, c: "sage" }]
];

/* Advice for companies: button on the home page, topic in the contact form and sentence next to it. false hides all three. */
const CONSULTING = true;

/* Contact. FORM_URL = address of the form service that passes messages on by email.
   As long as it is empty, the form opens the visitor's own mail program. */
const MAIL = "tobias.haertel@uni-osnabrueck.de";
const FORM_URL = "";
