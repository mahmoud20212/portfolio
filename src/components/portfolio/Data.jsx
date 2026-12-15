import hebashop from "../../assets/image/projects/hebashop.webp";
import smartStoreAssistantCover from "../../assets/image/projects/smart-store-assistant.webp";
import arabicVoiceAgentCover from "../../assets/image/projects/arabic-voice-agent.webp";
import mapsRatingCover from "../../assets/image/projects/maps-rating/cover.webp";
import mapsRating1 from "../../assets/image/projects/maps-rating/1.png";
import mapsRating2 from "../../assets/image/projects/maps-rating/2.png";
import mapsRating3 from "../../assets/image/projects/maps-rating/3.png";
import mapsRating4 from "../../assets/image/projects/maps-rating/4.png";
import mapsRating5 from "../../assets/image/projects/maps-rating/5.png";
import mapsRating6 from "../../assets/image/projects/maps-rating/6.png";
import cmsCover from "../../assets/image/projects/CMS/cover.webp";
import cms1 from "../../assets/image/projects/CMS/1.png";
import cms2 from "../../assets/image/projects/CMS/2.png";
import cms3 from "../../assets/image/projects/CMS/3.png";
import cms4 from "../../assets/image/projects/CMS/4.png";
import cms5 from "../../assets/image/projects/CMS/5.png";
import cms6 from "../../assets/image/projects/CMS/6.png";
import cms7 from "../../assets/image/projects/CMS/7.png";
import cms8 from "../../assets/image/projects/CMS/8.png";
import cms9 from "../../assets/image/projects/CMS/9.png";
import cms10 from "../../assets/image/projects/CMS/10.png";
import athar from "../../assets/image/projects/athar.webp";
import akhbari from "../../assets/image/projects/akhbari.webp";
import hsoubgramHome from "../../assets/image/projects/hsoubgram/1.png";
import hsoubgramCover from "../../assets/image/projects/hsoubgram/cover.webp";
import hsoubgramProfile from "../../assets/image/projects/hsoubgram/2.png";
import hsoubgramPost from "../../assets/image/projects/hsoubgram/3.png";
import hsoubgramFilters from "../../assets/image/projects/hsoubgram/4.png";
import hsoubgramSettings from "../../assets/image/projects/hsoubgram/5.png";

export const Data = [
    {
        id: 1,
        category: "web",
        title: "Heba Shop",
        description: "A multilingual online store for modern LED mirrors and home decor, featuring easy product browsing, a shopping cart, and a dashboard to manage products and orders.",
        image: hebashop,
        link: "https://www.hebashop.eu/en/",
    },
    {
        id: 2,
        category: "web",
        title: "Athar | أثر",
        description: "A bilingual website for an architecture and interior design studio, featuring an elegant project showcase and a dashboard to manage projects, content, and email campaigns.",
        image: athar,
        link: "https://athar.alwaysdata.net/",
    },
    {
        id: 3,
        category: "web",
        title: "Akhbari | أخباري",
        description: "An Arabic news website featuring categorized articles, a featured news slider, and a clean layout for exploring technology, sports, business, and lifestyle stories.",
        image: akhbari,
        link: "https://akhbari.infinityfree.io/",
    },
    {
        id: 4,
        category: "web",
        title: "Hsoubgram",
        description: "A social platform for sharing photos, following people, and connecting through likes and comments, with personal profiles and image filters.",
        image: hsoubgramCover,
        details: "A social media web application that brings photo sharing and community interactions together. Users can publish posts, explore profiles, follow others, and interact through likes and comments, with tools to customize images and manage their accounts.",
        features: ["Photo posts with captions and image filters.", "User profiles with posts, followers, and following.", "Likes and comments on posts.", "Account and profile management.", "Arabic and English support."],
        technologies: ["PHP", "Laravel", "Livewire", "MySQL", "Tailwind CSS", "Alpine.js", "Vite"],
        screenshots: [
            { src: hsoubgramHome, caption: "Home feed and suggested accounts" },
            { src: hsoubgramProfile, caption: "User profile and photo gallery" },
            { src: hsoubgramPost, caption: "Post details, likes, and comments" },
            { src: hsoubgramFilters, caption: "Photo filters and post creation" },
            { src: hsoubgramSettings, caption: "Profile and account settings" },
        ],
    },
    {
        id: 5,
        category: "web",
        title: "Content Management System",
        description: "An Arabic content platform with an admin dashboard for managing articles, categories, pages, users, and permissions, alongside reader comments and replies.",
        image: cmsCover,
        details: "A content management system combining an Arabic publishing website with a centralized administration dashboard. Readers can browse categorized articles and join discussions, while administrators manage content, accounts, and access permissions from one place.",
        features: [
            "Arabic right-to-left interface with categorized articles.",
            "Article pages with reader comments and nested replies.",
            "Dashboard overview of posts, users, comments, and categories.",
            "Post and category management with publishing status.",
            "User accounts, roles, and permission management.",
            "Management of pages such as About, Contact, and FAQs.",
        ],
        screenshots: [
            { src: cms1, caption: "Public website and article categories" },
            { src: cms2, caption: "Article details and author information" },
            { src: cms3, caption: "Article content and comment submission" },
            { src: cms4, caption: "Reader comments and threaded replies" },
            { src: cms5, caption: "Administration dashboard overview" },
            { src: cms6, caption: "Category management" },
            { src: cms7, caption: "Post management and publishing status" },
            { src: cms8, caption: "Roles and permissions" },
            { src: cms9, caption: "User account management" },
            { src: cms10, caption: "Website page management" },
        ],
    },
    {
        id: 6,
        category: "web",
        title: "Maps Rating",
        description: "A place discovery and review platform with map-based locations, category search, detailed ratings, and bookmarks for saving favorite places.",
        image: mapsRatingCover,
        details: "A platform that helps users discover local businesses and share their experiences. Visitors can search by address and category, explore place details on an interactive map, and compare ratings for service, quality, cleanliness, and price. Account features support saved places and adding new listings.",
        features: [
            "Search places by address and category.",
            "Interactive maps with location markers.",
            "Place listings with descriptions and owner information.",
            "Ratings for service, quality, cleanliness, and price.",
            "Written reviews and reactions.",
            "Bookmarks, profile management, and new place submissions.",
        ],
        screenshots: [
            { src: mapsRating1, caption: "Place discovery, search, and category filters" },
            { src: mapsRating2, caption: "Place details and interactive map" },
            { src: mapsRating3, caption: "Rating criteria and review submission" },
            { src: mapsRating4, caption: "Account profile and user roles" },
            { src: mapsRating5, caption: "Rating breakdown and customer reviews" },
            { src: mapsRating6, caption: "Add a place with category, description, and location" },
        ],
    },
    {
        id: 7,
        category: "automation",
        title: "Smart Store Assistant",
        description: "An AI-powered Telegram assistant built with n8n that answers customer inquiries, explains services, and records confirmed orders automatically, with customer confirmations and admin notifications.",
        image: smartStoreAssistantCover,
        link: "https://youtu.be/Wj9wEI46_s0",
        linkLabel: "Watch Demo",
    },
    {
        id: 8,
        category: "automation",
        title: "Arabic AI Voice Agent",
        description: "An Arabic-speaking AI voice assistant for dental appointment booking, connecting natural voice conversations with automated workflows using Vapi and n8n.",
        image: arabicVoiceAgentCover,
        link: "https://youtu.be/R9jRuKWhPWs",
        linkLabel: "Watch Demo",
    },
];
