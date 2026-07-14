import { NextResponse } from 'next/server';

export const revalidate = 21600; // 6 hours

const LEETCODE_USERNAME = 'Sajan_Bisht';

const QUERY = `
  query userProfileCalendar($username: String!, $year: Int!) {
    matchedUser(username: $username) {
      username
      submitStats: submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
        totalSubmissionNum {
          difficulty
          count
        }
      }
      userCalendar(year: $year) {
        activeYears
        streak
        totalActiveDays
        submissionCalendar
      }
    }
  }
`;

interface LeetCodeResponse {
  matchedUser: {
    username: string;
    submitStats: {
      acSubmissionNum: { difficulty: string; count: number }[];
    };
    userCalendar: {
      activeYears: number[];
      streak: number;
      totalActiveDays: number;
      submissionCalendar: string;
    };
  } | null;
}

export async function GET() {
  try {
    const year = new Date().getFullYear();
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (compatible; PortfolioBot/1.0)',
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { username: LEETCODE_USERNAME, year },
      }),
    });

    if (!res.ok) throw new Error(`LeetCode API returned ${res.status}`);

    const json: { data: LeetCodeResponse } = await res.json();
    const user = json.data?.matchedUser;

    if (!user) throw new Error('LeetCode user not found');

    const submissionCalendar: Record<string, number> = JSON.parse(
      user.userCalendar.submissionCalendar
    );

    const difficultyBreakdown = user.submitStats.acSubmissionNum.reduce(
      (acc, item) => {
        acc[item.difficulty.toLowerCase()] = item.count;
        return acc;
      },
      {} as Record<string, number>
    );

    const totalSolved = difficultyBreakdown.all || 0;

    return NextResponse.json({
      username: user.username,
      totalSolved,
      difficulty: {
        easy: difficultyBreakdown.easy || 0,
        medium: difficultyBreakdown.medium || 0,
        hard: difficultyBreakdown.hard || 0,
      },
      streak: user.userCalendar.streak,
      totalActiveDays: user.userCalendar.totalActiveDays,
      activeYears: user.userCalendar.activeYears,
      submissionCalendar,
    });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to fetch LeetCode stats', message: (err as Error).message },
      { status: 502 }
    );
  }
}
