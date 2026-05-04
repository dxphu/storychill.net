/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow arbitrary cover URLs from Supabase Storage or CDNs without maintaining hostname allowlists.
  images: { unoptimized: true },
};

export default nextConfig;
