/* Notice templates N1 to N14, English and French. N2 is retired. {{field}} = merge field. */
const NT = {
  N1: {
    to: 't', cc: 'std',
    en: { s: 'Your evaluation at {{school}}, contract starting {{contract_start}}', b: [
      'Hello {{first_name}},',
      'Your contract at {{school}}, starting {{contract_start}}, is due for an evaluation. It will be carried out by {{evaluator_name}} and is based on the Ministry\'s reference framework of professional competencies.',
      '{{evaluator_name}} will meet with you to review the process, and you can share your reflections and proposed actions. Once the evaluation is complete, it will be shared with you, and you will have 5 business days to respond.',
      'Open your evaluation file: {{link}}'] },
    fr: { s: 'Votre évaluation à {{school}}, contrat débutant le {{contract_start}}', b: [
      'Bonjour {{first_name}},',
      'Votre contrat à {{school}}, qui débute le {{contract_start}}, doit faire l’objet d’une évaluation. Elle sera réalisée par {{evaluator_name}} et s’appuie sur le Référentiel de compétences professionnelles de la profession enseignante du ministère de l’Éducation.',
      '{{evaluator_name}} vous rencontrera afin de passer en revue le processus, et vous pourrez faire part de vos réflexions et de vos actions proposées. Une fois l’évaluation terminée, elle vous sera transmise, et vous disposerez de 5 jours ouvrables pour y répondre.',
      'Ouvrir votre dossier d’évaluation : {{link}}'] }
  },
  N3: {
    to: 't', cc: 'std',
    en: { s: 'Evaluation cancelled: contract at {{school}}', b: [
      'Hello {{first_name}},',
      'Your contract at {{school}} ended on {{contract_end}}, before reaching 40 school days. No evaluation is required for this contract, and the evaluation notice sent on {{notice_date}} is cancelled. No action is needed from you.',
      'If the contract is extended past 40 school days, you will be notified that an evaluation is required.'] },
    fr: { s: 'Évaluation annulée : contrat à {{school}}', b: [
      'Bonjour {{first_name}},',
      'Votre contrat à {{school}} s’est terminé le {{contract_end}}, avant d’atteindre 40 jours de classe. Aucune évaluation n’est requise pour ce contrat, et l’avis d’évaluation envoyé le {{notice_date}} est annulé. Aucune action n’est nécessaire de votre part.',
      'Si le contrat est prolongé au-delà de 40 jours de classe, un avis vous sera transmis pour vous informer qu’une évaluation est requise.'] }
  },
  N4: {
    to: 't', cc: 'meet',
    en: { s: 'Evaluation now required: contract at {{school}}', b: [
      'Hello {{first_name}},',
      'Your contracts at {{school}} this school year now add up to {{running_total}} school days, which is more than 40, so an evaluation is now required. It will be carried out by {{evaluator_name}} and is based on the Ministry\'s reference framework of professional competencies.',
      '{{evaluator_name}} will meet with you to review the process, and you can share your reflections and proposed actions. Once the evaluation is complete, it will be shared with you, and you will have 5 business days to respond.',
      'Open your evaluation file: {{link}}'] },
    fr: { s: 'Évaluation maintenant requise : contrat à {{school}}', b: [
      'Bonjour {{first_name}},',
      'Vos contrats à {{school}} pour cette année scolaire totalisent maintenant {{running_total}} jours de classe, ce qui dépasse 40 jours; une évaluation est donc requise. Elle sera réalisée par {{evaluator_name}} et s’appuie sur le Référentiel de compétences professionnelles de la profession enseignante du ministère de l’Éducation.',
      '{{evaluator_name}} vous rencontrera afin de passer en revue le processus, et vous pourrez faire part de vos réflexions et de vos actions proposées. Une fois l’évaluation terminée, elle vous sera transmise, et vous disposerez de 5 jours ouvrables pour y répondre.',
      'Ouvrir votre dossier d’évaluation : {{link}}'] }
  },
  N5: {
    to: 't', cc: 'std',
    en: { s: 'Your evaluation has been shared with you', b: [
      'Hello {{first_name}},',
      '{{evaluator_name}} has completed your evaluation and shared it with you. Please read it, add your comments and proposed actions, and confirm that the meetings took place and that the notes reflect the discussions.',
      'You have 5 business days, until {{response_deadline}}. If you have not confirmed by then, the evaluation will be treated as confirmed. After that date, comments can no longer be added.',
      'Open your evaluation file: {{link}}'] },
    fr: { s: 'Votre évaluation vous a été transmise', b: [
      'Bonjour {{first_name}},',
      '{{evaluator_name}} a terminé votre évaluation et vous l’a transmise. Veuillez en prendre connaissance, y ajouter vos commentaires et vos actions proposées, puis confirmer que les rencontres ont eu lieu et que les notes reflètent les discussions.',
      'Vous disposez de 5 jours ouvrables, soit jusqu’au {{response_deadline}}. Si vous ne l’avez pas confirmée d’ici là, l’évaluation sera réputée confirmée. Après cette date, il ne sera plus possible d’y ajouter des commentaires.',
      'Ouvrir votre dossier d’évaluation : {{link}}'] }
  },
  N6: {
    to: 't', cc: 'std',
    en: { s: 'Where your evaluation stands', b: [
      'Hello {{first_name}},',
      'The first round of your evaluation is complete: the classroom visit and the debrief meeting held on {{meeting_date}}.',
      'Next step: the second round, expected by {{window_2_end}}.',
      'You do not need to respond now. When your completed evaluation is shared with you, you will have 5 business days to respond.',
      'Open your evaluation file: {{link}}'] },
    fr: { s: 'Où en est votre évaluation', b: [
      'Bonjour {{first_name}},',
      'La première phase de votre évaluation est terminée : la visite en classe et la rencontre de rétroaction tenue le {{meeting_date}}.',
      'Prochaine étape : la deuxième phase, prévue d’ici le {{window_2_end}}.',
      'Vous n’avez pas à répondre maintenant. Lorsque votre évaluation terminée vous sera transmise, vous disposerez de 5 jours ouvrables pour y répondre.',
      'Ouvrir votre dossier d’évaluation : {{link}}'] }
  },
  N7: {
    to: 'e', cc: 'none',
    en: { s: '{{teacher_name}} has responded to the evaluation', b: [
      'Hello {{first_name}},',
      '{{teacher_name}} responded to the evaluation on {{response_date}} and confirmed it. Please review the response and confirm. Once you have confirmed, the evaluation is locked.',
      'Open the evaluation: {{link}}'] },
    fr: { s: '{{teacher_name}} a répondu à l’évaluation', b: [
      'Bonjour {{first_name}},',
      '{{teacher_name}} a répondu à l’évaluation le {{response_date}} et l’a confirmée. Veuillez prendre connaissance de la réponse et confirmer à votre tour. Une fois votre confirmation donnée, l’évaluation est verrouillée.',
      'Ouvrir l’évaluation : {{link}}'] }
  },
  N8: {
    to: 't', cc: 'std',
    en: { s: 'Your evaluation is treated as confirmed', b: [
      'Hello {{first_name}},',
      'The 5 business day response period for your evaluation ended on {{response_deadline}}, and no confirmation was recorded. As stated when the evaluation was shared with you, it is now treated as confirmed, and comments can no longer be added.',
      'The evaluation will be locked once {{evaluator_name}} has confirmed it. You can view it here: {{link}}',
      'If you have questions about the closing of your evaluation, contact {{hr_contact}}.'] },
    fr: { s: 'Votre évaluation est réputée confirmée', b: [
      'Bonjour {{first_name}},',
      'La période de réponse de 5 jours ouvrables pour votre évaluation s’est terminée le {{response_deadline}}, et aucune confirmation n’a été enregistrée. Comme indiqué lorsque l’évaluation vous a été transmise, elle est maintenant réputée confirmée, et il n’est plus possible d’y ajouter des commentaires.',
      'L’évaluation sera verrouillée dès que {{evaluator_name}} l’aura confirmée. Vous pouvez la consulter ici : {{link}}',
      'Pour toute question sur la clôture de votre évaluation, communiquez avec {{hr_contact}}.'] }
  },
  N9: {
    to: 't', cc: 'std',
    en: { s: 'Your evaluation is complete and locked', b: [
      'Hello {{first_name}},',
      'Your evaluation for {{contract_or_year}} was completed and locked on {{lock_date}}. It can no longer be edited. You can view and print a copy here: {{link}}',
      'If you have questions about your evaluation, contact {{hr_contact}}.'] },
    fr: { s: 'Votre évaluation est terminée et verrouillée', b: [
      'Bonjour {{first_name}},',
      'Votre évaluation pour {{contract_or_year}} a été terminée et verrouillée le {{lock_date}}. Elle ne peut plus être modifiée. Vous pouvez en consulter et en imprimer une copie ici : {{link}}',
      'Pour toute question sur votre évaluation, communiquez avec {{hr_contact}}.'] }
  },
  N10: {
    to: 't', cc: 'rem',
    en: { s: 'Your next evaluation: a detailed evaluation of specific competencies', b: [
      'Hello {{first_name}},',
      'Following your evaluation of {{previous_evaluation_date}}, these competencies were identified as areas of concern:',
      '{{competency_list}}',
      'Your next evaluation, starting {{start_date}}, will be a detailed evaluation (in-depth evaluation) limited to these competencies. It will be carried out next school year and includes two classroom visits.',
      'What to do now: draft your professional development plan in the tool, including how you plan to use your PD time and the PD you propose within the professional development requirements. [Plan due date: to be confirmed]',
      'When the evaluation is complete, it will be shared with you, and you will have 5 business days to respond.',
      'Open your evaluation file: {{link}}',
      'If you have questions, contact {{hr_contact}}.'] },
    fr: { s: 'Votre prochaine évaluation : une évaluation approfondie de compétences précises', b: [
      'Bonjour {{first_name}},',
      'À la suite de votre évaluation du {{previous_evaluation_date}}, les compétences suivantes ont été relevées comme des domaines de préoccupation :',
      '{{competency_list}}',
      'Votre prochaine évaluation, qui débute le {{start_date}}, sera une évaluation approfondie (évaluation approfondie) limitée à ces compétences. Elle sera menée l’année scolaire prochaine et comprend deux visites en classe.',
      'À faire dès maintenant : rédigez votre plan de développement professionnel dans l’outil, en indiquant comment vous prévoyez utiliser votre temps de perfectionnement et le perfectionnement que vous proposez dans le cadre des exigences en matière de développement professionnel. [Date d’échéance du plan : à confirmer]',
      'Lorsque l’évaluation sera terminée, elle vous sera transmise, et vous disposerez de 5 jours ouvrables pour y répondre.',
      'Ouvrir votre dossier d’évaluation : {{link}}',
      'Pour toute question, communiquez avec {{hr_contact}}.'] }
  },
  N11: {
    review: true, to: 't', cc: 'rem',
    en: { s: 'Outcome of your in-depth evaluation', b: [
      'Hello {{first_name}},',
      'Your in-depth evaluation is complete. The outcome for each competency:',
      '{{outcome_list}}',
      'Proficient or Distinguished: you leave the in-depth evaluation for that competency. Basic: you stay on the in-depth evaluation for that competency. Unsatisfactory: you stay on the in-depth evaluation for that competency, and a meeting is being arranged (separate notice).',
      '{{next_step}}',
      'Open your evaluation file: {{link}}'] },
    fr: { s: 'Résultat de votre évaluation approfondie', b: [
      'Bonjour {{first_name}},',
      'Votre évaluation approfondie est terminée. Voici le résultat pour chaque compétence :',
      '{{outcome_list}}',
      'Compétent ou Distingué : vous quittez l’évaluation approfondie pour cette compétence. De base : vous demeurez en évaluation approfondie pour cette compétence. Insatisfaisant : vous demeurez en évaluation approfondie pour cette compétence, et une rencontre est en cours d’organisation (avis distinct).',
      '{{next_step}}',
      'Ouvrir votre dossier d’évaluation : {{link}}'] }
  },
  N12: {
    review: true, to: 't', cc: 'meet',
    en: { s: 'Meeting required: review of your in-depth evaluation', b: [
      'Hello {{first_name}},',
      'One or more competencies were rated Unsatisfactory in the in-depth evaluation: {{competency_list}}.',
      'A meeting with Human Resources and your principal will be held to review the evaluation and the plan for the next school year. {{adhr_name}} will contact you to set the date.',
      '[Wording on union representation, if required: to be added by HR or Legal.]',
      'Open the evaluation: {{link}}'] },
    fr: { s: 'Rencontre requise : examen de votre évaluation approfondie', b: [
      'Bonjour {{first_name}},',
      'Une ou plusieurs compétences ont été cotées Insatisfaisant dans l’évaluation approfondie : {{competency_list}}.',
      'Une rencontre avec les Ressources humaines et la direction de l’école aura lieu afin d’examiner l’évaluation et le plan pour la prochaine année scolaire. {{adhr_name}} communiquera avec vous pour fixer la date.',
      '[Libellé sur la représentation syndicale, au besoin : à ajouter par les Ressources humaines ou les Services juridiques.]',
      'Ouvrir l’évaluation : {{link}}'] }
  },
  N13: {
    review: true, to: 'e', cc: 'none',
    en: { s: 'Visit window closing: {{teacher_name}}', b: [
      'Hello {{first_name}},',
      'The {{visit_number}} visit window for {{teacher_name}} ({{school}}) ends on {{window_end}}, in about {{days_left}} school days, and no visit is recorded yet. The windows are guiding principles, so this is a reminder only.',
      'Open the evaluation: {{link}}'] },
    fr: { s: 'Fin prochaine de la période de visite : {{teacher_name}}', b: [
      'Bonjour {{first_name}},',
      'La période de la {{visit_number}} visite pour {{teacher_name}} ({{school}}) se termine le {{window_end}}, dans environ {{days_left}} jours de classe, et aucune visite n’est encore consignée. Les périodes sont des principes directeurs; il s’agit donc seulement d’un rappel.',
      'Ouvrir l’évaluation : {{link}}'] }
  },
  N14: {
    to: 't', cc: 'std',
    en: { s: 'No second visit needed for your evaluation', b: [
      'Hello {{first_name}},',
      'The first round of your evaluation is complete, and {{evaluator_name}} has decided that a second visit is not needed. Your evaluation will now be completed and shared with you. You will then have 5 business days to respond.',
      'Open your evaluation file: {{link}}'] },
    fr: { s: 'Aucune deuxième visite n’est nécessaire pour votre évaluation', b: [
      'Bonjour {{first_name}},',
      'La première phase de votre évaluation est terminée, et {{evaluator_name}} a décidé qu’une deuxième visite n’est pas nécessaire. Votre évaluation sera maintenant complétée et vous sera transmise. Vous disposerez alors de 5 jours ouvrables pour y répondre.',
      'Ouvrir votre dossier d’évaluation : {{link}}'] }
  },
  N18: {
    review: true, to: 'e', cc: 'vp',
    en: { s: 'Reminder: confirm {{teacher_name}}\u2019s evaluation', b: [
      'Hello {{first_name}},',
      'The response period for {{teacher_name}}\u2019s evaluation ended on {{deadline}}. The file stays open until you confirm it.',
      'Open the evaluation file: {{link}}'] },
    fr: { s: 'Rappel : confirmer l\u2019\u00e9valuation de {{teacher_name}}', b: [
      'Bonjour {{first_name}},',
      'La p\u00e9riode de r\u00e9ponse pour l\u2019\u00e9valuation de {{teacher_name}} s\u2019est termin\u00e9e le {{deadline}}. Le dossier reste ouvert tant que vous ne l\u2019avez pas confirm\u00e9.',
      'Ouvrir le dossier d\u2019\u00e9valuation : {{link}}'] }
  },
  N19: {
    to: 't', cc: 'rem',
    en: { s: 'Outcome of your evaluation at {{school}}', b: [
      'Hello {{first_name}},',
      'Your evaluation for the contract starting {{start_date}} is complete. The result is an unsuccessful evaluation. These competencies were identified as areas of concern:',
      '{{competency_list}}',
      '{{priority_list_note}}',
      'Your evaluation is now shared with you. You have 5 business days to respond, until {{response_deadline}}.',
      'Open your evaluation file: {{link}}',
      'If you have questions, contact {{hr_contact}}.'] },
    fr: { s: 'R\u00e9sultat de votre \u00e9valuation \u00e0 {{school}}', b: [
      'Bonjour {{first_name}},',
      'Votre \u00e9valuation pour le contrat d\u00e9butant le {{start_date}} est termin\u00e9e. Le r\u00e9sultat est une \u00e9valuation non r\u00e9ussie. Les comp\u00e9tences suivantes ont \u00e9t\u00e9 relev\u00e9es comme des domaines de pr\u00e9occupation :',
      '{{competency_list}}',
      '{{priority_list_note}}',
      'Votre \u00e9valuation vous est maintenant transmise. Vous disposez de 5 jours ouvrables pour y r\u00e9pondre, soit jusqu\u2019au {{response_deadline}}.',
      'Ouvrir votre dossier d\u2019\u00e9valuation : {{link}}',
      'Pour toute question, communiquez avec {{hr_contact}}.'] }
  }
  ,N20: {
    review: true, to: 'e', cc: 'none',
    en: { s: 'Professional development plan submitted: {{teacher_name}}', b: [
      'Hello {{first_name}},',
      '{{teacher_name}} has submitted a proposed professional development plan for the school year. Please review it and confirm it within 10 business days, by {{pd_deadline}}.',
      'Open the professional development plan: {{link}}'] },
    fr: { s: 'Plan de perfectionnement professionnel soumis : {{teacher_name}}', b: [
      'Bonjour {{first_name}},',
      '{{teacher_name}} a soumis un plan de perfectionnement professionnel proposé pour l’année scolaire. Veuillez l’examiner et le confirmer dans les 10 jours ouvrables, soit d’ici le {{pd_deadline}}.',
      'Ouvrir le plan de perfectionnement professionnel : {{link}}'] }
  },
  N21: {
    to: 't', cc: 'vp',
    en: { s: 'Your professional development plan for the school year is confirmed', b: [
      'Hello {{first_name}},',
      '{{evaluator_name}} has reviewed and confirmed your professional development plan for the school year. You can read it in your file. Notes from follow-up meetings will be added there.',
      'Open your professional development plan: {{link}}'] },
    fr: { s: 'Votre plan de perfectionnement professionnel pour l’année scolaire est confirmé', b: [
      'Bonjour {{first_name}},',
      '{{evaluator_name}} a examiné et confirmé votre plan de perfectionnement professionnel pour l’année scolaire. Vous pouvez le consulter dans votre dossier. Les notes des rencontres de suivi y seront ajoutées.',
      'Ouvrir votre plan de perfectionnement professionnel : {{link}}'] }
  },
  N22: {
    to: 't', cc: 'none',
    en: { s: 'A follow-up meeting note was added to your file', b: [
      'Hello {{first_name}},',
      '{{evaluator_name}} added a note from a follow-up meeting.',
      'Open your file: {{link}}'] },
    fr: { s: 'Une note de rencontre de suivi a été ajoutée à votre dossier', b: [
      'Bonjour {{first_name}},',
      '{{evaluator_name}} a ajouté une note d’une rencontre de suivi.',
      'Ouvrir votre dossier : {{link}}'] }
  },
  N28: {
    to: 'e', cc: 'vp',
    en: { s: 'April 30 passed: complete {{teacher_name}}\u2019s evaluation by May 31', b: [
      'Hello {{first_name}},',
      'The April 30 deadline has passed and the evaluation of {{teacher_name}} is not complete. You have until May 31 to finish it. If it is still open after May 31, it will be marked incomplete.',
      'Open the evaluation file: {{link}}'] },
    fr: { s: 'Le 30 avril est pass\u00e9 : terminer l\u2019\u00e9valuation de {{teacher_name}} avant le 31 mai', b: [
      'Bonjour {{first_name}},',
      'La date limite du 30 avril est pass\u00e9e et l\u2019\u00e9valuation de {{teacher_name}} n\u2019est pas termin\u00e9e. Vous avez jusqu\u2019au 31 mai pour la terminer. Si elle est toujours ouverte apr\u00e8s le 31 mai, elle sera marqu\u00e9e incompl\u00e8te.',
      'Ouvrir le dossier d\u2019\u00e9valuation : {{link}}'] }
  },
  N29: {
    to: 'hr', cc: 'std',
    en: { s: 'Incomplete evaluation to confirm: {{teacher_name}}', b: [
      'Hello {{hr_first_name}},',
      'The evaluation of {{teacher_name}} ({{contract_or_year}}) at {{school}} was not completed by the deadline. The tool has marked it as incomplete, as a draft. Please confirm the status in the HR window.',
      'Open the evaluation file: {{link}}'] },
    fr: { s: '\u00c9valuation incompl\u00e8te \u00e0 confirmer : {{teacher_name}}', b: [
      'Bonjour {{hr_first_name}},',
      'L\u2019\u00e9valuation de {{teacher_name}} ({{contract_or_year}}) \u00e0 {{school}} n\u2019a pas \u00e9t\u00e9 termin\u00e9e avant la date limite. L\u2019outil l\u2019a marqu\u00e9e incompl\u00e8te, \u00e0 titre d\u2019\u00e9bauche. Veuillez confirmer le statut dans la fen\u00eatre des RH.',
      'Ouvrir le dossier d\u2019\u00e9valuation : {{link}}'] }
  },
  N24: {
    to: 't', cc: 'prin',
    en: { s: 'Your evaluator replied to your comments', b: [
      'Hello {{first_name}},',
      '{{evaluator_name}} added a reply to the comments you made on your evaluation. You can read it in your file.',
      'Open your evaluation file: {{link}}'] },
    fr: { s: 'La personne qui vous évalue a répondu à vos commentaires', b: [
      'Bonjour {{first_name}},',
      '{{evaluator_name}} a ajouté une réponse aux commentaires que vous avez formulés sur votre évaluation. Vous pouvez la lire dans votre dossier.',
      'Ouvrir votre dossier d’évaluation : {{link}}'] }
  },
  N25: {
    to: 't', cc: 'meet',
    en: { s: 'Your in-depth evaluation continues next year', b: [
      'Hello {{first_name}},',
      'Because of your absence of more than 80 school days during your in-depth evaluation, your evaluation will continue next year and a new in-depth evaluation plan will be set up. {{evaluator_name}} will contact you about it.',
      'Open your evaluation file: {{link}}'] },
    fr: { s: 'Votre évaluation approfondie se poursuit l’an prochain', b: [
      'Bonjour {{first_name}},',
      'En raison de votre absence de plus de 80 jours de travail pendant votre évaluation approfondie, celle-ci se poursuivra l’an prochain et un nouveau plan de soutien sera établi. {{evaluator_name}} communiquera avec vous à ce sujet.',
      'Ouvrir votre dossier d’évaluation : {{link}}'] }
  },
  N27: {
    to: 't', cc: 'std',
    en: { s: 'Your evaluation: additional steps required', b: [
      'Hello {{first_name}},',
      'After the first round of your evaluation, {{evaluator_name}} needs to look again at some competencies.',
      '{{repeat_steps}}',
      'These are the competencies that will be revisited:',
      '{{repeat_list}}',
      'Your latest rating for each competency is the one that counts. Everything must be completed by {{visits_end}}, and {{evaluator_name}} will contact you to schedule it.',
      'Open your evaluation file: {{link}}'] },
    fr: { s: 'Votre évaluation : étapes supplémentaires requises', b: [
      'Bonjour {{first_name}},',
      'À la suite du premier cycle de votre évaluation, {{evaluator_name}} doit examiner de nouveau certaines compétences.',
      '{{repeat_steps}}',
      'Voici les compétences qui seront revues :',
      '{{repeat_list}}',
      'Votre cote la plus récente pour chaque compétence est celle qui compte. Tout doit être terminé d’ici le {{visits_end}}, et {{evaluator_name}} communiquera avec vous pour le planifier.',
      'Ouvrir votre dossier d’évaluation : {{link}}'] }
  },
  N26: {
    to: 't', cc: 'std',
    en: { s: 'An additional visit is required: {{teacher_name}}', b: [
      'Hello {{first_name}},',
      'After the first visit and the professional conversation, the ratings for your evaluation show an area that needs a closer look. A second classroom visit and a second professional conversation will take place. All visits, conversations and debriefs must be done by {{visits_end}}. {{evaluator_name}} will contact you to schedule them.',
      'Open your evaluation file: {{link}}'] },
    fr: { s: 'Une visite supplémentaire est requise : {{teacher_name}}', b: [
      'Bonjour {{first_name}},',
      'À la suite de la première visite et de la conversation professionnelle, les cotes de votre évaluation font ressortir un aspect à examiner de plus près. Une deuxième visite en classe et une deuxième conversation professionnelle auront lieu. Toutes les visites, conversations et rencontres de rétroaction doivent être terminées d’ici le {{visits_end}}. {{evaluator_name}} communiquera avec vous pour les planifier.',
      'Ouvrir votre dossier d’évaluation : {{link}}'] }
  }
};
const NNAME = { N1: 'Evaluation notice', N3: 'Evaluation cancelled', N4: 'Evaluation now required', N5: 'Evaluation shared with the teacher', N6: 'Where your evaluation stands', N7: 'Teacher has responded', N8: 'Treated as confirmed', N9: 'Evaluation locked', N10: 'In-depth evaluation notice (E1, E2)', N11: 'In-depth evaluation outcome', N12: 'Meeting with HR', N13: 'Visit window reminder', N14: 'Second visit waived', N18: 'Reminder to confirm', N19: 'Unsuccessful evaluation (E3, E4, E8)', N20: 'Professional development plan submitted', N21: 'Professional development plan confirmed', N22: 'Follow-up meeting note added', N26: 'Additional visit required', N27: 'Repeat required (in-depth evaluation)', N24: 'Reply to your comments', N25: 'In-depth evaluation continues next year', N28: 'April 30 passed', N29: 'Incomplete evaluation to confirm' };
