import httpx


async def fetch_surah(number: int):

    url = f"https://ummahapi.com/api/quran/surah/{number}"

    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.get(
            url,
            params={"script": "uthmani"}
        )

        response.raise_for_status()

        return response.json()