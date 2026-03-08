import dedicateddesk from "../assets/dedicateddesk.png"
import studioroom from "../assets/studioroom.jpg"
import privateoffice from "../assets/privateoffice.jpg"
import flexibledesk from "../assets/flexibledesk.png"
import conferenceandmeetingroom from "../assets/conferenceandmeetingroom.jpg"
import cabin from "../assets/cabin.jpg"
import gamingroom from "../assets/gamingroom.jpg"

export const coworkingplans = [
    {
        id: "flexible-desk",
        title: "Flexible Desk",
        image: flexibledesk,
        tagline: "Pick any available desk and work on your schedule.",
        capacity: "1 Person",
        suitableFor: "Remote workers & digital nomads",
        description: "Work when inspiration strikes with the freedom to choose any available desk in our shared area. Perfect for those who love variety, change of scenery, and the flexibility to fit work seamlessly into a busy lifestyle."
    },
    {
        id: "dedicated-desk",
        title: "Dedicated Desk",
        image: dedicateddesk,
        tagline: "Your own permanent workspace with 24/7 access.",
        capacity: "1 Person",
        suitableFor: "Long-term work & growing routines.",
        description: "Secure your own personal desk in a shared space that’s always available to you. Keep your equipment set up just how you like it, enjoy uninterrupted workflow, and access the space at any time, day or night."
    },
    {
        id: "cabin",
        title: "Cabin",
        image: cabin,
        tagline: "A cozy enclosed space for focused, uninterrupted work.",
        capacity: "2 Persons",
        suitableFor: "Small teams & private focus work.",
        description: "Step into a comfortable, enclosed cabin designed to give you privacy while still being part of the coworking community. Ideal for small teams or individuals who need quiet focus without distractions, while keeping a professional atmosphere."
    },
    {
        id: "private-office",
        title: "Private Office",
        image: privateoffice,
        tagline: "A lockable office tailored for your team’s privacy.",
        capacity: "",
        suitableFor: "Startups & growing business teams.",
        description: "Enjoy a dedicated, lockable office space that’s fully furnished and ready for your team. Designed for businesses that require privacy, focus, and a professional environment, it’s perfect for fostering collaboration while keeping work secure. Multiple private offices available with capacities of 4, 6 and 8 people."
    },
    {
        id: "conference&meeting-room",
        title: "Conference & Meeting Room",
        image: conferenceandmeetingroom,
        tagline: "Professional space for productive discussions.",
        capacity: "6-8 Persons",
        suitableFor: "Team meetings & client presentations.",
        description: "Hold impactful discussions in a fully equipped conference space that’s designed for productivity. From important team strategy sessions to polished client presentations, this room creates the right atmosphere for meaningful and professional conversations."
    },
    {
        id: "studio-room",
        title: "Studio Room",
        image: studioroom,
        tagline: "Equipped for content creation, recording, or shoots.",
        capacity: "",
        suitableFor: "Recording, editing & creative sessions.",
        description: "Bring your creative vision to life in a fully equipped studio designed for recording, shooting, and editing. With the right tools and an inspiring setup, it’s perfect for podcasters, photographers, and content creators of all kinds."
    },
    {
        id: "gaming-room",
        title: "Gaming Room",
        image: gamingroom,
        tagline: "Unwind and connect with others over the latest games.",
        capacity: "",
        suitableFor: "Leisure breaks & friendly gaming battles.",
        description: "Take a well-deserved break in our dedicated gaming space, featuring modern consoles and comfortable seating. Whether it’s a casual match, a friendly tournament, or just some downtime, this is the place to relax and recharge."
    }
]
