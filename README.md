# Accessible by Design

A front-end website project by **Aaron Kuehl**.

Accessible by Design introduces web accessibility through short lessons, practical examples, interactive demonstrations, and a website review checklist.

I created this project to practice HTML, CSS, and JavaScript while learning how design decisions affect the people using a website. The project connects to my interest in UX/UI design and building interfaces that are easier to understand and use.

## Project links

| Deliverable | Link |
| --- | --- |
| Live website | [Open Accessible by Design](https://kuehl165-wq.github.io/accessible-by-design/) |
| Source code | Available in this GitHub repository. |
| Final documentation PDF | [Read the final project report](<Accessible_by_Design_Final_Report_Dec13_2026 (1).pdf>) |
| Video demo | [Watch the final project demonstration](https://drive.google.com/file/d/1apwFPgJ1HPv_1nAU3Mg1a7G5BKeD9URQ/view?usp=sharing) |

## Target audience

The website is intended for college students, beginning web developers, and people creating small personal or business websites.

The explanations use everyday language and practical examples so visitors can follow along without advanced coding knowledge.

## Website pages

### Home

Introduces the website and provides links to the lessons, demonstrations, and checklist.

### Accessibility Basics

Explains six topics:

- Readable text.
- Color and contrast.
- Clear navigation.
- Image descriptions.
- Helpful forms.
- Keyboard access.

Each topic includes a practical example or activity.

### Try It

Provides three interactive demonstrations:

- Enlarge a sample paragraph and reset its text size.
- Switch a sample between light and dark themes.
- Complete a practice form with required fields and email-format validation.

### Checklist

Provides six accessibility review questions with:

- A changing completion count.
- Visual highlighting for checked items.
- Browser storage that remembers selections.
- A reset button.
- Further-reading resources from W3C.

The checklist is an introductory review, not a complete accessibility evaluation.

## Technologies and implementation

| Technology | How it is used |
| --- | --- |
| HTML | Page structure, headings, navigation, forms, links, and checkboxes. |
| CSS | Colors, typography, responsive layouts, cards, focus indicators, and interaction states. |
| JavaScript | Mobile navigation, text-size controls, theme switching, form feedback, and checklist behavior. |
| localStorage | Saves and restores checklist selections in the same browser and website origin. |

The project uses plain HTML, CSS, and JavaScript without a framework or build process.

## Design and user experience

The visual design uses an inventor's workshop theme with cream backgrounds, deep teal accents, brass details, and illustrations created for the project.

The interface includes:

- A shared header and navigation across all four pages.
- A two-column Home introduction on wider screens.
- Stacked layouts on smaller screens.
- Consistent cards for lessons and activities.
- Distinct next-step panels linking the learning pages.
- Clearly separated Further Reading resources.
- Helvetica-style system fonts.

## Accessibility features

- A skip link lets keyboard users move directly to the main content.
- Interactive elements have visible keyboard-focus indicators.
- Navigation identifies the current page using `aria-current="page"`.
- The mobile menu updates `aria-expanded` when opened or closed.
- Theme buttons update `aria-pressed` to communicate their selected state.
- Form fields have visible labels and identify required information.
- The email hint is associated with its input using `aria-describedby`.
- Form feedback and checklist progress use status regions.
- Checklist completion uses checkmarks and a numeric count alongside color.
- Decorative illustrations use `alt=""` because the teaching content is provided in the page text.
- Images resize with the available width, and text can wrap as the layout changes.

## Project files

| File or folder | Purpose |
| --- | --- |
| `index.html` | Home page. |
| `basics.html` | Accessibility lessons and examples. |
| `try-it.html` | Interactive demonstrations and practice form. |
| `checklist.html` | Review checklist and further reading. |
| `styles.css` | Shared visual design and responsive styles. |
| `navigation.js` | Mobile menu controls. |
| `script.js` | Text-size, theme, and form interactions. |
| `checklist.js` | Checklist progress, saving, loading, and reset. |
| `images/` | Four inventor workshop illustrations. |
| `README.md` | Project overview and instructions. |

## Running the website

### Online

Visit:

https://kuehl165-wq.github.io/accessible-by-design/

### Locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Start a local preview server.
4. Open `index.html` through that server.
5. Use the navigation to explore the other pages.

No package installation or compilation is required.

## Practice form and stored information

The practice form asks visitors to use a made-up name and email address. JavaScript prevents submission, and the application does not send or save the entered form information.

Checklist selections are saved under the browser-storage key:

`accessibleByDesignChecklist`

Selections remain in that browser for that website origin. Reset Checklist clears the selections. If browser storage is unavailable, the website displays a message and the checklist remains usable.

## Testing

The published website has been checked for:

- Loading all four pages and their illustrations.
- Enlarging and resetting the sample text.
- Switching between light and dark sample themes.
- Rejecting empty required fields and invalid email formats.
- Displaying successful form feedback.
- Clearing outdated feedback when a field changes.
- Updating checklist progress.
- Restoring checklist selections after refreshing.
- Preserving the cleared state after resetting and refreshing.

Wide and narrow browser layouts have also been reviewed during development.

Final review should include keyboard navigation, zoom, phone and tablet-sized layouts, and the accessibility of all submission links.

## Resources

- [Designing for Web Accessibility — W3C WAI](https://www.w3.org/WAI/tips/designing/)
- [Easy Checks for Web Accessibility — W3C WAI](https://www.w3.org/WAI/test-evaluate/easy-checks/)

## Illustrations and fonts

The workshop illustrations were created using AI image-generation tools for this project.

The website uses this system font stack:

`"Helvetica Neue", Helvetica, Arial, sans-serif`

No separate font files are required.

## Author

Aaron Kuehl  
Software Engineering student  
Interested in UX/UI design and accessible interfaces
