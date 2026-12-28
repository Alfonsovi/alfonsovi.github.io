# AlfonsoVi Portfolio

[Visit the live portfolio](https://alfonsovi.dev)

This repository contains the interactive portfolio of AlfonsoVi, a Technology, AI and Business Operations Specialist working with a worldwide scope. The site presents practical work across web development, AI agents, automation, data analysis, international sourcing and operational risk.

The experience is designed as a professional console in black, silver and white. Visitors can explore the working method, review current projects and open interactive demos directly in the browser.

## Featured projects

### OP-01 Raw materials intelligence

OP-01 is a free interactive demo for supplier discovery and comparison. It helps compare suppliers of a key raw material through price, quality, lead time and total landed cost instead of unit price alone. The pilot case compares nine suppliers for coffee filter paper and turns the research into one clear report for a purchasing decision.

The demo follows a secure architecture. The browser sends requests to a server side worker and never receives private API keys or provider credentials. Secrets stay outside the public website code, requests can be validated before they reach external services, and the public page only receives the data needed to render the result.

### OP-02 Estate 3D

OP-02 is an interactive Estate 3D demo for real estate tours. Agencies can present property photos as a swipeable tour with sample spaces and figures, while an AI agent supports questions about the listing. The next stage adds real listing uploads and agency accounts.

## What the portfolio covers

- Websites, dashboards and internal tools built for daily operational use
- AI agents that research, draft, classify and follow up on routine work
- Automation that returns hours from repetitive manual tasks
- Excel and Power BI reporting for clear business decisions
- International sourcing, supplier negotiation and total landed cost analysis
- Cybersecurity awareness, access control and operational risk management

## Technologies

- HTML and CSS for the static site structure and visual system
- JavaScript for interaction, language switching and demo behaviour
- Three.js for interactive 3D scenes and the global operations visual
- GitHub Pages for publishing the portfolio
- A Cloudflare Worker for the protected server side layer behind OP-01

## Run it locally

Clone the repository and start a small local web server from the project folder.

```bash
git clone https://github.com/Alfonsovi/alfonsovi.github.io.git
cd alfonsovi.github.io
python3 -m http.server 8000
```

Then open the local address shown by the server in your browser. No build step is required for the static portfolio. The protected OP-01 service layer needs its own server side configuration and private credentials, which are intentionally not included in this repository.

## Demo note

This is a working portfolio with interactive demos, not a finished commercial platform. Some figures, listings and supplier examples are sample or pilot data shown to explain the product idea. Always verify current prices, availability, quality evidence and contract terms with suppliers or agencies before making a business decision.

## Contact

The portfolio is open to technology, AI and business operations work anywhere in the world. Start from the live site at [alfonsovi.dev](https://alfonsovi.dev) to explore the projects and open a secure channel.
