export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: string;
  newTab: boolean;
}

export const socialLinks: SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    url: 'mailto:sajanb225@gmail.com',
    icon: 'Mail',
    newTab: false,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    url: 'https://wa.me/919760759903?text=Hi%20Sajan%2C%20',
    icon: 'MessageCircle',
    newTab: false,
  },
  {
    id: 'phone',
    label: 'Phone',
    url: 'tel:+919760759903',
    icon: 'Phone',
    newTab: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sajan-bisht/',
    icon: 'Linkedin',
    newTab: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/SajanBisht',
    icon: 'Github',
    newTab: true,
  },
  {
    id: 'twitter',
    label: 'X / Twitter',
    url: 'https://x.com/sajanbishtdev',
    icon: 'Twitter',
    newTab: true,
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    url: 'https://leetcode.com/u/Sajan_Bisht/',
    icon: 'Code2',
    newTab: true,
  },
  {
    id: 'codeforces',
    label: 'Codeforces',
    url: 'https://codeforces.com/profile/Sajan_Bisht',
    icon: 'Terminal',
    newTab: true,
  },
  {
    id: 'codechef',
    label: 'CodeChef',
    url: 'https://www.codechef.com/users/sajanbisht',
    icon: 'ChefHat',
    newTab: true,
  },
  {
    id: 'atcoder',
    label: 'AtCoder',
    url: 'https://atcoder.jp/users/SajanBisht',
    icon: 'Trophy',
    newTab: true,
  },
];

export const contactInfo = {
  email: 'sajanb225@gmail.com',
  phone: '+91 9760759903',
  location: 'Dehradun, India',
};