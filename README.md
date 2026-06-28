# Nim Deeki Sherpa - Interactive Portfolio Website
### Week 3: JavaScript | Developers Arena Web Development Internship

---

## Project Overview

**Goal:** Add full JavaScript interactivity to a personal portfolio website built across 3 weeks.

**What this project does:**
- Displays a personal portfolio with About, Skills, Gallery, and Contact sections
- Uses JavaScript to make every section interactive and dynamic
- Saves user preferences using localStorage so they persist across page refreshes
- Validates user input before form submission with real-time feedback

**Week-by-week breakdown:**
- Week 1: Built the HTML structure and content
- Week 2: Styled everything with CSS including responsive design and dark mode styles
- Week 3: Added all JavaScript functionality (this submission)

**Technologies used:** HTML5, CSS3, JavaScript (ES6), localStorage API, DOM API

---

## Setup Instructions

### Step 1: Download the project
Download all files from the GitHub repository or clone it:
```
git clone https://github.com/nimdeeki/portfolio
```

### Step 2: Check the folder structure
Make sure your folder looks exactly like this:
```
portfolio/
    index.html
    style.css
    script.js
    README.md
    images/
        nim.jpeg
        project1.jpg
        project2.jpg
        project3.jpg
```

### Step 3: Open the project
- Double-click `index.html` to open it in your browser
- OR open it with VS Code Live Server (right-click index.html, click Open with Live Server)
- No installation, no terminal, no server setup needed

### Step 4: Test the features
- Click the Dark Mode button in the header
- Add and remove skills using the input box
- Click gallery images to open lightbox
- Fill and submit the contact form

---

## Code Structure

```
portfolio/
    index.html    - Main HTML page with all sections and structure
    style.css     - All styling, dark mode rules, responsive layout
    script.js     - All JavaScript logic and interactivity
    README.md     - Project documentation (this file)
    images/       - Profile photo and project screenshots
```

### index.html
Contains 5 main sections:
- Header: navigation links and dark mode toggle button
- About: profile photo, bio, and show/hide toggle button
- Skills: skill tags with remove buttons and add-skill input
- Gallery: image grid and hidden lightbox overlay
- Contact: form with name, email, message fields and validation messages
- Footer: social links and welcome button

### style.css
Organized into sections:
- Global reset and CSS variables (--primary, --accent, --secondary colors)
- Header and navigation styles
- Section-specific styles for About, Skills, Gallery, Contact
- Dark mode overrides using body.dark-mode selector
- Responsive media queries for screens below 768px

### script.js
Contains 8 feature groups with reusable functions:
- Greeting: setGreeting()
- Dark mode: toggleDarkMode(), loadDarkMode()
- About toggle: toggleAbout()
- Skills: addSkill(), removeSkill(), appendSkillItem(), saveSkills(), loadSkills(), showSkillMsg()
- Gallery: openGallery(), closeGallery(), handleOverlayClick()
- Form: validateForm(), setFieldError(), initCharCounter(), initEmailValidation()
- Welcome: handleWelcome()
- Keyboard: initKeyboard()
- Init: DOMContentLoaded event that runs all setup functions

---

## Visual Documentation

### Screenshot 1: Light Mode - Full Page
![Light Mode](images/lightmode.png)

### Screenshot 2: Dark Mode Active
![Dark Mode](images/darkmode.png)

### Screenshot 3: Skills List - Adding a Skill
![Skills](images/skillsection.png)

### Screenshot 4: Gallery Lightbox Open
![Gallery](images/projectgallery.png)

### Screenshot 5: Form Validation Errors
![Form Errors](images/formerror.png)

### Screenshot 6: Form Success Message
![Form Success](images/formsuccess.png)


---

## Technical Details

### Architecture
The project follows a 3-layer web architecture:
- **Structure layer:** index.html defines what elements exist on the page
- **Presentation layer:** style.css defines how those elements look
- **Behaviour layer:** script.js defines how those elements respond to user actions

All JavaScript runs after the page loads using:
```javascript
document.addEventListener('DOMContentLoaded', function() {
    // all setup functions called here
});
```
This ensures the HTML elements exist before JavaScript tries to find them.

