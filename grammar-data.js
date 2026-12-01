// Original examples and activities based on the supplied Grammar Zone topics.
const grammarGuide = [
  {title:'Gerunds and to-infinitives',rules:[
    ['Verb + V-ing','Verbs such as enjoy, avoid, consider, deny, finish, mind and suggest can take an -ing form.','The committee is considering introducing a prize for young inventors.'],
    ['Preposition + V-ing','Use the -ing form after a preposition, including to in expressions such as look forward to and be used to.','We look forward to hearing your ideas at the meeting.'],
    ['V-ing as a subject','Use an -ing clause to name an activity as the subject of a sentence.','Taking short breaks improves my concentration.'],
    ['To-infinitive as a subject','A to-infinitive clause can be the subject, especially in formal writing. Starting with it or an -ing clause is often more natural.','To leave anyone without a password is risky. → It is risky to leave anyone without a password.'],
    ['Be + to-infinitive','A to-infinitive can complete the meaning of the subject after be, for example after a goal or ambition.','Our aim is to make the archive free to use.']
  ]},
  {title:'Uses of the to-infinitive',rules:[
    ['Verb + to + V1','Common verbs in this pattern include afford, agree, arrange, choose, claim, decide, expect, fail, hope, learn, manage, offer, plan, pretend, promise, refuse, seem, tend, threaten, volunteer, want and wish.','The students volunteered to guide visitors around the exhibition.'],
    ['It + be + adjective + to + V1','It can introduce a sentence whose subject is a longer infinitive clause.','It is difficult to follow the instructions in the dark.'],
    ['Adjective + to + V1','Adjectives such as amazed, careful, determined, eager, glad, likely, pleased, ready, reluctant, sorry and surprised can take a to-infinitive.','The organisers are ready to announce the results.'],
    ['Noun + to + V1','Nouns such as ability, attempt, chance, decision, effort, need, offer, opportunity, permission, plan, refusal, request, way and wish can be followed by a to-infinitive.','Visitors have an opportunity to try the equipment.'],
    ['Question word or whether + to + V1','Use what, where, who, whom, when, how or whether with an infinitive when the understood doer is clear.','There was no sign, so we did not know where to queue.'],
    ['Why (not) + V1','Use the bare infinitive in direct suggestions with why or why not.','Why not ask the caretaker?'],
    ['First / last / only + to + V1','An infinitive can shorten a relative clause after first, last or only.','Salin was the first person to spot the mistake.'],
    ['Too / enough + to + V1','Use too + adjective or adjective + enough before the infinitive.','The boxes are too heavy to carry alone but small enough to fit in the lift.'],
    ['To + V1 for purpose','Use an infinitive to answer why someone did something.','We moved the chairs to make room for another group.'],
    ['It takes + person + time + to + V1','The infinitive names the activity that takes time.','It took us ten minutes to find the entrance.'],
    ['Passive reporting verb + infinitive','Use is said, is believed, is thought or is considered with an infinitive to report a view about the subject.','The new filter is believed to reduce waste.']
  ]},
  {title:'Object + infinitive and flexible verb patterns',rules:[
    ['Verb + object + to + V1','Use an object before the infinitive with verbs such as ask, command, convince, enable, expect, force, get, instruct, invite, persuade, remind, require, teach, tell, urge, want and warn.','The technician reminded us to unplug the machine.'],
    ['With or without the object','With want, expect, prefer or wish, the subject of the infinitive changes when you add a different person as object.','I want to lead the discussion. / I want Selin to lead the discussion.'],
    ['Advise / allow / permit / forbid / encourage','Without a person as object, these verbs can take V-ing. With a person as object, they can take a to-infinitive.','The centre permits cycling here. / The centre permits visitors to cycle here.'],
    ['Recommend','Use recommend + V-ing or recommend that someone do something. These patterns are safe choices in formal exam English.','We recommend booking ahead. / We recommend that you book ahead.'],
    ['Make / let + object + bare V1','Make and let take a bare infinitive in the active. Use to + V1 after passive be made. Help can take either form.','The coach made us repeat it. / We were made to repeat it. / Ela helped me (to) fix it.'],
    ['Negative to-infinitive','Put not before to when negating an infinitive.','The supervisor told us not to use the rear lift.']
  ]},
  {title:'Either form and preferences',rules:[
    ['Begin, start, continue + V-ing or to + V1','Both forms often describe the same situation. When begin or start is progressive, the infinitive is generally smoother.','It started raining. / It started to rain. / It is beginning to rain.'],
    ['Like, love, hate + V-ing or to + V1','Both forms can express a preference. The -ing form often emphasises the experience, while the infinitive can emphasise a habit or choice.','I like walking in the park. / I like to check the weather before I walk.'],
    ['Intend, attempt and neglect','Intend can take either form, with to + V1 common. For attempt and neglect, to + V1 is the more reliable formal choice.','They intend to extend the deadline. / We attempted to fix the switch. / He neglected to reply.'],
    ['Prefer + V-ing + to + V-ing','Use parallel -ing forms to compare general preferences.','I prefer cycling to driving in the city.'],
    ['Prefer + to + V1 + rather than + V1','This is another way of comparing two choices.','I prefer to cycle rather than drive.'],
    ['Would prefer + to + V1','Use would prefer for a preference in a particular situation.','I would prefer to sit near the door today.']
  ]},
  {title:'Verbs that change meaning',rules:[
    ['Remember doing / remember to do','Remember a past event / remember a task in time to do it.','I remember handing in the form. / Remember to hand in the form.'],
    ['Forget doing / forget to do','Have no memory of an event / fail to do a task because you forgot.','She had forgotten meeting him before. / She forgot to bring her badge.'],
    ['Regret doing / regret to do','Feel sorry about a past action / use a formal expression to give unwelcome news now.','I regret sharing the figures. / We regret to announce a delay.'],
    ['Stop doing / stop to do','End an activity / pause in order to do something else.','We stopped talking. / We stopped to talk.'],
    ['Mean doing / mean to do','Involve something as a consequence / intend to do it.','It means leaving early. / I meant to leave early.'],
    ['Try doing / try to do','Test a possible method / make an effort, whether or not it succeeds.','Try restarting the tablet. / I tried to restart it, but the screen was frozen.'],
    ['Go on doing / go on to do','Continue the same activity / move to a new activity.','She went on answering emails. / She went on to check the budget.'],
    ['Propose doing / propose to do','Suggest a course of action / formally state an intention.','We proposed sharing the space. / We propose to build a ramp by July.'],
    ['Dread doing / dread to think','Feel worried about an upcoming event / feel reluctant even to imagine a possibility.','I dread giving the presentation. / I dread to think what we lost.'],
    ['Be sorry for doing / be sorry to do','Apologise for an action / express regret about hearing, saying or doing something.','I am sorry for interrupting. / I am sorry to hear the news.']
  ]},
  {title:'Advanced infinitives and passive meaning',rules:[
    ['To + V1','The simple active infinitive presents the action without marking it as in progress or earlier.','The engineer seems to understand the problem.'],
    ['To be + V-ing','The progressive infinitive presents the action as ongoing.','The children appear to be rehearsing upstairs.'],
    ['To be + V3','The passive infinitive shows that the subject receives the action.','I expect to be notified by Tuesday.'],
    ['To have + V3','The perfect infinitive presents an action as earlier than the time of the main verb.','The bridge is thought to have opened in 1932.'],
    ['To have been + V3','Use the perfect passive infinitive for an earlier action received by the subject.','The documents appear to have been scanned twice.'],
    ['To have been + V-ing','The perfect progressive infinitive highlights earlier activity continuing over a period of time.','The group seems to have been working on this plan for weeks.'],
    ['Consider doing / be considered to do','Use consider + V-ing for contemplating an action. Use the infinitive after passive consider when reporting a view about the subject.','They are considering moving the event. / The site is considered to be safe.'],
    ['Need / require + V-ing and need + to be + V3','With a thing as subject, active-looking V-ing can have a passive meaning. Want + V-ing also occurs with this sense, mainly in British English.','The steps need repairing. / The steps need to be repaired.']
  ]},
  {title:'Gerunds and participles',rules:[
    ['V-ing as a noun-like clause or a modifier','A gerund can name an activity. A present participle can describe a noun or show a simultaneous action.','Crossing here is risky. / Crossing the road, she waved to us.'],
    ['V3 and being + V3','A past participle can describe a completed or passive state. Being + V3 can show a passive action happening at the time.','Stored in a dry place, the paper lasts longer. / Being carried upstairs, the boxes blocked the view.'],
    ['Having + V3 and having been + V3','A perfect participle marks an earlier action. Use having been + V3 for the passive and having been + V-ing to highlight duration.','Having checked the list, we left. / Having been warned, we kept away. / Having been working all night, Lina needed a break.'],
    ['Understood subject','The implied subject of a participle clause generally matches the subject of the main clause.','Having completed the trial, the researchers published their results.']
  ]}
];

