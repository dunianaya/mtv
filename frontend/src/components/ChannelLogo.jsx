import React, { useState } from 'react';
import { Tv } from 'lucide-react';

// Fungsi bantuan membuat inisial singkatan nama channel yang elegan
function getChannelInitials(name = '') {
  if (!name) return 'TV';
  // Hapus kata seperti HD, (NTV), dll untuk inisial yang rapi
  const cleaned = name.replace(/\([^)]*\)/g, '').replace(/\b(HD|TV|Plus|\+)\b/gi, '').trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    return words[0].substring(0, 3).toUpperCase();
  }
  return words.slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

// Gradient generator berdasarkan nama channel agar warna badge konsisten dan menarik
const GRADIENTS = [
  'from-emerald-500 to-teal-700',
  'from-sky-500 to-blue-700',
  'from-indigo-500 to-violet-700',
  'from-purple-500 to-fuchsia-700',
  'from-rose-500 to-pink-700',
  'from-amber-500 to-orange-700',
  'from-teal-500 to-emerald-700',
  'from-cyan-500 to-blue-800'
];

function getGradient(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % GRADIENTS.length;
  return GRADIENTS[index];
}

export default function ChannelLogo({
  src,
  alt = '',
  channelName = '',
  className = 'w-full h-full object-contain',
  fallbackClassName = 'w-full h-full'
}) {
  const [hasError, setHasError] = useState(false);
  const name = channelName || alt || 'TV';
  const initials = getChannelInitials(name);
  const gradient = getGradient(name);

  // Jika logo error atau src kosong, tampilkan fallback badge modern
  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-lg bg-gradient-to-br ${gradient} text-white shadow-inner font-extrabold select-none p-1 relative overflow-hidden ${fallbackClassName}`}
        title={name}
      >
        <span className="text-[10px] sm:text-xs leading-none tracking-wider font-mono drop-shadow">
          {initials}
        </span>
        <Tv className="w-2.5 h-2.5 opacity-60 absolute bottom-0.5 right-0.5" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || name}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
}
