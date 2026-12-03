import type {
  PlayerCategoryKey,
  PlayerCategoryResponse,
  PlayerProfileResponse,
  PlayerSearchResponse,
  PlayersLeadersResponse,
} from "../types/players";
import type { GameType } from "../types/standings";
import { API_BASE } from "./config";

export async function fetchPlayerLeaders(
  season = "",
  gameType: GameType = 2,
): Promise<PlayersLeadersResponse> {
  const params = new URLSearchParams({ game_type: String(gameType) });
  if (season) params.set("season", season);

  const response = await fetch(`${API_BASE}/api/players/leaders?${params}`, {
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error(`Failed to load player leaders (${response.status})`);
  }
  return response.json() as Promise<PlayersLeadersResponse>;
}

export async function fetchPlayerCategory(
  category: PlayerCategoryKey,
  qualifiedOnly = true,
  season = "",
  gameType: GameType = 2,
): Promise<PlayerCategoryResponse> {
  const params = new URLSearchParams({ game_type: String(gameType) });
  if (season) params.set("season", season);
  if (category === "goalies") {
    params.set("qualified_only", String(qualifiedOnly));
  }

  const response = await fetch(
    `${API_BASE}/api/players/category/${category}?${params}`,
    {
      credentials: "include",
    },
  );
  if (!response.ok) {
    throw new Error(`Failed to load ${category} list (${response.status})`);
  }
  return response.json() as Promise<PlayerCategoryResponse>;
}

export async function searchPlayers(
  q: string,
  season = "",
  gameType: GameType = 2,
): Promise<PlayerSearchResponse> {
  const params = new URLSearchParams({
    q,
    game_type: String(gameType),
  });
  if (season) params.set("season", season);

  const response = await fetch(`${API_BASE}/api/players/search?${params}`, {
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error(`Search failed (${response.status})`);
  }
  return response.json() as Promise<PlayerSearchResponse>;
}

export async function fetchPlayerProfile(
  playerId: number,
  season = "",
  gameType: GameType = 2,
): Promise<PlayerProfileResponse> {
  const params = new URLSearchParams({ game_type: String(gameType) });
  if (season) params.set("season", season);

  const response = await fetch(
    `${API_BASE}/api/players/${playerId}?${params}`,
    {
      credentials: "include",
    },
  );
  if (!response.ok) {
    throw new Error(`Failed to load player profile (${response.status})`);
  }
  return response.json() as Promise<PlayerProfileResponse>;
}
