# Kanban Project

## Language

- 나는 한국어 사용자이므로, 모든 설명은 최대한 한국어로 사용해줘

## Business Requirements

- An MVP of a Kanban style Project Management application as a web app  
- The web app should only have 1 board
- The board has fixed 5 columns that can be renamed  
- Each card has a title and details only
- Drag and drop interface to move cards between columns
- Add a new card to a column; delete an existing card
- No more functionality: no archive, no search/filter. Keep it simple.
- The priority is a slick, professional, gorgeous UI/UX with very simple features
- The app should open with dummy data populated for the single board

## Technical Details

- Implemented as a modern NextJS app, client rendered
- The NextJS app should be created in a subdirectory `frontend`
- No persistence
- No user management for the MVP
- Use popular libraries
- As simple as possible but with an elegant UI

## Color Scheme

Palette "Black + Silver, crimson pop" (60 / 30 / 10), dark theme. Tokens are in `frontend/app/globals.css`.

- Black (60%): page `#0b0b0c` (`canvas`), columns `#141416` (`surface`), cards and forms `#1c1c1f` (`raised`), borders `#2a2a2e` (`line`)
- Silver (30%): text and icons `#c0c0c0` (`silver`), supporting text `#8b8b90` (`muted`)
- Crimson (10%): `#dc143c` (`crimson`) for the accent line, drop target column, dragged card, submit button and delete hover only. Text on crimson is white (contrast 5.0). Never use it for small text on black (contrast 3.9)

## Strategy

1. Write plan with success criteria for each phase to be checked off. Include project scaffolding, including .gitignore, and rigorous unit testing.
2. Execute the plan ensuring all critiera are met
3. Carry out extensive integration testing with Playwright or similar, fixing defects
4. Only complete when the MVP is finished and tested, with the server running and ready for the user

## Coding standards

1. Use latest versions of libraries and idiomatic approaches as of today
2. Keep it simple - NEVER over-engineer, ALWAYS simplify, NO unnecessary defensive programming. No extra features - focus on simplicity.
3. Be concise. Keep README minimal. IMPORTANT: no emojis ever
