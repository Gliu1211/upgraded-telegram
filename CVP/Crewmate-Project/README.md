# Web Development Project 7 - Crew Forge

Submitted by: **George Liu**

This web app: **allows users to create, customize, inspect, update, and delete crewmates for a spaceship roster using Supabase-backed CRUD operations.**

Time spent: **8** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The web app contains a page that features a create form to add a new crewmate**
  - [x] Users can name the crewmate
  - [x] Users can set the crewmate's attributes by clicking one of several values
- [x] **The web app includes a summary page of all the user's added crewmates**
  - [x] The gallery displays all crewmates created so far
  - [x] The gallery is sorted by creation date with the newest crewmates first
- [x] **A previously created crewmate can be updated from the crewmate list**
  - [x] Each crewmate has an edit button linked to its update form
  - [x] Current attributes are loaded into the update form
  - [x] Saved changes immediately appear throughout the app
- [x] **A previously created crewmate can be deleted from the crewmate list**
  - [x] The update form contains a two-step delete action
  - [x] Deleted crewmates are removed from the gallery
- [x] **Each crewmate has a direct, unique URL link to an info page**
  - [x] Clicking a gallery card navigates to `/crew/:id`
  - [x] The detail page includes role, specialty, speed, temperament, timestamps, and a generated crew insight
  - [x] Users can navigate from the detail page to the edit form

The following **additional** features are implemented:

- [x] Responsive desktop and mobile layouts
- [x] Live crewmate preview while configuring attributes
- [x] Loading, database error, empty gallery, and not-found states
- [x] Local demo storage when Supabase credentials are not configured

## Supabase Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Duplicate `.env.example` as `.env`.
4. Add the project URL and anon key to `.env`.
5. Restart the Vite development server.

Without a `.env` file, Crew Forge automatically uses browser local storage so the complete UI can still be tested.

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with ScreenToGif

## Notes

The main challenge was keeping the same UI behavior across Supabase and the local demo store. A shared service layer exposes matching create, read, update, and delete functions, allowing every route to work with either persistence option.

## License

    Copyright 2026 George Liu

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