const mc = (section, rows) => rows.map(([q,a,b,c,d,note])=>({section,q,a,opts:[a,b,c,d],note}));
const prompts = rows => rows.map(([q,a,note])=>({q,a,note}));

const rushQuestions = mc('Complete the sentence',[
  ['We avoided ___ the issue in front of our guests.','raising','to raise','raise','to raising','Avoid + V-ing.'],
  ['Aylin agreed ___ the club accounts until June.','to check','checking','check','to checking','Agree + to + V1.'],
  ['The engineer managed ___ the fault before the test.','to find','finding','find','to finding','Manage + to + V1.'],
  ['Do you mind ___ this file with the rest of the team?','sharing','to share','share','to sharing','Mind + V-ing.'],
  ['They could not afford ___ another set of instruments.','to buy','buying','buy','to buying','Afford + to + V1.'],
  ['The chairperson suggested ___ the vote until Friday.','postponing','to postpone','postpone','to postponing','Suggest + V-ing.'],
  ['One witness denied ___ the door that morning.','opening','to open','open','to opening','Deny + V-ing.'],
  ['The children threatened ___ if the rules were changed again.','to leave','leaving','leave','to leaving','Threaten + to + V1.'],
  ['Can you imagine ___ on a ship for six months?','living','to live','live','to living','Imagine + V-ing.'],
  ['Can you promise ___ the numbers before the meeting?','to check','checking','check','to checking','Promise + to + V1.'],
  ['I finished ___ my notes just before the lesson.','typing','to type','type','to typing','Finish + V-ing.'],
  ['We arranged ___ the caretaker outside the sports hall.','to meet','meeting','meet','to meeting','Arrange + to + V1.'],
  ['Everyone enjoyed ___ how the machines worked.','seeing','to see','see','to seeing','Enjoy + V-ing.'],
  ['She pretended ___ the reference in the article.','to recognise','recognising','recognise','to recognising','Pretend + to + V1.'],
  ['I keep ___ the names of the two speakers.','mixing up','to mix up','mix up','to mixing up','Keep + V-ing.'],
  ['The shop offered ___ my headphones free of charge.','to replace','replacing','replace','to replacing','Offer + to + V1.'],
  ['They decided ___ the survey after the holidays.','to repeat','repeating','repeat','to repeating','Decide + to + V1.'],
  ['The project looks ambitious, but we are considering ___ it.','starting','to start','start','to starting','Consider + V-ing when you are thinking about a possible action.']
]);

