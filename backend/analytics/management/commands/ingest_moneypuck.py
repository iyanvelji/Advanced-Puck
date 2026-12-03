from django.core.management.base import BaseCommand
from analytics.models import TeamStanding
from analytics.services.moneypuck import refresh_all_moneypuck


class Command(BaseCommand):
    help = (
        "Download and cache official MoneyPuck season CSVs (skaters, goalies, teams)."
    )

    def add_arguments(self, parser):
        parser.add_argument(
            "--season",
            type=str,
            default=None,
            help="Season ID in YYYYYYYY format (defaults to latest season in DB).",
        )
        parser.add_argument(
            "--game-type",
            type=int,
            default=2,
            choices=[2, 3],
            help="2 for Regular Season (default), 3 for Playoffs.",
        )

    def handle(self, *args, **options):
        season_id = options["season"] or (
            TeamStanding.objects.values_list("season_id", flat=True)
            .distinct()
            .order_by("-season_id")
            .first()
            or "20262027"
        )
        game_type = options["game_type"]
        phase = "playoffs" if game_type == 3 else "regular"
        counts = refresh_all_moneypuck(season_id, game_type=game_type)
        self.stdout.write(
            self.style.SUCCESS(
                f"Cached MoneyPuck {season_id[:4]} ({phase}) CSVs: "
                f"{counts.get('skaters', 0)} skater rows, "
                f"{counts.get('goalies', 0)} goalie rows, "
                f"{counts.get('teams', 0)} team rows."
            )
        )
