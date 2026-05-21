import React from 'react';

interface ProfileAvatarProps {
  avatarUrl?: string;
  name: string;
  className?: string;
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({ className = "h-9 w-9" }) => {
  // To meet the user's explicit preference of avoiding artificial/stock photography avatars,
  // we render a highly polished, vector-based neutral profile silhouette that exactly matches 
  // the requested visual language: a clean gray background circle and an elegant light gray silhouette.
  return (
    <div className={`rounded-full overflow-hidden shrink-0 border border-neutral-100/80 bg-white flex items-center justify-center shadow-xs ${className}`}>
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="w-full h-full"
      >
        {/* Precise corporate-grade neutral gray circle background */}
        <circle cx="50" cy="50" r="50" fill="#A3A3A3" />
        
        {/* Balanced head silhouette */}
        <circle cx="50" cy="36.5" r="14.5" fill="#F3F4F6" />
        
        {/* Smooth shoulder curve flowing into the lower circle arc */}
        <path 
          d="M22 83c0-13.5 12.5-24.5 28-24.5s28 11 28 24.5z" 
          fill="#F3F4F6" 
        />
      </svg>
    </div>
  );
};
