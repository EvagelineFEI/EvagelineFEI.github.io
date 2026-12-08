import React from 'react';
import { BookOpen, Github, GraduationCap, Linkedin, Mail } from 'lucide-react';
import { SocialLink } from '../data/about';

interface SocialIconProps {
  kind: SocialLink['kind'];
  size?: number;
}

export const SocialIcon: React.FC<SocialIconProps> = ({ kind, size = 15 }) => {
  switch (kind) {
    case 'github':
      return <Github size={size} />;
    case 'scholar':
      return <GraduationCap size={size + 1} />;
    case 'openreview':
      return <BookOpen size={size} />;
    case 'linkedin':
      return <Linkedin size={size} />;
    case 'x':
    case 'X':
    case 'twitter':
      return (
        <svg
          width={size - 1}
          height={size - 1}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'email':
      return <Mail size={size} />;
  }
};