const decoderQuestions = prompts([
  ['The staff admitted ___ (lose) the original key.','losing'],
  ['Rana hopes ___ (study) design next year.','to study'],
  ['Would you mind ___ (wait) outside for a moment?','waiting'],
  ['We volunteered ___ (paint) the reading room.','to paint'],
  ['You risk ___ (miss) the bus if you leave now.','missing'],
  ['The manager refused ___ (sign) an incomplete form.','to sign'],
  ['They considered ___ (move) the rehearsal online.','moving'],
  ['We struggled ___ (hear) the tour guide over the traffic.','to hear'],
  ['Selin enjoys ___ (draw) buildings from memory.','drawing'],
  ['The printer failed ___ (start) when I pressed the button.','to start'],
  ['Can you imagine ___ (share) a room with seven people?','sharing'],
  ['I cannot justify ___ (spend) any more on this project.','spending']
]);

const pairs = [
  ['Purpose','We met at the library to plan the trip.'],
  ['Adjective + infinitive','They were reluctant to sign the form.'],
  ['Noun + infinitive','She has the ability to explain complex ideas.'],
  ['Question word + infinitive','Do you know when to leave?'],
  ['Gerund after a preposition','They objected to moving the meeting.'],
  ['Gerund as subject','Reading on the bus helps me relax.'],
  ['Perfect active infinitive','He claims to have seen the lights the night before.'],
  ['Simple passive infinitive','We expect to be told the results on Thursday.']
];

const fleetQuestions = mc('After a preposition',[
  ['Instead of ___ a new bag, I repaired the old one.','buying','to buy','buy','to buying','Of is a preposition.'],
  ['Nora is looking forward to ___ the new training course.','starting','start','to start','started','The to in look forward to is a preposition.'],
  ['The librarian thanked us for ___ the tables.','moving','to move','move','to moving','For + V-ing expresses the reason for the thanks.'],
  ['The class succeeded in ___ enough books for the fundraiser.','collecting','to collect','collect','collected','Succeed in + V-ing.'],
  ['Are you used to ___ to school in winter?','cycling','cycle','to cycle','cycled','Be used to + V-ing means be accustomed to an activity.'],
  ['Before ___ the lift, check that the door is open.','using','to use','use','used','Before + V-ing when the implied subject is the same.'],
  ['He insisted on ___ for the broken lamp himself.','paying','to pay','pay','paid','Insist on + V-ing.'],
  ['She left without ___ goodbye to anyone.','saying','to say','say','said','Without + V-ing.'],
  ['The hostel apologised for ___ our booking.','cancelling','to cancel','cancel','cancelled','Apologise for + V-ing.'],
  ['The guide was praised for ___ everyone calm.','keeping','to keep','keep','kept','After for, use the gerund.'],
  ['The neighbours objected to ___ a sign across their doorway.','hanging','hang','to hang','hung','The to in object to is a preposition.'],
  ['After ___ the soup, Amir added some pepper.','tasting','to taste','taste','tasted','After + V-ing can link two actions with the same subject.'],
  ['We are tired of ___ for a response.','waiting','to wait','wait','waited','Tired of + V-ing.'],
  ['By ___ samples each morning, the team could track the change.','taking','to take','take','taken','By + V-ing describes the method.'],
  ['The volunteers are interested in ___ with the food drive.','helping','to help','help','helped','Interested in + V-ing.'],
  ['You should get used to ___ your work before handing it in.','checking','check','to check','checked','Get used to + V-ing means become accustomed to doing it.']
]);

