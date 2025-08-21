// Simple script to generate base64 icons
// Run this in browser console or Node.js

function generateIconSVG(size) {
    return `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="bg" cx="50%" cy="50%" r="50%">
                <stop offset="0%" style="stop-color:#87CEEB"/>
                <stop offset="100%" style="stop-color:#4682B4"/>
            </radialGradient>
        </defs>
        <rect width="${size}" height="${size}" fill="url(#bg)"/>
        <g transform="translate(${size/2}, ${size/2})">
            <!-- Main paw pad -->
            <ellipse cx="0" cy="${5 * size/192}" rx="${25 * size/192}" ry="${35 * size/192}" fill="#333"/>
            <!-- Toe pads -->
            <ellipse cx="${-20 * size/192}" cy="${-25 * size/192}" rx="${12 * size/192}" ry="${18 * size/192}" fill="#333"/>
            <ellipse cx="${-5 * size/192}" cy="${-30 * size/192}" rx="${12 * size/192}" ry="${18 * size/192}" fill="#333"/>
            <ellipse cx="${10 * size/192}" cy="${-30 * size/192}" rx="${12 * size/192}" ry="${18 * size/192}" fill="#333"/>
            <ellipse cx="${25 * size/192}" cy="${-20 * size/192}" rx="${12 * size/192}" ry="${18 * size/192}" fill="#333"/>
        </g>
        <!-- Game elements -->
        <circle cx="${size * 0.8}" cy="${size * 0.2}" r="${8 * size/192}" fill="#FF0000" opacity="0.8">
            <animate attributeName="r" values="${6 * size/192};${10 * size/192};${6 * size/192}" dur="1s" repeatCount="indefinite"/>
        </circle>
        <text x="${size/2}" y="${size * 0.9}" text-anchor="middle" font-family="Arial" font-size="${16 * size/192}" fill="#333">🐱</text>
    </svg>`;
}

console.log('192px icon SVG:');
console.log(generateIconSVG(192));
console.log('\n512px icon SVG:');
console.log(generateIconSVG(512));