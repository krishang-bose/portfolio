type IntroSegment = { text: string; highlight?: "green" | "cyan" };

export const resume = {
	name: "Krishang Bose",

	intro: [
		{ text: "Hey, I'm Krishang. Give me a hard problem and I'm happier than most people are on vacation, whether it's a " },
		{ text: "DSA grind", highlight: "green" },
		{ text: ", a " },
		{ text: "competitive programming contest", highlight: "green" },
		{ text: ", or a " },
		{ text: "chess game", highlight: "cyan" },
		{ text: " where I'm three moves deep into a plan. I don't wait around for permission to take ownership of something, if it needs doing, I do it.\n\nI'm also pretty social, I like talking to people about pretty much anything. When I'm not solving problems, you'll find me at the " },
		{ text: "gym", highlight: "cyan" },
		{ text: ", on the " },
		{ text: "basketball court", highlight: "cyan" },
		{ text: ", in the " },
		{ text: "pool", highlight: "cyan" },
		{ text: ", watching movies, or reading a book, or lately, going down a rabbit hole on " },
		{ text: "agentic coding and local LLMs", highlight: "green" },
		{ text: ", on whatever's caught my interest that week. I'm a 4th year CSE student at " },
		{ text: "Bennett University", highlight: "green" },
		{ text: ", and I build software because it's the most direct way I've found to turn problem solving into something real." },
	] as IntroSegment[],

	stats: [
		{ value: "8.9", label: "CGPA / 10", sub: "Merit Scholar" },
		{ value: "3k+", label: "Users Reached", sub: "Across projects" },
		{ value: "4+", label: "Projects Shipped", sub: "Production-grade" },
		{ value: "2025", label: "Industry Intern", sub: "Eleven Studios" },
	],

	interests: [
		{ emoji: "♟️", label: "Chess" },
		{ emoji: "🏀", label: "Basketball" },
		{ emoji: "🎵", label: "Music" },
		{ emoji: "📚", label: "Reading" },
		{ emoji: "🎮", label: "Gaming" },
		{ emoji: "🧠", label: "Problem Solving" },
		{ emoji: "⚡", label: "Competitive Programming" },
		{ emoji: "🔢", label: "DSA" },
	],
	contact: {
		email: "bosekrishang@gmail.com",
		github: {
			label: "github.com/krishang-bose",
			url: "https://github.com/krishang-bose",
		},
		linkedin: {
			label: "LinkedIn",
			url: "https://linkedin.com/in/krishang-bose-68b8a228b",
		},
		leetcode: {
			label: "LeetCode",
			url: "https://leetcode.com/u/krishangbose123/",
		},
	},

	education: [
		{
			institution: "Bennett University",
			badge: "Merit-Based Scholar",
			degree: "B.Tech in Computer Science and Engineering (Quantum Computing)",
			result: "8.9 / 10",
			location: "Greater Noida, India",
			duration: "2023 – 2027",
		},
		{
			institution: "The Air Force School",
			badge: "CBSE",
			degree: "Class XII and Class X",
			result: "Class XII 90% · Class X 85%",
			location: "New Delhi, India",
			duration: "2012 – 2022",
		},
	],

	skills: [
		{
			category: "Languages",
			items: ["C++", "Java", "Python", "SQL", "JavaScript", "TypeScript"],
		},
		{
			category: "AI / LLM",
			items: [
				"LLM Applications",
				"RAG",
				"LLM Orchestration",
				"Embeddings",
				"Vector Databases",
				"Function Calling",
			],
		},
		{
			category: "Web & APIs",
			items: [
				"React",
				"Node.js",
				"Express",
				"Next.js",
				"REST APIs",
				"Socket.IO",
				"FastAPI",
				"JWT",
			],
		},
		{
			category: "Libraries & tools",
			items: [
				"MongoDB (Mongoose)",
				"Supabase (PostgreSQL)",
				"D3.js",
				"Tailwind CSS",
				"Zustand",
				"Vercel",
				"Git",
				"GitHub",
				"Docker",
			],
		},
	],

	experience: [
		{
			role: "Full-Stack Development Intern",
			company: "Eleven Studios",
			stack: ["React", "JavaScript", "Framer Motion", "Vercel"],
			duration: "June 2025 – Aug 2025",
			location: "Remote",
			bullets: [
				"Sole developer — designed and built a production marketing site end-to-end, translating Figma designs and pre-built components into responsive, scroll-driven animated layouts with dark and light theme support.",
				"Optimized performance and deployed production-ready builds using Vercel.",
			],
		},
	],

	research: [
		{
			title: "Hybrid Quantum Classical Framework for STAR-RIS V2X",
			year: "2026",
			affiliation: "Bennett University",
			status: "Presented at ICCTRDA 2026, Duy Tan University",
			result: {
				algorithm: "QDDPG",
				snr: 30,
				throughput: 10.51,
				comparison: "28% above QAOA and 111% above QPPO",
			},
			link: {
				label: "Simulation Code",
				url: "https://github.com/krishang-bose/quantum-beamforming-star-ris",
			},
			bullets: [
				"I built a STAR-RIS vehicle-to-everything (V2X) simulation in Python with Qiskit to compare how QAOA, QDDPG, and QPPO direct wireless signals to fast-moving vehicles. The simulation models path loss, Rayleigh fading, and Doppler effects.",
				"I ran up to 30 Monte Carlo trials per test condition, varying the signal-to-noise ratio, vehicle speed, array size, and user density.",
			],
		},
	],

	achievements: [
		{
			title: "Winner – Lean In Hacks 6.0",
			year: "2025",
			detail: "1st Place out of 150+ teams",
			venue: "Microsoft Office, Gurgaon",
		},
		{
			title: "AlgoRance Coding Contest",
			year: "2025",
			detail: "3rd Place out of 100+ Teams",
			venue: "Bennett University",
		},
		{
			title: "Decrypt – Reverse Coding, APOGEE",
			year: "2024",
			detail: "Ranked 4th out of 80 finalists",
			venue: "BITS Pilani (Pan-India)",
		},
		{
			title: "Codeforces · LeetCode · CSES Problem Set",
			year: "",
			detail: "Solved 1000+ algorithmic problems",
			profiles: [
				{ label: "Codeforces", url: "https://codeforces.com/profile/krishang_6969" },
				{ label: "LeetCode", url: "https://leetcode.com/u/krishangbose123" },
			],
		},
	],

	projects: [
		{
			name: "Hail – Startup Outreach Intelligence",
			tags: ["Full Stack", "AI"],
			year: "2026",
			links: [{ label: "Hail", url: "https://hail-one.vercel.app/" }],
			bullets: [
				"I built a platform that helps users discover startups, explore company hierarchies through interactive D3.js trees, and draft personalized outreach.",
				"I achieved 99%+ generation reliability by validating each response against a JSON schema and switching providers when outages or quota limits interrupted a request. The fallback order was Gemini, Groq (Llama 3.3 70B), Together AI, then Cohere.",
				"Normalizing data from eight sources cut prompt token usage by 40%. A 24-hour Supabase cache sped up repeat searches.",
				"I integrated Google sign-in through NextAuth v5 and added separate rate limits for signed-in users and anonymous visitors.",
			],
			stack: ["Next.js", "TypeScript", "Supabase (PostgreSQL)", "D3.js", "NextAuth", "Firecrawl"],
		},
		{
			name: "ChefMate – Smart Kitchen Assistant",
			tags: ["Hackathon Winner"],
			year: "2025",
			links: [
				{ label: "GitHub", url: "https://github.com/krishang-bose/ChefMate" },
			],
			bullets: [
				"I built bilingual recipe search in English and Hindi. The service loads a CSV dataset at startup and lets users search by partial recipe names or ingredients through a REST API.",
				"I protected blog editing with JWT authentication and bcrypt password hashing. The app stores tokens in HTTP-only cookies and keeps the client session in sync with Zustand and Axios.",
				"I built a store locator that uses browser geolocation and OpenStreetMap Nominatim to find nearby grocery stores, restaurants, and cafés. A Leaflet map shows the results alongside the user’s location.",
			],
			stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Leaflet", "Zustand"],
		},
		{
			name: "InFuturum 3.0 – ACM Tech Fest Platform",
			tags: ["Frontend", "Backend"],
			year: "2024",
			links: [
				{
					label: "ACM-BU Main Site",
					url: "https://infuturum-acmbu.vercel.app/",
				},
				{
					label: "Fish Hunt Game",
					url: "https://infuturum-acmbu.vercel.app/79035",
				},
			],
			bullets: [
				"Built the official site for INFUTURUM 3.0 — ACM Bennett University's flagship 2-day tech fest — as a PWA in Next.js: features a retro arcade landing with a canvas-based animated starfield, CRT scanline overlay, and a live NASDAQ-style ticker (events styled as stocks: $FISHHUNT +8.7%, $DESIGNATHON +12.4%) alongside an Aceternity-style animated timeline of 8 events across 2 days (Resem, Capturathon, Hackauction, Designathon, Breakout Rooms, Mafia, Raw Reality), Google Analytics GA4, and Microsoft Forms registration — serving 3,000+ participants.",
				"Engineered Fish Hunt, a multi-stage logic-based treasure hunt game with a token-gated progression system: each puzzle solution unlocks a unique access code for the next stage, backed by a server-side Node.js backend tracking per-participant state; scores surfaced in a real-time leaderboard embedded on the main arcade landing screen.",
			],
			stack: ["Next.js", "Tailwind CSS", "Node.js", "Canvas API", "GA4"],
		},
	],

	leadership: [
		{
			role: "Technical Head",
			org: "ACM Student Chapter, BU · Alan Turing Club",
			duration: "2024 – 2025",
			description:
				"I coordinated technical events and competitions with industry mentors including Akshay Saini, led hackathons and tech festival website projects, and mentored 15+ students in data structures, algorithms, and competitive programming.",
		},
	],
};
