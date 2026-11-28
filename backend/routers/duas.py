
from fastapi import APIRouter, HTTPException
import httpx

router = APIRouter()

UMMAH_API = "https://ummahapi.com/api/duas"


async def fetch_ummah(endpoint=""):
    url = f"{UMMAH_API}{endpoint}"

    try:
        async with httpx.AsyncClient(timeout=20) as client:
            response = await client.get(url)

        response.raise_for_status()
        return response.json()

    except httpx.HTTPError as e:
      print("UmmahAPI original error:",repr(e))
      raise HTTPException(
          status_code=502,
          detail="Unable to connect to UmmahAPI."
    )

@router.get("/duas")
async def get_duas():
    return await fetch_ummah()


@router.get("/duas/categories")
async def get_categories():
    return await fetch_ummah("/categories")


@router.get("/duas/random")
async def get_random_dua():
    return await fetch_ummah("/random")


@router.get("/duas/search")
async def search_duas(q: str):
    if not q.strip():
        raise HTTPException(
            status_code=400,
            detail="Search term cannot be empty."
        )

    return await fetch_ummah(f"/search?q={q}")


@router.get("/duas/category/{category}")
async def get_duas_by_category(category: str):
    return await fetch_ummah(f"/category/{category}")


@router.get("/duas/{dua_id}")
async def get_dua_by_id(dua_id: int):
    return await fetch_ummah(f"/{dua_id}")
