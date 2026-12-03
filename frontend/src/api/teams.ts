import type { GameType } from "../types/standings";
import type { TeamProfileResponse } from "../types/teams";
import { API_BASE } from "./config";

export async function fetchTeamProfile(
  teamAbbrev: string,
  season = "",
  gameType: GameType = 2,
): Promise<TeamProfileResponse> {
  const params = new URLSearchParams({ game_type: String(gameType) });
  if (season) params.set("season", season);

  const response = await fetch(
    `${API_BASE}/api/teams/${encodeURIComponent(teamAbbrev)}?${params}`,
    {
      credentials: "include",
    },
  );

  if (!response.ok) {
    throw new Error(
      `Failed to load ${teamAbbrev} profile (${response.status})`,
    );
  }

  return (await response.json()) as TeamProfileResponse;
}
