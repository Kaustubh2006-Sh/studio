# **App Name**: VeriFarm

## Core Features:

- Farmer Dashboard: Form for farmers to input crop details (Name, Harvest Date, Location, Quality) and generate a unique QR code.
- QR Code Generator: Generates a unique, URL-encoded QR code for each batch of crops, linking to the consumer view.
- USSD Simulation: Text-only interface for farmers using low-end phones to register harvests via numeric inputs.
- Consumer View: Public landing page displaying a vertical timeline of the product's journey with 'Verified' badges.
- Batch History: Utilize an LLM tool to analyze batch history. Use this information to offer smart-suggestions that enable farmers to optimize supply chain practices and to promote overall product quality.
- Data Integrity: Implement a digital signature simulation using sha256 hash of the previous state + current timestamp for each status update.
- Firestore Integration: Store batch data in a Firestore collection, with each batch having a history array of status updates.

## Style Guidelines:

- Primary color: Emerald Green (#50C878) to evoke freshness and eco-friendliness.
- Background color: Soft Earth Gray (#F2F1EB) for a natural, grounding feel.
- Accent color: Crisp White (#FFFFFF) for contrast and cleanliness.
- Body and headline font: 'Inter', a grotesque-style sans-serif, for a modern and neutral look.
- Use 'Lucide-react' icons for 'Farm,' 'Truck,' and 'Store' to visually represent each stage of the supply chain.
- Use Glassmorphism for cards to give a modern, frosted glass effect with a slight transparency.
- Use Framer Motion for a staggered fade-in effect on the ProductTimeline in the consumer view, enhancing the user experience.