const defuseQuestions = mc('Replace the incorrect words',[
  ['Fix “him speak” in “The manager persuaded him speak at the event.”','him to speak','him speaking','he to speak','to him speak','Persuade + object + to + V1.'],
  ['Fix “to film” in “The museum does not allow to film inside.” Keep the same subject and add no object.','filming','film','to filming','filmed','Allow + V-ing when no person is named as object.'],
  ['Fix “to leaving” in “The notice reminds visitors to leaving their bags at reception.”','to leave','leaving','leave','left','Remind + object + to + V1.'],
  ['Fix “not enter” in “The guide warned us not enter the lab.”','not to enter','to not entering','not entering','to entering','Warn + object + not to + V1.'],
  ['Fix “to wait” in “The delay meant to wait an extra hour.” The wait was a consequence.','waiting','wait','waited','to waiting','Mean + V-ing means involve.'],
  ['Fix “taking” in “The technician enabled us taking photos through the microscope.”','to take','take','to taking','taken','Enable + object + to + V1.'],
  ['Fix “to use” in “My laptop kept to use the wrong date.”','using','use','used','to using','Keep + V-ing.'],
  ['Fix “to repeat” in “The coach made the players to repeat the drill.”','repeat','repeating','repeated','to repeating','Active make + object + bare V1.'],
  ['Fix “fill in” in “The athletes were required fill in a medical form.”','to fill in','filling in','filled in','to filling in','Be required + to + V1.'],
  ['Fix “to walking” in “We would prefer to walking to the venue today.”','to walk','walk','walking','walked','Would prefer + to + V1.'],
  ['Fix “switching” in “You should remember switching off the lights before you leave.” This is a reminder about a future task.','to switch','switch','switched','to switching','Remember to do refers to a task you must do.'],
  ['Fix “to replacing” in “The screen needs to replacing before the next lesson.” Use a passive infinitive.','to be replaced','to replace','replacing','to have replaced','Passive infinitive = to be + V3.'],
  ['Fix “buy” in “It took Suna ten minutes buy a ticket.”','to buy','buying','bought','to buying','It takes + person + time + to + V1.'],
  ['Fix “convince” in “They managed convince him to stay.”','to convince','convincing','convinced','to convincing','Manage + to + V1.']
]);

const clashPrompts = [
  ['Would prefer + to + V1','Your plans for this afternoon','I would prefer to work in the library this afternoon.'],
  ['Prefer + V-ing + to + V-ing','Travel habits','I prefer taking the ferry to driving across the bridge.'],
  ['Warn + object + not to + V1','A science lab','The teacher warned us not to touch the glass.'],
  ['Question word + to + V1','A new neighbourhood','My cousin showed me where to buy a travel card.'],
  ['Adjective + enough + to + V1','A competition','I was confident enough to enter the speech contest.'],
  ['It took + time + to + V1','Getting to school','It took me twenty minutes to walk to school after the bus broke down.'],
  ['Try + V-ing as a suggestion','A problem with studying','If you cannot concentrate, try leaving your phone in another room.'],
  ['Go on + to + V1','A club meeting with two activities','After discussing the budget, we went on to plan the next trip.'],
  ['Too + adjective + to + V1','An object you need to move','The cupboard was too heavy to carry upstairs.'],
  ['First + to + V1','A class project','Mert was the first student to test the new design.'],
  ['V-ing as subject','A way to learn vocabulary','Grouping new words by topic helps me remember them.'],
  ['Passive reporting + perfect infinitive','An old building','The warehouse is thought to have opened nearly a century ago.']
];

