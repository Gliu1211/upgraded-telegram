# Web Development Project 5 - American Brewery Pulse

Submitted by: **George**

This web app: **fetches United States brewery data from Open Brewery DB and presents an at-a-glance dashboard with summary statistics, searchable rows, and a brewery type filter.**

Time spent: **6** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The site has a dashboard displaying a list of data fetched using an API call**
  - The dashboard displays 50 unique brewery items, one per row.
  - Each row includes the brewery name, street address, brewery type, city/state location, and website information.
- [x] **`useEffect` React hook and `async`/`await` are used**
  - `useEffect` runs the brewery API request when the app loads.
  - The API request uses an async function with `await fetch(...)` and `await response.json()`.
- [x] **The app dashboard includes at least three summary statistics about the data**
  - Breweries Loaded: total number of breweries fetched.
  - States Represented: number of unique states in the fetched data.
  - Micro Breweries: number of breweries categorized as micro breweries.
  - With Websites: number of breweries that include a website URL.
- [x] **A search bar allows the user to search for an item in the fetched data**
  - The search bar filters breweries by name, city, or state.
  - The list of results dynamically updates as the user types into the search bar.
- [x] **An additional filter allows the user to restrict displayed items by specified categories**
  - The dropdown filters breweries by brewery type.
  - The filter uses a different attribute than the search bar.
  - The dashboard list dynamically updates as the user adjusts the filter.

The following **optional** features are implemented:

- [x] Multiple filters can be applied simultaneously
- [x] Filters use different input types
  - The app uses a text search input and a dropdown select filter.
- [ ] The user can enter specific bounds for filter values

The following **additional** features are implemented:

- [x] The dashboard includes loading and error states for the API request.
- [x] Brewery websites are shown as clickable links when available.
- [x] The layout is responsive for desktop and mobile screen sizes.
- [x] Automated tests cover fetching, summary stats, search filtering, and category filtering.

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with ScreenToGif.

## Notes

The main challenge was shaping the public API response into a consistent dashboard format. Some brewery records have missing fields or differently formatted type values, so the app normalizes data before rendering and provides fallback text when details like street address or website are unavailable.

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
