# Assignment 14: My Portfolio

**Rosie Guillen**

[GitHub repository](https://github.com/rosieguillen/guillen_rosie_coding_assignment14)

For this assignment, I built a simple portfolio with Create React App. I reused my Assignment 12 component library and added separate pages for my work, skills, resources, developer setup, and a component demo.

## Running the website

Install Docker Desktop and open it with the Linux container engine running. Open a terminal in this folder, where the `Dockerfile` is located, and run:

```sh
docker compose up --build -d
```

Open [localhost:5575](http://localhost:5575) or [127.0.0.1:5575](http://127.0.0.1:5575).

- Container name: `guillen_rosie_coding_assignment14`
- Working directory: `/guillen_rosie_final_site`
- Port: `5575`
- Component documentation: [localhost:5575/storybook/](http://localhost:5575/storybook/)

To check the container, read its logs, or stop it:

```sh
docker compose ps
docker compose logs portfolio
docker compose down
```

If port 5575 is already in use, stop the other app using it. The assignment and Docker rubric specify 5575, so I used that port. The README row in the supplied rubric mentions 8083, which conflicts with those instructions.

### Without Docker Compose

These commands are another way to start the same site. Use these or Compose, not both at once.

```sh
docker build -t guillen_rosie_assignment14:local .
docker run -d --name guillen_rosie_coding_assignment14 -p 127.0.0.1:5575:5575 guillen_rosie_assignment14:local
```

To stop and remove the manually created container:

```sh
docker rm -f guillen_rosie_coding_assignment14
```

## Website pages

- **Home:** my name, introduction, and featured projects.
- **Work:** real coursework repositories, project images, descriptions, links, and technology lists. A dropdown filters the projects.
- **Project details:** separate pages explaining each project.
- **Skills:** languages, frameworks, and a table of development tools.
- **Resources:** documentation links with icons and summaries.
- **My setup:** VS Code settings, terminal setup, and the configured editor font.
- **Components:** an interactive demo of the library, including enabled and disabled controls.
- **Storybook:** component examples, props, documentation, and an accessibility panel.

The project images are illustrations, not screenshots. The work content is based on my public Assignment 12 and Graphica Studio Co. repositories. The editor configuration uses Cascadia Code with Consolas as a fallback. Font and terminal availability depend on the computer running VS Code.

## Reusing my component library

The original 13 components are in `src/library/`. They come from my [Assignment 12 repository](https://github.com/rosieguillen/guillen_rosie_coding_assignment12), and each one has stories and tests.

| Component                                            | Where I use it                             |
| ---------------------------------------------------- | ------------------------------------------ |
| Button                                               | Interactive component demo                 |
| Card                                                 | Work, resources, setup, and component demo |
| Dropdown and Label                                   | Project filter                             |
| Text                                                 | Home introduction and component demo       |
| Img                                                  | Work cards and component demo              |
| HeroImage                                            | Project detail pages                       |
| RadioButton                                          | Enabled and disabled preview options       |
| Table, TableHeader, TableRow, TableCell, TableFooter | Skills table                               |

I also use `Section`, `Tag`, `ProjectCard`, and `ResourceCard` to build the portfolio pages. Their stories are included in Storybook too.

## Local development

Use Node.js 22 and npm. After cloning the repository, open its folder and run:

```sh
npm ci
npm start
```

The development app runs at [localhost:3000](http://localhost:3000). The Docker production version runs at port **5575**.

To open Storybook during development:

```sh
npm run storybook
```

Open [localhost:6006](http://localhost:6006). The main app still uses CRA; Vite is only used to build the Storybook preview.

## Code checks

```sh
npm run format:check
npm run lint
npm run typecheck
npm test -- --watchAll=false --runInBand
```

Or run all four together:

```sh
npm run check
```

To fix formatting:

```sh
npm run format
```

ESLint checks the JavaScript and TypeScript source files. Prettier keeps the formatting consistent. TypeScript checks the library's component props. Unit tests cover the library and the portfolio's navigation, project filter, detail pages, and interactive demo.

Husky runs `npm run check` before each commit. `npm ci` sets up the hook when the folder is a Git checkout. If this is an extracted ZIP, run `git init` and `npm run prepare` to enable it. Docker and CI disable Git hooks with `HUSKY=0` because their checks run separately. The VS Code settings and recommended extensions are included in `.vscode/`.

## Production build

```sh
npm run build:site
```

This builds the CRA app and Storybook, then puts the component documentation inside `build/storybook/`. `npm run build` builds only the portfolio, and `npm run build-storybook` builds only Storybook.

The Dockerfile uses two stages. Node installs the dependencies and creates the production files. Nginx serves the finished files, including Storybook, from `/guillen_rosie_final_site`. Node and the development server are left out of the final image. Nginx also supports opening and refreshing pages such as `/work/assignment12` directly.

The app uses minified production files, hashed assets, lightweight local SVG images, and lazy loading for work images. The layout adjusts to smaller screens and includes keyboard focus styles, a skip link, and reduced-motion support. Storybook is loaded separately when its link is opened.

## CI/CD

The workflow is in `.github/workflows/ci.yml`. It runs on pull requests and pushes to `main`.

1. Install the dependencies from the lockfile.
2. Check formatting with Prettier, lint with ESLint, and check TypeScript.
3. Run the unit tests.
4. Build the portfolio and Storybook, then save the production files as an artifact.
5. Build and start the Docker container with the required name and port. Check the home page, a project detail route, an image, and the Storybook files over HTTP.
6. After a successful push to `main`, publish the Docker image to GitHub Container Registry with `latest` and commit-ID tags.

This is continuous integration because each change is checked automatically. It is continuous delivery because a passing change produces a versioned image that can be deployed. The workflow does not automatically start a public website. The image still needs to be run on a Docker host. A commit-ID tag can be used to run a specific version or roll back to an earlier one.

The project files must be at the root of a GitHub repository with a `main` branch. The repository must allow GitHub Actions to publish packages. The workflow uses GitHub's built-in token rather than credentials stored in the project. The published image is `ghcr.io/rosieguillen/guillen_rosie_coding_assignment14/portfolio`, with `latest` and commit-ID tags.

## References

- [Original component library](https://github.com/rosieguillen/guillen_rosie_coding_assignment12)
- [Graphica Studio Co. coursework](https://github.com/rosieguillen/GraphicaStudioCo)
- [Storybook configuration](https://storybook.js.org/docs/8/api/main-config/main-config)
- [Husky setup](https://typicode.github.io/husky/get-started.html)