const jeopardyCategories = ['Gerunds','Infinitives','Meaning Changes','Error Clinic','Advanced Forms'];
const jeopardyBoards = [
  [
    prompts([
      ['Complete the sentence. “The runners avoided ___ (train) outside during the storm.”','training','Avoid is followed by V-ing.'],
      ['Give the form of send. “I look forward to ___ you the finished poster.”','sending','To is a preposition in look forward to.'],
      ['Rewrite using an -ing subject. “It saves time to book your tickets online.”','Booking your tickets online saves time.','The gerund clause names the activity and takes a singular verb.'],
      ['Complete both versions. “The hall prohibits ___ (eat).” / “The hall does not permit guests ___ (eat).”','eating / to eat','Prohibit can take an -ing form. With a named person, permit + object + to + V1 is natural.']
    ]),
    prompts([
      ['Give the form of join. “He decided ___ the chess club.”','to join','Decide + to + V1.'],
      ['Join using an infinitive of purpose. “Ece opened the window. She wanted to let in some fresh air.”','Ece opened the window to let in some fresh air.','The to-infinitive explains why she opened it.'],
      ['Shorten the question-word clause in “I did not know which train I should take.” Start with “I did not know which train …”','I did not know which train to take.','The person taking the train is the same as the subject of know.'],
      ['Combine using “last.” “Everyone submitted a form. Melis submitted hers after everyone else.”','Melis was the last person to submit her form.','Last + noun + to-infinitive can replace a longer relative clause.']
    ]),
    prompts([
      ['Complete with call. “The number is on the fridge. Remember ___ me at six tomorrow.”','to call','Remember to do refers to a task that must still be done.'],
      ['Why did the cyclists stop in “The cyclists stopped to check the map”?','They paused their journey so that they could check the map.','Stop + to-infinitive signals a new purpose.'],
      ['The first repair did not work. Suggest rebooting as a method using try. Then say the technician made an unsuccessful effort to reboot it.','Try rebooting it. / The technician tried to reboot it but could not.','Try doing tests a method. Try to do describes an effort.'],
      ['Explain the two meanings. “I regret turning down the invitation.” / “We regret to announce that the event is cancelled.”','The first describes regret about an earlier decision. The second is a formal way to deliver bad news now.','Regret doing looks back. Regret to announce introduces the announcement.']
    ]),
    prompts([
      ['Correct one verb form. “The committee suggested to open the hall early.”','The committee suggested opening the hall early.','Suggest can be followed by V-ing.'],
      ['Correct the infinitive. “She asked me not send the file yet.”','She asked me not to send the file yet.','Ask + object + not to + V1.'],
      ['Fix the pattern while keeping “us.” “The training enabled us using the new software.”','The training enabled us to use the new software.','Enable + object + to + V1.'],
      ['Use the correct form of review. “The applications are thought to have review already.”','The applications are thought to have been reviewed already.','The applications received the action and it took place earlier.']
    ]),
    prompts([
      ['Complete with a simple passive infinitive. “The winner expects ___ (interview) after the match.”','to be interviewed','To be + V3 expresses passive voice.'],
      ['Use a progressive infinitive. “The interns seem ___ (work) upstairs at the moment.”','to be working','To be + V-ing presents ongoing activity.'],
      ['Rewrite with “is believed.” “People believe the clock stopped before dawn.”','The clock is believed to have stopped before dawn.','The stopping happened earlier, so use the perfect infinitive.'],
      ['Explain what “Sorting” does in each. “Sorting the files took an hour.” / “Sorting the files, Lara found the missing letter.”','The first -ing clause is the subject. The second is a participle clause that tells what Lara was doing when she found the letter.','An -ing form can perform different jobs in a sentence.']
    ])
  ],
  [
    prompts([
      ['Complete with check. “Mira finished ___ the measurements after lunch.”','checking','Finish + V-ing.'],
      ['Complete with use. “It took a week to get used to ___ a shared desk.”','using','Get used to means become accustomed to. Its to is a preposition.'],
      ['Keep the meaning and use “denied.” “Rafi said that he had not copied the records.”','Rafi denied copying the records.','Deny + V-ing. “Denied having copied” is also valid because the copying would have happened earlier.'],
      ['Express the same passive meaning in two ways. “Someone must repaint the classroom.” Start both with “The classroom needs …”','The classroom needs repainting. / The classroom needs to be repainted.','The gerund has passive meaning here. The second sentence uses a passive infinitive.']
    ]),
    prompts([
      ['Complete with see. “The results were surprising. I was amazed ___ the difference.”','to see','Amazed can take a to-infinitive.'],
      ['Complete with practise. “The students have an opportunity ___ on stage.”','to practise','Opportunity + to + V1 identifies the activity available.'],
      ['Combine using too. “The lecture room was so noisy that I could not hear the speaker.”','The lecture room was too noisy for me to hear the speaker.','Too + adjective + for + person + to + V1.'],
      ['Shorten the sentence starting with it. “Finding a quiet place to study in this building is hard.”','It is hard to find a quiet place to study in this building.','Preparatory it puts the longer infinitive clause later.']
    ]),
    prompts([
      ['Complete with bring. “Can borrowed my charger because he forgot ___ his.”','to bring','Forget to do means the task was left undone.'],
      ['The speakers discussed the timetable and then changed the subject to funding. Rewrite the second part using go on.','They went on to discuss funding.','Go on + to + V1 moves to a different action.'],
      ['Explain the difference. “I meant to let you know.” / “Accepting the offer means travelling every week.”','The first expresses my intention. The second says travelling is a consequence of accepting the offer.','Mean to do = intend. Mean doing = involve.'],
      ['Use propose to write one suggestion and one formal statement of intention about sharing a room.','We propose sharing the room. / We propose to share the room from October.','The -ing pattern suggests a plan. The infinitive can express an intention.']
    ]),
    prompts([
      ['Replace the incorrect form. “We hope finding a cheaper venue.”','We hope to find a cheaper venue.','Hope + to + V1.'],
      ['Correct one verb form. “I would prefer to staying in tonight.” Use the specific-preference pattern taught in the guide.','I would prefer to stay in tonight.','Would prefer + to + V1 is the standard pattern for a specific choice.'],
      ['Keep each subject and fix “to open.” “The rules forbid to open the emergency doors during the test.”','The rules forbid opening the emergency doors during the test.','Without an object naming the person, forbid can take V-ing.'],
      ['Repair the infinitive only. “The climber claims to be reach the summit before sunrise.” The climb ended before the interview.','The climber claims to have reached the summit before sunrise.','The perfect active infinitive puts the completed action before the claim.']
    ]),
    prompts([
      ['Complete with a perfect infinitive. “The car appears ___ (break down) during the night.”','to have broken down','The breakdown happened before the current observation.'],
      ['Give the active pattern and the passive pattern with make. “The teacher made us (read) the notes aloud.” / “We were made (read) the notes aloud.”','read / to read','Active make takes a bare infinitive. Passive be made takes a to-infinitive.'],
      ['Rewrite with “is said.” “People say the crew has been repairing that bridge for weeks.”','The crew is said to have been repairing that bridge for weeks.','The perfect progressive infinitive stresses a period of earlier or continuing activity.'],
      ['Rewrite the reason clause with a perfect passive participle. “Because the hikers had been warned about ice, they took the longer route.”','Having been warned about ice, the hikers took the longer route.','The warning preceded the choice of route and the hikers received it.']
    ])
  ],
  [
    prompts([
      ['Complete with make. “They discussed ___ the end-of-year show shorter.”','making','Discuss + V-ing.'],
      ['Start with “Without …” and keep the meaning. “He left the office and did not switch off the lights.”','Without switching off the lights, he left the office.','Without + V-ing. The subject of left is the understood subject of switching off.'],
      ['Say that you generally like walking more than driving. Start with “I prefer walking …”','I prefer walking to driving.','Use parallel -ing forms with to as a preposition.'],
      ['Use “advise” twice. First recommend booking early without naming a person. Then give that advice to “applicants.”','We advise booking early. / We advise applicants to book early.','Advise + V-ing or advise + object + to + V1.']
    ]),
    prompts([
      ['Complete with get. “It took us an hour ___ to the museum.”','to get','It takes + person + time + to + V1.'],
      ['Complete both versions with apply. “I expect ___ for the role.” / “I expect them ___ for the role.” Who applies?','to apply in both. I apply in the first and they apply in the second.','The object them names the doer of the infinitive.'],
      ['Shorten with whether. “She was unsure whether she should contact the editor.”','She was unsure whether to contact the editor.','Whether + to + V1 can replace the longer clause when the doer is understood.'],
      ['Rewrite using “goal,” then use why not to suggest trying the design tomorrow. “Our aim is that we will finish the design.”','Our goal is to finish the design. / Why not try it tomorrow?','A to-infinitive completes goal after be. A why not suggestion takes the bare infinitive.']
    ]),
    prompts([
      ['Complete with interrupt. “I’m sorry for ___ you during your presentation.”','interrupting','Be sorry for + V-ing apologises for an action.'],
      ['Complete with think. “The backup was missing. I dread ___ what might have happened.”','to think','Dread to think is a common expression for something unpleasant to imagine.'],
      ['Write a sentence with “remember finding” and another with “remember to find.” Explain the time difference.','I remember finding the old diary. / Remember to find your diary before class.','The first is a memory. The second reminds someone to do a task.'],
      ['Someone did not remember a past meeting. Someone else failed to meet a guest at the station. Use forget with meet in both.','He had forgotten meeting the guest before. / He forgot to meet the guest at the station.','Forget doing concerns memory of the event. Forget to do means the action did not happen.']
    ]),
    prompts([
      ['Correct one verb form. “They are considering to move the exam to Monday.”','They are considering moving the exam to Monday.','Consider + V-ing when contemplating an action.'],
      ['Correct one form. “We did not know where buy a replacement ticket.”','We did not know where to buy a replacement ticket.','Where + to + V1.'],
      ['Correct one form. “She is believed to have been win the prize last year.” She won the prize herself.','She is believed to have won the prize last year.','A completed earlier action by the subject needs the perfect active infinitive.'],
      ['Keep the original meaning and repair the opening. “Having finished the final draft, the report was saved by the students.”','Having finished the final draft, the students saved the report.','The implied subject of having finished must be the people who finished it.']
    ]),
    prompts([
      ['Give both possible forms of “improve.” “The situation continued ___.”','improving / to improve','Continue commonly takes either form with little difference in meaning.'],
      ['Complete with a perfect passive infinitive. “The file appears ___ (delete) before the audit began.”','to have been deleted','Perfect passive = to have been + V3.'],
      ['Rewrite as a passive reporting sentence starting with “The river.” “Experts believe the river is getting cleaner.”','The river is believed to be getting cleaner.','The ongoing change takes a progressive infinitive.'],
      ['Combine using a perfect participle. “The designers had been testing the prototype all afternoon. They needed a break.”','Having been testing the prototype all afternoon, the designers needed a break.','Having been + V-ing emphasises the duration of an earlier activity.']
    ])
  ]
];

