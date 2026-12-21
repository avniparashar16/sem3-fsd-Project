// Shared category/condition lists and clean SVG fallback illustrations
// (No external image hosting or file upload setup required!)

export const CATEGORIES = [
    "Books",
    "Electronics",
    "Calculators",
    "Hostel Essentials",
    "Furniture",
    "Clothing",
    "Accessories",
    "Other",
];

export const CONDITIONS = ["New", "Like New", "Good", "Fair"];

export const LIFECYCLE_STAGES = [
    "Available",
    "Requested",
    "Approved",
    "Handed Over",
    "Received",
    "Reused",
];

export const REPORT_REASONS = [
    "Inappropriate Content",
    "Spam / Fake Listing",
    "Misleading Details",
    "Already Unavailable",
    "Other",
];

// Soft campus-friendly colors & simple icons per category
const CATEGORY_META = {
    Books: { bg: "#eaf1f8", fg: "#0f2a4a", icon: "BK", label: "Textbook / Book" },
    Electronics: { bg: "#e6f4f2", fg: "#0e8a7d", icon: "EL", label: "Electronics" },
    Calculators: { bg: "#eef2f6", fg: "#1f3f66", icon: "fx", label: "Calculator" },
    "Hostel Essentials": { bg: "#f6efe8", fg: "#8c5327", icon: "HS", label: "Hostel Item" },
    Furniture: { bg: "#f2efe9", fg: "#5b4a3a", icon: "FN", label: "Furniture" },
    Clothing: { bg: "#f8ecec", fg: "#8e3434", icon: "CL", label: "Clothing" },
    Accessories: { bg: "#e8eff5", fg: "#2a4d69", icon: "AC", label: "Accessory" },
    Other: { bg: "#f0f2f5", fg: "#4a5568", icon: "RB", label: "Resource" },
};

export function getCategoryPlaceholder(category = "Other") {
    return CATEGORY_META[category] || CATEGORY_META.Other;
}

// Convert category SVG into a reusable data URI so <img> always loads cleanly
export function getCategoryFallbackImage(category = "Other") {
    const meta = getCategoryPlaceholder(category);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
        <rect width="600" height="400" fill="${meta.bg}"/>
        <circle cx="300" cy="175" r="56" fill="#ffffff" stroke="${meta.fg}" stroke-width="2.5" stroke-opacity="0.25"/>
        <text x="300" y="187" text-anchor="middle" font-family="Georgia, serif" font-size="34" font-weight="700" fill="${meta.fg}">${meta.icon}</text>
        <text x="300" y="268" text-anchor="middle" font-family="Inter, Segoe UI, sans-serif" font-size="18" font-weight="600" fill="${meta.fg}" opacity="0.85">${meta.label}</text>
        <text x="300" y="294" text-anchor="middle" font-family="Inter, Segoe UI, sans-serif" font-size="13" fill="${meta.fg}" opacity="0.55">ReUseBridge Community Listing</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Format dates in a neat, readable way
export function formatDate(dateString) {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

// Relative-ish helper for activity feed
export function formatDateTime(dateString) {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
    });
}

// Map item/request status to CSS badge class
export function getStatusBadgeClass(status = "") {
    const key = status.toLowerCase().replace(/\s+/g, "-");
    return `badge badge-${key}`;
}
