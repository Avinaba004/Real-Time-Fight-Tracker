from typing import List, Dict, Any
from app.clients.opensky import OpenSkyClient

class FlightService:
    def __init__(self, opensky_client: OpenSkyClient) -> None:
        self.opensky_client = opensky_client

    async def get_active_flights(self) -> List[Dict[str, Any]]:
        """
        Process and return active flight telemetry.
        """
        # Placeholder for future integration
        return []
