
import httpx

BASE_URL = "https://ummahapi.com/api"


async def get_today_hijri():
    async with httpx.AsyncClient(timeout=20) as client:
        response = await client.get(
            f"{BASE_URL}/today-hijri",
            params={"timezone": "Africa/Algiers"}
        )
        response.raise_for_status()
        return response.json()


async def get_islamic_months(year=None):
    params = {}
    if year is not None:
        params["year"] = year

    async with httpx.AsyncClient(timeout=20) as client:
        response = await client.get(
            f"{BASE_URL}/moon/months",
            params=params
        )
        response.raise_for_status()
        return response.json()


async def convert_to_hijri(date):
    async with httpx.AsyncClient(timeout=20) as client:
        response = await client.get(
            f"{BASE_URL}/hijri-date",
            params={
                "date": date,
                "timezone": "Africa/Algiers"
            }
        )
        response.raise_for_status()
        return response.json()


async def convert_to_gregorian(year, month, day):
    async with httpx.AsyncClient(timeout=20) as client:
        response = await client.get(
            f"{BASE_URL}/gregorian-date",
            params={
                "year": year,
                "month": month,
                "day": day
            }
        )
        response.raise_for_status()
        return response.json()


async def get_islamic_events():
    async with httpx.AsyncClient(timeout=20) as client:
        response = await client.get(
            f"{BASE_URL}/islamic-events",
            params={"timezone": "Africa/Algiers"}
        )
        response.raise_for_status()
        return response.json()