---

### Feature 1: Dark Mode Toggle

**Algorithm:**
1. User clicks the Dark Mode button
2. `toggleDarkMode()` runs
3. `document.body.classList.toggle('dark-mode')` adds the class if absent, removes it if present
4. Check if class is now present using `classList.contains('dark-mode')`
5. Save result (true/false) to localStorage using `localStorage.setItem()`
6. Update button text to match current state

**On page load:**
1. `loadDarkMode()` runs
2. `localStorage.getItem('darkMode')` retrieves saved value
3. If value is 'true', add dark-mode class and update button text

**Data structure used:** localStorage key-value pair
```
Key:   'darkMode'
Value: 'true' or 'false' (stored as string)
```

**DOM methods used:**
- `document.body.classList.toggle()`
- `classList.contains()`
- `localStorage.setItem()`
- `localStorage.getItem()`
- `getElementById().textContent`

---

### Feature 2: Interactive Skills List

**Algorithm for adding a skill:**
1. Read value from `#skill-input` using `.value.trim()`
2. Check if value is empty - show error if so
3. Get all existing skill names from `#skills-list li` elements
4. Check for duplicates using `.includes()` on lowercase versions
5. If valid, call `appendSkillItem(name)` to create and insert the element
6. Call `saveSkills()` to update localStorage
7. Show success message, clear input, refocus input

**Algorithm for appendSkillItem(name):**
1. `document.createElement('li')` - create new list item
2. `document.createTextNode(name)` - create text node
3. `document.createElement('button')` - create remove button
4. Set button properties (textContent, className, onclick handler)
5. `li.appendChild(textNode)` - add text to li
6. `li.appendChild(button)` - add button to li
7. `document.getElementById('skills-list').appendChild(li)` - add li to list

**Algorithm for saving skills:**
1. `document.querySelectorAll('#skills-list li')` - get all li elements
2. `Array.from(items).map()` - convert NodeList to array, extract text
3. `JSON.stringify(skillsArray)` - convert array to JSON string
4. `localStorage.setItem('portfolioSkills', jsonString)` - save

**Data structure used:** Array of strings stored as JSON
```
Key:   'portfolioSkills'
Value: '["Python","HTML","CSS","JavaScript"]'
```

**DOM methods used:**
- `createElement`, `createTextNode`, `appendChild`
- `querySelectorAll`, `Array.from`, `map`
- `firstChild.textContent`, `parentElement.remove()`
- `JSON.stringify`, `JSON.parse`
- `localStorage.setItem`, `localStorage.getItem`

---

### Feature 3: Contact Form Validation

**Algorithm:**
1. Form submit triggers `validateForm(event)`
2. `event.preventDefault()` stops page from reloading
3. Read all 3 field values using `.value.trim()`
4. Clear all previous error messages
5. Run checks in order:
   - Name: is it empty?
   - Email: is it empty? Does it contain '@' and '.'?
   - Message: is it empty? Is it under 10 characters?
6. If any check fails, call `setFieldError(id, message)` to show error text
7. Set `valid = false`
8. After all checks: if valid is true, show success and reset form. If false, show general error.

**Real-time validation algorithm (email):**
1. Attach `input` event listener to email field on page load
2. Every time user types a character, check current value
3. If value is non-empty and missing '@' or '.', show error immediately
4. If value becomes valid, clear the error

**Real-time character counter algorithm:**
1. Attach `input` event listener to textarea on page load
2. Every keypress: read `this.value.length`
3. Update `#counter` span with current length
4. If length is between 1 and 9, turn counter red to warn user
5. If length reaches 10 or more, turn counter back to blue

**DOM methods used:**
- `addEventListener('submit')`, `addEventListener('input')`
- `event.preventDefault()`
- `getElementById().value.trim()`
- `String.includes()`, `String.length`
- `getElementById().textContent`
- `form.reset()`

---

### Additional Features

**Time-based greeting:**
- `new Date().getHours()` returns current hour (0-23)
- If-else chain maps hour ranges to greeting strings
- Result injected into `#greeting` element via `textContent`

