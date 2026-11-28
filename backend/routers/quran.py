from fastapi import APIRouter, HTTPException
import httpx
from services.quran_service import fetch_surah
router = APIRouter()
@router.get("/quran/surah/{number}")
async def get_surah(number: int):

    if number < 1 or number > 114:
        raise HTTPException(
            status_code=400,
            detail="Surah number must be between 1 and 114."
        )

    try:
        return await fetch_surah(number)

    except httpx.HTTPError:
        raise HTTPException(
            status_code=502,
            detail="Unable to retrieve Quran data from Ummah API."
        )