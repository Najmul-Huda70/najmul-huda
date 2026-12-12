import { NextResponse } from "next/server";

const CF_HANDLE = "Bit_Riser"; // তোমার Codeforces হ্যান্ডেল বসাও

type CFSubmission = {
  verdict?: string;
  problem: {
    contestId?: number;
    index: string;
    name: string;
    rating?: number;
    tags: string[];
  };
};

export async function GET() {
  try {
    const [statusRes, infoRes] = await Promise.all([
      fetch(`https://codeforces.com/api/user.status?handle=${CF_HANDLE}`, {
        next: { revalidate: 1800 }, // ৩০ মিনিট ক্যাশ
      }),
      fetch(`https://codeforces.com/api/user.info?handles=${CF_HANDLE}`, {
        next: { revalidate: 1800 },
      }),
    ]);

    const statusJson = await statusRes.json();
    const infoJson = await infoRes.json();

    if (statusJson.status !== "OK") {
      return NextResponse.json(
        { error: statusJson.comment || "Failed to fetch Codeforces status" },
        { status: 500 }
      );
    }

    const submissions: CFSubmission[] = statusJson.result || [];
    const solvedMap = new Map<string, CFSubmission["problem"]>();

    for (const sub of submissions) {
      if (sub.verdict === "OK") {
        const key = `${sub.problem.contestId ?? "gym"}-${sub.problem.index}`;
        if (!solvedMap.has(key)) {
          solvedMap.set(key, sub.problem);
        }
      }
    }

    const tagCounts: Record<string, number> = {};
    for (const problem of solvedMap.values()) {
      for (const tag of problem.tags) {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      }
    }

    const tags = Object.entries(tagCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    const user = infoJson.status === "OK" ? infoJson.result?.[0] : null;

    return NextResponse.json({
      handle: CF_HANDLE,
      totalSolved: solvedMap.size,
      rating: user?.rating ?? null,
      maxRating: user?.maxRating ?? null,
      rank: user?.rank ?? null,
      tags,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to connect to Codeforces API" },
      { status: 500 }
    );
  }
}