**Image gallery lightbox:**
- Each gallery image has `onclick="openGallery(this.src, caption)"`
- `openGallery()` sets the `src` of a hidden full-size `<img>` element
- Changes `#gallery-overlay` display from 'none' to 'flex'
- Sets `document.body.style.overflow = 'hidden'` to prevent background scrolling
- Close triggers reset display to 'none' and restore overflow

**Keyboard shortcuts:**
- Single `keydown` event listener on `document`
- Checks `e.key` value
- `'Escape'` calls `closeGallery()`
- `'Enter'` when `#skill-input` is focused calls `addSkill()`

---

## Testing Evidence

### Manual Test Cases

| Test ID | Feature | Steps | Expected Result | Actual Result | Pass |
|---|---|---|---|---|---|
| T01 | Dark Mode | Click dark mode button | Page turns dark, button says Light Mode | Works correctly | Yes |
| T02 | Dark Mode persist | Enable dark mode, refresh page | Dark mode still on after refresh | localStorage restores it | Yes |
| T03 | Dark Mode toggle off | Click button again | Page returns to light mode | Works correctly | Yes |
| T04 | Add skill | Type "React" and click Add Skill | React tag appears in list | Tag appears with x button | Yes |
| T05 | Add skill Enter key | Type skill, press Enter | Skill is added | Works correctly | Yes |
| T06 | Duplicate skill | Add "Python" which already exists | Error: skill already in list | Error message shown | Yes |
| T07 | Empty skill | Click Add Skill with empty input | Error: type a skill name first | Error message shown | Yes |
| T08 | Remove skill | Click x on any skill | Skill tag is removed | Removed immediately | Yes |
| T09 | Skills persist | Add skills, refresh page | Skills still there | localStorage restores | Yes |
| T10 | Gallery open | Click any gallery image | Lightbox opens with full image | Opens correctly | Yes |
| T11 | Gallery close button | Click X in lightbox | Lightbox closes | Closes correctly | Yes |
| T12 | Gallery click outside | Click dark area outside image | Lightbox closes | Closes correctly | Yes |
| T13 | Gallery Escape key | Press Escape while lightbox open | Lightbox closes | Closes correctly | Yes |
| T14 | Form empty submit | Click Send with all fields empty | 3 error messages shown | All 3 errors shown | Yes |
| T15 | Form invalid email | Enter "nimgmail.com" (no @) | Email error shown | Error shown | Yes |
| T16 | Form live email check | Type invalid email character by character | Error appears while typing | Real-time error shown | Yes |
| T17 | Form short message | Enter message under 10 chars | Message error shown | Error shown | Yes |
| T18 | Character counter | Type in message box | Counter updates live | Updates every keypress | Yes |
| T19 | Form valid submit | Fill all fields correctly | Success message, form clears | Works correctly | Yes |
| T20 | About hide | Click Hide About Me | About content disappears | Hides correctly | Yes |
| T21 | About show | Click Show About Me | About content reappears | Shows correctly | Yes |
| T22 | Greeting morning | Open page between 5am-12pm | Shows Good Morning | Correct | Yes |
| T23 | Greeting afternoon | Open page between 12pm-5pm | Shows Good Afternoon | Correct | Yes |
| T24 | Welcome button | Click CLICK ME in footer | Random message alert | Shows random message | Yes |

### Browser Compatibility

| Browser | Tested | Works |
|---|---|---|
| Google Chrome | Yes | Yes |
| Microsoft Edge | Yes | Yes |
| Firefox | Yes | Yes |

---

## GitHub Repository Structure

```
nimdeeki/portfolio/
    index.html
    style.css
    script.js
    README.md
    images/
        nim.jpeg
        project1.jpg
        project2.jpg
        project3.jpg
        screenshot-light.png
        screenshot-dark.png
        screenshot-skills.png
        screenshot-gallery.png
        screenshot-form-error.png
        screenshot-form-success.png
```

---

## Author

**Nim Deeki Sherpa**
B.Tech Computer Science and Engineering — NIT Sikkim
Pre-Final Year Student
Developers Arena Web Development Internship — Week 3

- GitHub: https://github.com/nimdeeki
- LinkedIn: https://www.linkedin.com/in/nim-deeki-sherpa-b226b9329