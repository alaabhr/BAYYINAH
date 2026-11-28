
import httpx

BASE_URL = "https://ummahapi.com/api"


async def search_quran(query: str):
    url = f"{BASE_URL}/quran/search"

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(
            url,
            params={"q": query}
        )
        response.raise_for_status()
        return response.json()


async def search_duas(query: str):
    url = f"{BASE_URL}/duas/search"

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(
            url,
            params={"query": query}
        )
        response.raise_for_status()
        return response.json()


async def get_muyassar_tafsir(surah_number: int):
    url = f"{BASE_URL}/tafsir/muyassar/surah/{surah_number}"

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(url)
        response.raise_for_status()
        return response.json()


async def search_hadith(query: str):
    url = f"{BASE_URL}/hadith/search"

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(
            url,
            params={"q": query}
        )
        response.raise_for_status()
        return response.json()
