// next.config.js is CommonJS, so the shared docs address is loaded with require.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const labDocs = require('./data/lab-docs.json');

// The Engineering Lab moved to its own docs site. Each old /lab address goes to the matching
// page there, so links from search results, the AI assistant and other sites keep working.
// Temporary (307) for now; make them permanent once the docs site's address is final.
const LAB = labDocs.url;
const labRedirects = [
    { source: '/lab', destination: LAB },
    { source: '/lab/backend', destination: `${LAB}/lab/backend/roadmap` },
    { source: '/lab/backend/:slug', destination: `${LAB}/lab/backend/:slug` },
    { source: '/lab/devops', destination: `${LAB}/lab/devops/roadmap` },
    { source: '/lab/devops/topics/:slug', destination: `${LAB}/lab/devops/topics/:slug` },
    { source: '/lab/devops/labs', destination: `${LAB}/lab/devops/roadmap` },
    { source: '/lab/devops/labs/:slug', destination: `${LAB}/lab/devops/labs/:slug` },
    { source: '/lab/devops/commands', destination: `${LAB}/lab/devops/commands` },
    { source: '/lab/devops/infrastructure', destination: `${LAB}/lab/devops/infrastructure` },
    { source: '/lab/ax-engineering', destination: `${LAB}/lab/ax-engineering/roadmap` },
    { source: '/lab/handbook', destination: `${LAB}/lab/handbook/01-foundations` },
    // Hubs with no single counterpart (library, progress, systems, ...) open the docs home.
    { source: '/lab/:path*', destination: LAB },
].map((r) => ({ ...r, permanent: false }));

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'dev-to-uploads.s3.amazonaws.com',
            },
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com',
            },
            {
                protocol: 'https',
                hostname: '*.dev.to',
            },
        ],
    },
    async redirects() {
        // Old title-derived project URLs → new short slugs
        return [
            ...labRedirects,
            // KoriAI was rebranded to Hengo
            { source: '/projects/koriai---intelligent-korean-language-ecosystem', destination: '/projects/hengo', permanent: true },
            { source: '/projects/koriai', destination: '/projects/hengo', permanent: true },
            // Dev Notes (Enterprise Learning Hub) removed from the portfolio
            { source: '/projects/enterprise-learning-hub---korea-standard-stack', destination: '/projects', permanent: true },
            { source: '/projects/enterprise-learning-hub', destination: '/projects', permanent: true },
            // Money Flow was rebuilt as Luyra, which was then merged into H-Space as its Finance area
            { source: '/projects/money-flow---precision-finance-engine', destination: '/projects/hengo', permanent: true },
            { source: '/projects/money-flow', destination: '/projects/hengo', permanent: true },
            { source: '/projects/luyra', destination: '/projects/hengo', permanent: true },
            // Dev Lab was replaced by the shipped VSTV Agent project
            { source: '/projects/dev-lab', destination: '/projects/vstv-agent', permanent: true },
            // WeBill365 removed from the portfolio — send old URLs to the projects list
            { source: '/projects/webill365---vietnam-fintech-ecosystem', destination: '/projects', permanent: true },
            { source: '/projects/webill365', destination: '/projects', permanent: true },
            // Warehouse Master was replaced by H-Phsar
            { source: '/projects/warehouse-master---b2b-supply-chain-platform', destination: '/projects/h-phsar', permanent: true },
            { source: '/projects/warehouse-master', destination: '/projects/h-phsar', permanent: true },
        ];
    },
};

module.exports = nextConfig;