const ladderQuestions = [
  mc('Core patterns',[
    ['Sal offered ___ the equipment when we finished.','to carry','carrying','carry','to carrying','Offer + to + V1.'],
    ['It was hard to concentrate, so I stopped ___ messages while I was studying.','checking','to checking','check','checked','Stop + V-ing means end an activity.'],
    ['Arda postponed ___ a final decision until he had seen the figures.','making','to make','make','to making','Postpone + V-ing.']
  ]),
  mc('Uses of the infinitive',[
    ['The theatre was closed. We did not know where ___ our tickets.','to collect','collecting','collect','to collecting','Where + to + V1.'],
    ['He was the only participant ___ the recording in time.','to finish','finishing to','finish','to finishing','Only + noun + to-infinitive can shorten a relative clause.'],
    ['The bag was too wide ___ under the seat.','to fit','fitting','fit','to fitting','Too + adjective + to + V1.']
  ]),
  mc('Objects and preferences',[
    ['The policy permits visitors ___ photographs without flash.','to take','taking','take','to taking','Permit + object + to + V1.'],
    ['After a long day, I would prefer ___ my inbox tomorrow.','to check','to checking','check','checked','Would prefer + to + V1.'],
    ['The speakers were made ___ their slides before the event began.','to submit','submitting','submit','to submitting','Passive be made + to + V1.'],
    ['Cem wants me ___ the meeting because he will be late.','to lead','leading','lead','to leading','Want + object + to + V1.']
  ]),
  mc('Meaning in context',[
    ['I was on my way home when I stopped ___ some bread for dinner.','to buy','buying','buy','to buying','Stop to do means pause in order to do a new action.'],
    ['We regret ___ the appointment has been cancelled.','to announce that','announcing to','announce that','to announcing that','Regret to announce introduces unwelcome news.'],
    ['The guide described the history and went on ___ how the lift was installed.','to explain','explained','explain','to explaining','Go on to do moves to a new activity.'],
    ['I can clearly recall it. I remember ___ her at the awards ceremony last year.','meeting','to meet','meet','to meeting','Remember doing recalls something that already happened.']
  ]),
  mc('Advanced YDT structures',[
    ['Records suggest the portrait was restored last winter. It is believed ___ by a local artist.','to have been restored','to have restored','to be restoring','to restoring','The perfect passive infinitive expresses an earlier action received by the portrait.'],
    ['From the noise upstairs, the neighbours seem ___ furniture at the moment.','to be moving','to have been moved','to move yesterday','moving','The progressive infinitive shows what appears to be happening now.'],
    ['The sports hall has a broken light. Choose the version with an -ing form and passive meaning. “The light needs ___.”','replacing','to replace','replace','to replacing','Needs replacing means needs to be replaced.'],
    ['Choose an opening clause that explains why the students were tired. “___ since dawn, the students took a break.”','Having been working','To have worked','Having been worked','To working','The perfect progressive participle highlights earlier activity and duration.']
  ])
];

