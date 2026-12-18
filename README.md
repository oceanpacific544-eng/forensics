<div align="center">

  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:0e75b6,100:22d3ee&height=180&section=header&text=Hi%20%F0%9F%91%8B%2C%20I%27m%20Prashant&fontSize=38&fontColor=ffffff&animation=twinkling&fontAlignY=35&desc=Full-Stack%20Developer%20%7C%20Ethical%20Hacking%20%7C%20Student%20from%20India&descAlignY=58&descAlign=50" alt="Animated Header Banner" />

  <p>
    <a href="https://git.io/typing-svg">
      <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=20&pause=1200&color=22D3EE&center=true&vCenter=true&repeat=true&width=620&lines=Building+Full-Stack+Web+Applications;Exploring+Ethical+Hacking+%26+Forensics;Learning+Operating+Systems+%26+Internals" alt="Typing SVG" />
    </a>
  </p>

  <p>
    <img src="https://komarev.com/ghpvc/?username=oceanpacific544-eng&label=Profile%20Views&color=0e75b6&style=for-the-badge" alt="Profile views" />
    <a href="https://www.linkedin.com/in/prashant-kumar-b37515434/">
      <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
    </a>
    <a href="https://mastermind-digital-biological-chemical-cyber-fore.ai.studio/">
      <img src="https://img.shields.io/badge/MASTERMIND-Live%20App-0E75B6?style=for-the-badge&logo=google&logoColor=white" alt="MASTERMIND Live App" />
    </a>
    <a href="https://aistudio.google.com/apps/58003a16-90fe-4ee8-bdcc-592985411631?showPreview=true&showAssistant=true">
      <img src="https://img.shields.io/badge/AI%20Studio-Preview-1A73E8?style=for-the-badge&logo=google&logoColor=white" alt="AI Studio Preview" />
    </a>
    <a href="mailto:oceanpacific544@gmail.com">
      <img src="https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
    </a>
  </p>

</div>

---

## About Me

- 🔭 **Currently building:** [Forensics Website](https://github.com/oceanpacific544-eng/forensics) & **MASTERMIND** ([Live App](https://mastermind-digital-biological-chemical-cyber-fore.ai.studio/) | [AI Studio Preview](https://aistudio.google.com/apps/58003a16-90fe-4ee8-bdcc-592985411631?showPreview=true&showAssistant=true))
- 🌱 **Currently learning:** Operating Systems (kernel concepts, processes, memory & security)
- 📝 **Writing on:** Hacking, DFIR, and hacker life *(add your publication/blog link here)*
- 💬 **Ask me about:** Full-stack architecture, web apps, and practical security mindset
- 📫 **Reach me:** `oceanpacific544@gmail.com`
- 📄 **Experience & portfolio:** [LinkedIn Profile](https://www.linkedin.com/in/prashant-kumar-b37515434/)
- ⚡ **Fun fact:** Student balancing full-stack engineering with hands-on security research

---

## Live Web & Deployment

| Project | Live / Preview Link | Status | Notes |
| :--- | :--- | :--- | :--- |
| **MASTERMIND Forensics Platform** | [Live App](https://mastermind-digital-biological-chemical-cyber-fore.ai.studio/) | Ready (Published) | Digital biological, chemical & cyber forensics app |
| **AI Studio Workspace** | [Google AI Studio App](https://aistudio.google.com/apps/58003a16-90fe-4ee8-bdcc-592985411631?showPreview=true&showAssistant=true) | Preview & Assistant | App configuration & version history |
| **Source Code** | [GitHub Forensics Repo](https://github.com/oceanpacific544-eng/forensics) | Active | Keep `.env` & API keys out of Git |

Want to take a web project from local code to a live URL? Here is the workflow I use for shipping and verifying deployments:

| Stage | Recommended Stack / Option | Key Check |
| :--- | :--- | :--- |
| **Frontend / Jamstack** | Vercel, Netlify, or GitHub Pages | Clean build logs, custom domain, auto-HTTPS |
| **Full-Stack / APIs** | Render, Railway, or AWS EC2 | Environment variables, CORS, rate limiting |
| **Containers & Labs** | Docker + Reverse Proxy (Nginx/Caddy) | Non-root user, firewall rules, health checks |
| **Pre-Go-Live Security** | Secret scan & dependency audit | No `.env`/API keys in Git, dev servers closed |

### Quick Go-Live Commands

```bash
# 1. Verify build & environment hygiene before pushing
git status
npm run build

# 2. Deploy via CLI (example: Vercel)
npx vercel --prod

# 3. Smoke-test TLS, headers & response
curl -I [https://mastermind-digital-biological-chemical-cyber-fore.ai.studio/](https://mastermind-digital-biological-chemical-cyber-fore.ai.studio/)
