export interface CPPlatform {
  id: string;
  name: string;
  handle: string;
  url: string;
  color: string;
  stats: { label: string; value: string | number; highlight?: boolean }[];
}

export const cpPlatforms: CPPlatform[] = [
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: 'Sajan_Bisht',
    url: 'https://leetcode.com/u/Sajan_Bisht/',
    color: '#FFA116',
    stats: [
      { label: 'Rating', value: 1500, highlight: true },
      { label: 'Problems Solved', value: '600+', highlight: true },
      { label: 'Easy', value: '200+' },
      { label: 'Medium', value: '300+' },
      { label: 'Hard', value: '50+' },
    ],
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    handle: 'Sajan_Bisht',
    url: 'https://codeforces.com/profile/Sajan_Bisht',
    color: '#1DA1F2',
    stats: [
      { label: 'Rating', value: 1500, highlight: true },
      { label: 'Max Rating', value: 1500 },
      { label: 'Rank', value: 'Specialist' },
      { label: 'Contests', value: '30+' },
    ],
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'SajanBisht',
    url: 'https://github.com/SajanBisht',
    color: '#6e5494',
    stats: [
      { label: 'Contributions', value: '500+', highlight: true },
      { label: 'Public Repos', value: '15+' },
      { label: 'Stars Earned', value: '50+' },
    ],
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    handle: 'sajanbisht',
    url: 'https://www.codechef.com/users/sajanbisht',
    color: '#5B4638',
    stats: [
      { label: 'Problems Solved', value: '100+', highlight: true },
      { label: 'Stars', value: '3' },
      { label: 'Contests', value: '20+' },
    ],
  },
  {
    id: 'atcoder',
    name: 'AtCoder',
    handle: 'SajanBisht',
    url: 'https://atcoder.jp/users/SajanBisht',
    color: '#0ea5e9',
    stats: [
      { label: 'Current Rating', value: 800, highlight: true },
      { label: 'Highest Rating', value: 850 },
      { label: 'Rank/Color', value: 'Kyu' },
      { label: 'Contests', value: '10+' },
    ],
  },
];