const confidenceItems = [
  {focus:'PURPOSE',s:'Ela opened the notebook <u>to check the date</u>.',ok:true,fix:'Ela opened the notebook to check the date.',note:'The infinitive explains why she opened it.'},
  {focus:'PREPOSITION',s:'I am interested in <u>to join</u> the school orchestra.',ok:false,fix:'I am interested in joining the school orchestra.',note:'After in, use V-ing.'},
  {focus:'OBJECT + INFINITIVE',s:'The notice reminds members <u>to return the keys</u>.',ok:true,fix:'The notice reminds members to return the keys.',note:'Remind + object + to + V1.'},
  {focus:'PASSIVE INFINITIVE',s:'The candidates expect <u>to be invite</u> to a second interview.',ok:false,fix:'The candidates expect to be invited to a second interview.',note:'Passive infinitive = to be + V3.'},
  {focus:'WHETHER',s:'He cannot decide <u>whether register</u> today.',ok:false,fix:'He cannot decide whether to register today.',note:'Whether can introduce a to-infinitive clause.'},
  {focus:'PREPOSITIONAL TO',s:'The residents objected <u>to having</u> the lights left on all night.',ok:true,fix:'The residents objected to having the lights left on all night.',note:'Object to + V-ing.'},
  {focus:'NEGATIVE INFINITIVE',s:'They warned us <u>not to cross</u> the river after dark.',ok:true,fix:'They warned us not to cross the river after dark.',note:'Warn + object + not to + V1.'},
  {focus:'FORM AFTER A VERB',s:'They managed <u>reaching</u> the shelter just in time.',ok:false,fix:'They managed to reach the shelter just in time.',note:'Manage + to + V1.'},
  {focus:'NOUN + INFINITIVE',s:'We had an opportunity <u>to visit</u> the archive.',ok:true,fix:'We had an opportunity to visit the archive.',note:'Opportunity is commonly followed by a to-infinitive.'},
  {focus:'SUBJECT COMPLEMENT',s:'Her goal is <u>to train</u> as a mechanic.',ok:true,fix:'Her goal is to train as a mechanic.',note:'The infinitive describes her goal.'},
  {focus:'BARE INFINITIVE',s:'The supervisor made us <u>to leave</u> our bags in a locker.',ok:false,fix:'The supervisor made us leave our bags in a locker.',note:'Active make + object + bare V1.'},
  {focus:'A GENERAL PREFERENCE',s:'I prefer reading the news <u>to watching</u> it online.',ok:true,fix:'I prefer reading the news to watching it online.',note:'Use parallel gerunds with prefer + V-ing + to + V-ing.'},
  {focus:'PERFECT INFINITIVE',s:'She claims <u>to have receive</u> an email yesterday.',ok:false,fix:'She claims to have received an email yesterday.',note:'Perfect infinitive = to have + V3.'},
  {focus:'ONGOING ACTIVITY',s:'The birds appear <u>to be nesting</u> on the roof.',ok:true,fix:'The birds appear to be nesting on the roof.',note:'To be + V-ing signals a process in progress.'},
  {focus:'NO NAMED OBJECT',s:'We recommend <u>to book</u> your seats before Friday.',ok:false,fix:'We recommend booking your seats before Friday.',note:'Recommend can take a gerund or a that-clause.'},
  {focus:'NEED + V-ING',s:'The door <u>needs painting</u> before the open day.',ok:true,fix:'The door needs painting before the open day.',note:'Needs painting means needs to be painted.'},
  {focus:'THE DOER OF THE INFINITIVE',s:'I want <u>she to lead</u> the discussion.',ok:false,fix:'I want her to lead the discussion.',note:'Use an object pronoun before the infinitive.'},
  {focus:'PURPOSE OR FINISHED ACTIVITY',s:'We paused <u>to refill</u> our water bottles.',ok:true,fix:'We paused to refill our water bottles.',note:'The infinitive states the reason for the pause.'}
];

