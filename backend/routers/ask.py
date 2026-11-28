
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import traceback

from services.retrieval_service import (
    retrieve_sources,
    get_filtered_sources,
    format_sources,
)

router = APIRouter()


class QuestionRequest(BaseModel):
    question: str


@router.post("/ask")
async def ask_question(request: QuestionRequest):

    question = request.question.strip()

    if not question:
        raise HTTPException(
            status_code=400,
            detail="Please enter a question."
        )

    try:
       
        retrieved = await retrieve_sources(question)

       
        filtered_sources = get_filtered_sources(retrieved)

        
        context = format_sources(retrieved)

        
        source_counts = {
            "quran": len(filtered_sources.get("quran") or []),
            "hadith": len(filtered_sources.get("hadith") or []),
            "duas": len(filtered_sources.get("duas") or [])
        }

        # 5. إرجاع المصادر مباشرة
        return {
            "status": "success",
            "question": question,
            "answer": (
                "تم استرجاع النصوص المرتبطة ببحثك "
                "من القرآن الكريم والأحاديث النبوية. "
                "يمكنك مراجعة المصادر الأصلية أدناه."
            ),
            "sources": source_counts,
            "source_details": filtered_sources,
            "sources_available": bool(context)
        }

    except Exception as e:

        print("\n========== FULL ERROR ==========")
        print("Retrieval error:", repr(e))
        traceback.print_exc()
        print("================================\n")

        raise HTTPException(
            status_code=503,
            detail="Unable to retrieve sources."
        )
