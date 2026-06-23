# Web Development Project 3 - Spanish Travel Phrases

Submitted by: **George**

This web app: **helps users study Spanish travel phrases with clickable flashcards, answer checking, and ordered previous/next navigation.**

Time spent: **5** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The user can submit a guess into an input box before seeing the flipside of a card**
  - [x] Application features a clearly labeled input box with a submit button where users can type in a guess
  - [x] Clicking on the submit button with an incorrect answer shows visual feedback that it is wrong
  - [x] Clicking on the submit button with a correct answer shows visual feedback that it is correct
- [x] **The user can navigate through an ordered list of cards**
  - [x] A forward/next button displayed on the card navigates to the next card in a set sequence when clicked
  - [x] A previous/back button displayed on the card returns to the previous card in the set sequence when clicked
  - [x] Both the next and back buttons show when the user is at the beginning or end of the list and do not allow wrap-around navigation

The following **optional** features are implemented:

- [x] Answer checking supports fuzzy matching for close misspellings.
- [x] The card resets to the front side when users move to a different card.

The following **additional** features are implemented:

- [x] Spanish answers include pronunciation hints after the card is flipped.
- [x] The app shows the current card number and total card count.
- [x] Cards include category labels to show what kind of phrase is being studied.

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with ...

## Notes

The main challenge was adding fuzzy answer matching while keeping the app behavior predictable. The answer checker now ignores case and punctuation, and it accepts close spellings using edit distance.

## License

    Copyright 2026 George

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