const festivalQuestions = prompts([
  ['Say a sentence that starts with an -ing activity and explains a benefit.','Reading widely builds vocabulary.','An -ing subject can name an activity.'],
  ['Use “apologise for” to explain why Mina was sorry about arriving late.','Mina apologised for arriving late.','For + V-ing.'],
  ['Change “Another team will name the winner” using expect and a passive infinitive. Start with “The winner expects …”','The winner expects to be named by another team.','To be named is a simple passive infinitive.'],
  ['Say why two students moved their desks using a purpose infinitive.','They moved their desks to work together.','A purpose infinitive answers why.'],
  ['Say what a guide tells passengers to avoid doing. Use tell + object + not.','The guide tells passengers not to leave their bags unattended.','Tell + object + not to + V1.'],
  ['Change “Going by train takes thirty minutes” using it takes.','It takes thirty minutes to go by train.','It takes + time + to + V1.'],
  ['Ask a classmate for advice using which + to-infinitive.','Can you tell me which book to read first?','A question word can introduce an infinitive clause.'],
  ['Talk about a future goal using “My goal is …”','My goal is to learn to sail.','A to-infinitive can be a subject complement.'],
  ['Describe a skill using “the ability …”','She has the ability to explain difficult material clearly.','Ability + to + V1.'],
  ['Use “stopped to” to name something you did on your way home.','I stopped to buy some fruit on my way home.','Stop + to + V1 names what you paused to do.'],
  ['Use travelling in a sentence to show what accepting a job would involve.','Accepting the job would mean travelling every week.','Mean + V-ing = involve.'],
  ['Suggest a different way of learning a difficult phrase. Use “try” with an -ing form.','Try recording yourself saying the phrase.','Try doing tests a possible method.'],
  ['Say that you feel bad about missing an opportunity. Start “I regret …”','I regret missing the opportunity to apply.','Regret doing refers to an earlier action.'],
  ['Tell your group to remember a task they must complete tomorrow.','Remember to bring your permission slips tomorrow.','Remember to do concerns a task to be done.'],
  ['Use first + a to-infinitive to describe a school competition.','Cansu was the first student to finish the puzzle.','First + noun + to + V1.'],
  ['Describe what the group seems to be doing right now.','The group seems to be working on the next clue.','To be + V-ing describes an action in progress.'],
  ['Say what a damaged object needs. Use an -ing form with passive meaning.','The broken window needs replacing.','Needs replacing = needs to be replaced.'],
  ['Recommend a study activity using an -ing form.','I recommend reading the answer explanations carefully.','Recommend + V-ing.'],
  ['Suggest a simple action with why not.','Why not check the timetable first?','Use a bare infinitive in a why not suggestion.'],
  ['Compare how you usually spend your free time. Use “prefer … to …” with two gerunds.','I prefer drawing to playing video games.','Use parallel -ing forms.'],
  ['Tell someone that you do not know whether you should enrol. Use a shortened clause.','I do not know whether to enrol.','Whether + to + V1.'],
  ['Report an earlier action that a team claims it did. Use a perfect infinitive.','The team claims to have found another solution.','To have + V3 marks the earlier action.']
]);

const mogulQuestions = prompts([
  ['Supply the full pattern. “The council invited the architects ___ (submit) their designs.”','to submit','Invite + object + to + V1.'],
  ['Supply the full pattern. “The garden needs ___ (water).” Use a gerund with passive meaning.','watering','Needs watering = needs to be watered.'],
  ['Complete with train. “Lena chose ___ as a volunteer after school.”','to train','Choose + to + V1.'],
  ['Finish with check. “We stopped at the corner ___ the map.”','to check','The to-infinitive expresses purpose.'],
  ['Say the form of travel. “We were looking forward to ___ by boat.”','travelling','The to in look forward to is a preposition. “Traveling” also works in American spelling.'],
  ['Finish with reduce. “The best way ___ waste is to buy less.”','to reduce','Way can take a to-infinitive.'],
  ['Supply the form of apply. “The club’s members are reluctant ___ for extra funding.”','to apply','Reluctant + to + V1.'],
  ['Give the form of draw. “We need another hour ___ the final plans.”','to draw','The infinitive explains the purpose of the extra hour.'],
  ['Fill the gap after the object. “The sign warned us ___ (not / touch) the wet paint.”','not to touch','Warn + object + not to + V1.'],
  ['Give a perfect infinitive of design. “She claims ___ the original poster in 2019.”','to have designed','The design predates the claim.'],
  ['Give the passive infinitive of renovate. “The hall is scheduled ___ in August.”','to be renovated','The hall receives the action.'],
  ['Finish with write. “Nora spent the afternoon ___ a book review.”','writing','Spend time + V-ing.'],
  ['Complete with make. “The supplier appears ___ mistakes at the moment.” Use the progressive infinitive.','to be making','To be + V-ing indicates an ongoing process.'],
  ['Complete using pack. “Please remember ___ your badge tomorrow.”','to pack','Remember to do refers to a future task.'],
  ['Finish with borrow. “The library gave us permission ___ its tablet.”','to borrow','Permission + to + V1.'],
  ['Use guide twice. “The centre allows ___ outside.” / “The centre allows volunteers ___ visitors.”','guiding / to guide','Allow + V-ing without an object, or allow + object + to + V1.'],
  ['Complete with leave. “The museum attendant told us ___ by the side entrance.”','to leave','Tell + object + to + V1.'],
  ['Supply a perfect passive infinitive. “The books seem ___ (deliver) before the office opened.”','to have been delivered','The earlier delivery was done to the books.']
]);
