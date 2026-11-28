
from fastapi import APIRouter, HTTPException
from services.asma_meanings import ASMA_MEANINGS

from services.asma_service import (
    get_all_names,
    get_name_by_number,
    get_random_name,
    search_names,
)

router = APIRouter(
    prefix="/asma",
    tags=["Asma Ul Husna"]
)


@router.get("/")
async def all_names():
    try:
        result = await get_all_names()

        if result.get("success") and result.get("data"):
            names = result["data"].get("names", [])

            for item in names:
                item["arabic_meaning"] = ASMA_MEANINGS.get(
                    item["number"],
                    "المعنى العربي غير متوفر حاليًا."
                )

        return result

    except Exception as e:
        raise HTTPException(
            status_code=502,
            detail=f"تعذر جلب أسماء الله الحسنى: {str(e)}"
        )

@router.get("/random")
async def random_name():
    try:
        return await get_random_name()
    except Exception as e:
        raise HTTPException(
            status_code=502,
            detail=f"تعذر جلب اسم عشوائي: {str(e)}"
        )


@router.get("/search")
async def search(query: str):
    try:
        return await search_names(query)
    except Exception as e:
        raise HTTPException(
            status_code=502,
            detail=f"تعذر البحث عن الاسم: {str(e)}"
        )


@router.get("/{number}")
async def name_by_number(number: int):
    if number < 1 or number > 99:
        raise HTTPException(
            status_code=400,
            detail="رقم الاسم يجب أن يكون بين 1 و99"
        )

    try:
        return await get_name_by_number(number)
    except Exception as e:
        raise HTTPException(
            status_code=502,
            detail=f"تعذر جلب الاسم: {str(e)}"
        )
