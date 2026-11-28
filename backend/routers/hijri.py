
from fastapi import APIRouter, HTTPException
from services.hijri_service import (
    get_today_hijri,
    get_islamic_months,
    convert_to_hijri,
    convert_to_gregorian,
    get_islamic_events,
)

router = APIRouter(prefix="/hijri", tags=["Hijri Calendar"])


@router.get("/today")
async def today():
    try:
        return await get_today_hijri()
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/months")
async def months(year: int = None):
    try:
        return await get_islamic_months(year)
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/convert")
async def to_hijri(date: str):
    try:
        return await convert_to_hijri(date)
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/convert-to-gregorian")
async def to_gregorian(year: int, month: int, day: int):
    try:
        return await convert_to_gregorian(year, month, day)
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/events")
async def events():
    try:
        return await get_islamic_events()
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))
