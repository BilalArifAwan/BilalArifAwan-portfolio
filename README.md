# Bilal Arif Awan

Hey! I'm Bilal, a 5th semester Computer Science student at UMT. I built this site as my personal portfolio (and for my Web Technologies course) to keep track of the projects I'm working on and the direction I want to take my career.

Right now I'm focused on getting into **DevOps Engineering** and **Site Reliability Engineering (SRE)**. I like figuring out how things work behind the scenes—networking, Linux servers, cloud hosting, and keeping deployments running smoothly.

## Links
- **Live Site:** http://16.178.30.60/
- **GitHub:** https://github.com/BilalArifAwan
- **Email:** bilalarifawan@gmail.com

## What I've Been Working On
- **Campus Network Packet Tracer** – A multi-subnet campus network I designed in Cisco Packet Tracer with IPv4 segmentation, routing, and connectivity testing. ([View Repo](https://github.com/BilalArifAwan/campus-network-packet-tracer))
- **AWS EC2 Apache Web Deployment** – Hosted a live web project on an Amazon EC2 instance using Apache, dealing with Linux setup and Security Group rules along the way. ([Live Endpoint](http://16.178.30.60/))
- **SchedPulse (P3 · SchedLab)** *(In Progress)* – A team OS Lab project with M. Zulkifal and M. Huzafa. It pairs a C++17 CPU scheduling core with FastAPI, PostgreSQL, and Docker Compose. ([View Repo](https://github.com/umt-schedpulse-teamZHB))

## What's Inside the Site
I kept the stack simple—just plain **HTML5**, **CSS3**, and **Vanilla JavaScript** with no frameworks or extra build steps:
- Mobile-friendly layout with a responsive navbar and active section highlighting
- Project gallery with category filters (`All`, `Networking`, `AWS / Cloud`, `OS / Systems`)
- Detailed case studies for each project, plus a 6–12 month learning roadmap
- A few learning journal entries from things I debugged recently
- Downloadable resume (`resume.pdf`)
- A demo contact form with client-side validation (doesn't actually send or save messages—just email me directly)

## Files
```text
├── index.html
├── styles.css
├── script.js
├── resume.pdf
├── README.md
└── assets/
    └── profile_2.jpeg
```

## Running It Locally
Just open `index.html` in your browser, or if you prefer a local server:

```bash
python -m http.server 8000
```

Then go to `http://localhost:8000`.
