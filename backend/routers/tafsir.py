
from fastapi import APIRouter, HTTPException
import httpx

router = APIRouter()

UMMAH_API = "https://ummahapi.com/api/tafsir"

AVAILABLE_TAFSIRS = ["muyassar", "ibn_kathir_ar"]


@router.get("/{tafsir}/surah/{surah}")
async def get_surah_tafsir(tafsir: str, surah: int):

    if tafsir not in AVAILABLE_TAFSIRS:
        raise HTTPException(
            status_code=400,
            detail="Invalid tafsir source."
        )

    if surah < 1 or surah > 114:
        raise HTTPException(
            status_code=400,
            detail="Surah number must be between 1 and 114."
        )

    url = f"{UMMAH_API}/{tafsir}/surah/{surah}"

    try:
        async with httpx.AsyncClient(timeout=30) as client:
            response = await client.get(url)

        response.raise_for_status()
        return response.json()

    except httpx.HTTPError as e:
        print("Tafsir API error:", repr(e))

        raise HTTPException(
            status_code=502,
            detail="Unable to connect to UmmahAPI Tafsir."
        )
