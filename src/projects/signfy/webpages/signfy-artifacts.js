// Original PDF artwork and screen exports. Source pixels are preserved in full-size files.
const picture = (stem, title, caption, basis, extension = 'png') => ({
  image: `/projects/signfy/images/${stem}.webp`,
  fullSize: `/projects/signfy/images/${stem}.${extension}`,
  title,
  alt: `${title}: ${caption}`,
  caption,
  basis,
  ...((stem.startsWith('initial-screen-') || stem === 'presentation-translate-original') ? { kind: 'phone' } : {}),
});
const early = (page, title, caption) => picture(
  `initial-screen-${String(page).padStart(2, '0')}`, title, caption,
  `Original annotated screen · Initial design.pdf, page ${page}`,
);

export const signfyArtifacts = {
  personas: [
    picture('persona-mark-jenny-original', 'Mark & Jenny', 'Keeping a conversation going when they communicate in different ways.', 'Original persona design · Signfy page.pdf'),
    picture('persona-miller-original', 'Miller', 'Communicating with his sister when a sign is difficult to recall.', 'Original persona design · Signfy page.pdf'),
    picture('persona-henry-rose-original', 'Henry & Rose', 'Learning sign language to communicate with their child.', 'Original persona design · Signfy page.pdf'),
    picture('persona-lily-original', 'Lily', 'Making everyday conversations more comfortable at work.', 'Original persona design · Signfy page.pdf'),
  ],
  sketches: [
    early(1, 'An early entry question', 'The first exploration asked whether signing was the user’s primary way to communicate.'),
    early(2, 'Map the translator controls', 'I marked the character, input area, microphone, language choice, and navigation.'),
    early(5, 'Explore the opposite direction', 'The Convert concept placed a camera view above the proposed text output and recording action.'),
  ],
  wireframes: [
    early(3, 'Send an input', 'I put a send action beside the translator’s input and output areas.'),
    early(4, 'Type a sentence', 'The keyboard occupied part of the screen when the text field was open.'),
    early(6, 'Find a conversation', 'Inbox combined search, recent contacts, and message history.'),
    early(7, 'Move from chat to a call', 'The conversation view kept the video-call action at the top.'),
    early(8, 'Start the call', 'The early call state separated ending the call from its video action.'),
    early(9, 'Read alongside the call', 'A translated-text area sat below the call view in the annotated concept.'),
    early(10, 'Choose a lesson', 'I grouped lessons by topic and added a place to open the daily lesson.'),
  ],
  inspiration: [
    picture('theme-board-original', 'Original theme references', 'The reference board explored character-based signing, language choice, learning, and communication modes.', 'Original reference board · UX Theme, page 4'),
  ],
  presentation: picture('presentation-translate-original', 'Translate: presentation design', 'In the presentation version, Translate had a clear heading, text and microphone input, a language selector, and green navigation feedback.', 'Original prototype screen · Final presentation, page 5', 'jpg'),
  showcase: [
    picture('presentation-translate-original', 'Translate: presentation design', 'A character visualization sat above text and microphone input, with Translate highlighted in the shared navigation.', 'Original prototype screen · Final presentation, page 5', 'jpg'),
    early(4, 'Text input: early state', 'The layout kept the sign-visualization area visible above the keyboard during text entry.'),
    early(5, 'Convert: early state', 'This design paired camera-based sign input with a proposed text and speech output area.'),
    early(6, 'Inbox: early state', 'The Inbox design let users find a contact or previous conversation before starting a chat or call.'),
    early(9, 'Video call: early state', 'The early design showed where translated text could appear during a call.'),
    early(10, 'Tutorial: early state', 'Tutorial was available from the main navigation and offered a choice of topics.'),
  ],
};
