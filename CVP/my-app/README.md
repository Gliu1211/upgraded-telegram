# Web Development Project 4 - Museum Stumble

Submitted by: **George**

This web app: **lets users discover random artwork from The Metropolitan Museum of Art Collection API and filter future discoveries with a clickable ban list.**

Time spent: **6** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Application features a button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data**
  - The app displays artist, culture, department, and medium for each artwork.
- [x] **Only one item/data from API call response is viewable at a time and at least one image is displayed per API call**
  - A single artwork is shown at a time.
  - Displayed attributes are taken directly from the displayed artwork object.
  - Results without images are skipped.
- [x] **API call response results should appear random to the user**
  - The Discover button chooses a random object ID from a large image-bearing search result.
- [x] **Clicking on a displayed value for one attribute adds it to a displayed ban list**
  - All displayed attribute values are clickable.
  - Clicking a result attribute immediately adds it to the ban list.
  - Clicking an attribute in the ban list immediately removes it.
- [x] **Attributes on the ban list prevent further images/API results with that attribute from being displayed**
  - The app retries random results and skips any artwork with a banned attribute value.
  - [x] _To ensure an accurate grade, the recording should show that clicking an attribute in the ban list immediately removes it._

The following **optional** features are implemented:

- [x] Multiple types of attributes are clickable and can be added to the ban list.
- [ ] Users can see a stored history of their previously displayed results from this session.

The following **additional** features are implemented:

- [x] The app links to the museum record for the displayed artwork.
- [x] The app displays loading and error states for API requests.
- [x] The app retries several random results when banned attributes are encountered.

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with ScreenToGif.

## Notes

The main challenge was working with a broad museum API where search results and object details are separate requests. The app first fetches a list of image-bearing object IDs, then fetches a random object's details and retries when a result has no usable image or contains a banned attribute.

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
