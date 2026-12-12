import { NextRequest, NextResponse } from "next/server";

const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const USERNAME = "Najmul-Huda70";

const CALENDAR_QUERY = `
  query($username: String!, $from: DateTime, $to: DateTime) {
    user(login: $username) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

const levelMap: Record<string, 0 | 1 | 2 | 3 | 4> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

function getDateRange(yearParam: string | null): {
  from?: string;
  to?: string;
  isLastYear: boolean;
} {
  if (!yearParam || yearParam === "last") {
    return { isLastYear: true };
  }

  const parsedYear = Number(yearParam);
  if (!Number.isInteger(parsedYear) || parsedYear < 2008 || parsedYear > 2100) {
    return { isLastYear: true };
  }

  return {
    from: `${parsedYear}-01-01T00:00:00Z`,
    to: `${parsedYear}-12-31T23:59:59Z`,
    isLastYear: false,
  };
}

export async function GET(req: NextRequest) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: "Missing GITHUB_TOKEN in environment variables" },
      { status: 500 }
    );
  }

  const yearParam = req.nextUrl.searchParams.get("year");
  const { from, to, isLastYear } = getDateRange(yearParam);

  try {
    const response = await fetch(GITHUB_GRAPHQL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: CALENDAR_QUERY,
        variables: {
          username: USERNAME,
          ...(from && to ? { from, to } : {}),
        },
      }),
      next: { revalidate: 300 }, // ৫ মিনিট পরপর আপডেট চেক করবে
    });

    const json = await response.json();

    if (!response.ok || json.errors) {
      return NextResponse.json(
        { error: json.errors?.[0]?.message || "GitHub GraphQL request failed" },
        { status: 500 }
      );
    }

    const calendar =
      json?.data?.user?.contributionsCollection?.contributionCalendar;

    if (!calendar) {
      return NextResponse.json(
        { error: "Contribution calendar not found" },
        { status: 404 }
      );
    }

    const activities = calendar.weeks.flatMap(
      (week: {
        contributionDays: {
          date: string;
          contributionCount: number;
          contributionLevel: string;
        }[];
      }) =>
        week.contributionDays.map((day) => ({
          date: day.date,
          count: day.contributionCount,
          level: levelMap[day.contributionLevel] ?? 0,
        }))
    );

    return NextResponse.json({
      total: calendar.totalContributions,
      isLastYear,
      activities,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch GitHub contributions" },
      { status: 500 }
    );
  }
}