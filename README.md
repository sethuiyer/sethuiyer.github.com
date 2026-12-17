# Personal Website & Portfolio

Source for [Sethu Iyer’s portfolio](https://sethuiyer.github.io/). Based in Singapore, originally from India.

## Overview

I work on AI infrastructure at Workato and run [ShunyaBar Labs](https://sethuiyer.github.io/shunyabar-labs/). The homepage features [semrember](https://github.com/sethuiyer/semrember) and [How a Shuffle Turns into Heat](https://sethuiyer.github.io/shuffle-to-heat/).

## Features

- **Responsive Design**: Mobile-friendly layout that adapts to different screen sizes
- **Project Portfolio**: Showcase of AI/ML, mathematical research, and software projects
- **Professional Profile**: About section with background and expertise
- **Interactive Elements**: JavaScript-powered interactive components
- **Modern Styling**: Clean, professional aesthetic with CSS3 features

## Structure

- `index.html` - Main landing page and site structure
- `css/` - Stylesheets and design assets
- `js/` - JavaScript functionality and interactive features
- `img/` - Images, photos, and visual assets
- `projects/` - Individual project pages and documentation
- `img_request/` - Image processing and request handling
- `.well-known/` - Site verification and metadata

## Technologies

- **HTML5**: Semantic markup and modern web standards
- **CSS3**: Advanced styling, animations, and responsive design
- **JavaScript**: Interactive functionality and dynamic content
- **GitHub Pages**: Static site hosting and deployment

## Updating the portfolio

- Edit the profile and the Recent work section in `index.html`. Keep the date and project descriptions in `.well-known/ai.json` in sync.
- The plot in `img/shuffle-heat.svg` uses the three sets of coordinates in [heat.tex](https://github.com/sethuiyer/shuffle-to-heat/blob/main/heat.tex).
- Run `python3 -m http.server 8000` from this directory and open [the local site](http://localhost:8000/). Check the navigation, project links and archive filters at desktop and mobile widths.

## Deployment

GitHub Pages publishes this repository from the root of `master`. The repository name ends in `.github.com` and the public site is [sethuiyer.github.io](https://sethuiyer.github.io/).
