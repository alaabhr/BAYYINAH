
import httpx

BASE_URL = "https://ummahapi.com/api"


async def get_all_names():
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(
            f"{BASE_URL}/asma-ul-husna"
        )
        response.raise_for_status()
        return response.json()


async def get_name_by_number(number: int):
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(
            f"{BASE_URL}/asma-ul-husna/{number}"
        )
        response.raise_for_status()
        return response.json()


async def get_random_name():
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(
            f"{BASE_URL}/asma-ul-husna/random"
        )
        response.raise_for_status()
        return response.json()


async def search_names(query: str):
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(
            f"{BASE_URL}/asma-ul-husna/search",
            params={"q": query}
        )
        response.raise_for_status()
        return response.json()
