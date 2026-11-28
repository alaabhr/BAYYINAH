
import re
import unicodedata

from services.ummah_service import (
    search_quran,
    search_duas,
    search_hadith,
)


KEYWORDS_MAP = {
    "الصلاة": "prayer",
    "صلاة": "prayer",
    "الزكاة": "zakat",
    "الصيام": "fasting",
    "رمضان": "ramadan",
    "الحج": "hajj",
    "الصبر": "patience",
    "التوبة": "repentance",
    "الدعاء": "dua",
    "الأذكار": "dhikr",
    "الإيمان": "faith",
    "العبادة": "worship",
    "الصدق": "truthfulness",
    "الأخلاق": "morality",
    "الرحمة": "mercy",
    "التوكل": "trust in Allah",
    "الشكر": "gratitude",
    "الاستغفار": "forgiveness",
    "الوالدين": "parents",
    "الأم": "mother",
    "الأب": "father",
    "العلم": "knowledge",
    "القرآن": "quran",
    "الجنة": "paradise",
    "النار": "hell",
    "الذكر": "dhikr",
    "الحياء": "modesty",
    "العدل": "justice",
    "الظلم": "injustice",
    "المرض": "illness",
    "الموت": "death",
    "القلق": "anxiety",
    "الحزن": "sadness",
}

STOP_WORDS = {
    "ما", "ماذا", "هل", "كيف", "لماذا", "متى",
    "في", "من", "عن", "على", "الى", "إلى",
    "هو", "هي", "هذا", "هذه", "ذلك", "تلك",
    "ماهي", "وما", "الذي", "التي", "مع",
    "ماهو", "انا", "انت", "نحن", "ما", "أهمية",
    "اهمية", "يعني", "معنى", "عن",

    "the", "what", "how", "why", "when",
    "is", "are", "in", "on", "of", "to",
    "for", "and", "a", "an", "about",
    "does", "do", "can", "could", "should",
}

SOURCE_FIELDS = {
    "quran": [
        "arabic",
        "translation",
    ],
    "hadith": [
        "arabic",
        "english",
    ],
    "duas": [
        "title",
        "arabic",
        "translation",
    ],
}


def normalize_text(text: str) -> str:

    text = str(text or "").lower()

    text = unicodedata.normalize("NFKD", text)

    text = "".join(
        char
        for char in text
        if not unicodedata.combining(char)
    )

    text = re.sub(r"[أإآ]", "ا", text)
    text = text.replace("ى", "ي")
    text = text.replace("ة", "ه")
    text = text.replace("ـ", "")

    text = re.sub(r"[^\w\s]", " ", text)

    return re.sub(r"\s+", " ", text).strip()


NORMALIZED_STOP_WORDS = {
    normalize_text(word)
    for word in STOP_WORDS
}


def get_keywords(text: str) -> set:

    normalized = normalize_text(text)

    words = re.findall(
        r"[a-zA-Z]+|[\u0600-\u06FF]+",
        normalized
    )

    return {
        word
        for word in words
        if len(word) > 2
        and word not in NORMALIZED_STOP_WORDS
    }


def translate_search_terms(query: str) -> str:

    normalized_query = normalize_text(query)

    translated_terms = []

    for arabic_word, english_word in KEYWORDS_MAP.items():

        normalized_word = normalize_text(
            arabic_word
        )

        if normalized_word in normalized_query:

            if english_word not in translated_terms:
                translated_terms.append(english_word)

    if translated_terms:
        return " ".join(translated_terms)

    return query


def get_item_text(item: dict, source: str) -> str:

    fields = SOURCE_FIELDS.get(source, [])

    return " ".join(
        str(item.get(field, ""))
        for field in fields
        if item.get(field)
    )


def score_item(
    original_query: str,
    search_query: str,
    item: dict,
    source: str,
) -> int:

    if not isinstance(item, dict):
        return 0

    content = normalize_text(
        get_item_text(item, source)
    )

    if not content:
        return 0

    original_keywords = get_keywords(
        original_query
    )

    translated_keywords = get_keywords(
        search_query
    )

    keywords = (
        original_keywords
        | translated_keywords
    )

    if not keywords:
        return 0

    content_words = set(
        get_keywords(content)
    )

    score = 0

    for keyword in keywords:

        if keyword in content_words:
            score += 2

    normalized_original = normalize_text(
        original_query
    )

    if (
        normalized_original
        and normalized_original in content
    ):
        score += 3

    return score


def filter_relevant_items(
    original_query: str,
    search_query: str,
    items: list,
    source: str,
) -> list:

    if not isinstance(items, list):
        return []

    ranked = []

    for item in items:

        if not isinstance(item, dict):
            continue

        score = score_item(
            original_query,
            search_query,
            item,
            source,
        )

        # Conservative filtering:
        # reject weak matches instead of forcing results.
        if score >= 2:

            ranked.append({
                "score": score,
                "item": item,
            })

    ranked.sort(
        key=lambda result: result["score"],
        reverse=True,
    )

    selected = []

    seen_texts = set()

    for result in ranked:

        item = result["item"]

        normalized_content = normalize_text(
            get_item_text(item, source)
        )

        if normalized_content in seen_texts:
            continue

        seen_texts.add(
            normalized_content
        )

        selected.append(item)

        if len(selected) == 2:
            break

    return selected


async def retrieve_sources(query: str):

    search_query = translate_search_terms(
        query
    )

    print("Original question:", query)
    print("Search term:", search_query)

    results = {
        "query": query,
        "search_query": search_query,
        "quran": None,
        "hadith": None,
        "duas": None,
    }

    try:

        results["quran"] = await search_quran(
            search_query
        )

    except Exception as e:

        print("Quran search error:", repr(e))

    try:

        results["hadith"] = await search_hadith(
            search_query
        )

    except Exception as e:

        print("Hadith search error:", repr(e))

    try:

        results["duas"] = await search_duas(
            search_query
        )

    except Exception as e:

        print("Duas search error:", repr(e))

    return results


def extract_items(
    response: dict,
    key: str,
) -> list:

    if not isinstance(response, dict):
        return []

    if not response.get("success"):
        return []

    data = response.get("data", {})

    if not isinstance(data, dict):
        return []

    items = data.get(key, [])

    return items if isinstance(items, list) else []


def get_filtered_sources(
    results: dict,
) -> dict:

    original_query = results.get(
        "query", ""
    )

    search_query = results.get(
        "search_query", original_query
    )

    quran_items = extract_items(
        results.get("quran"),
        "results",
    )

    hadith_items = extract_items(
        results.get("hadith"),
        "hadiths",
    )

    duas_items = extract_items(
        results.get("duas"),
        "results",
    )

    return {

        "quran": filter_relevant_items(
            original_query,
            search_query,
            quran_items,
            "quran",
        ),

        "hadith": filter_relevant_items(
            original_query,
            search_query,
            hadith_items,
            "hadith",
        ),

        "duas": filter_relevant_items(
            original_query,
            search_query,
            duas_items,
            "duas",
        ),
    }



def format_sources(
    results: dict,
) -> str:

    filtered = get_filtered_sources(results)

    sections = []

    
    for verse in filtered["quran"]:

        sections.append(
            "مصدر من القرآن الكريم:\n"
            f"السورة: {verse.get('surah_name', '')}\n"
            f"رقم الآية: {verse.get('ayah', '')}\n"
            f"النص العربي: {verse.get('arabic', '')}\n"
            f"الترجمة: {verse.get('translation', '')}"
        )

   
    for item in filtered["hadith"]:

        sections.append(
            "مصدر من الأحاديث النبوية:\n"
            f"النص العربي: {item.get('arabic', '')}\n"
            f"الترجمة: {item.get('english', '')}\n"
            f"المجموعة: {item.get('collection_name', '')}\n"
            f"المرجع: {item.get('reference') or item.get('hadithnumber') or ''}\n"
            f"الدرجة: {item.get('grade', '')}"
        )

    
    for item in filtered["duas"]:

        dua_section = [
            "مصدر من الأدعية والأذكار:",
            f"العنوان: {item.get('title', '')}",
            f"النص العربي: {item.get('arabic', '')}",
            f"الترجمة: {item.get('translation', '')}",
        ]

        source_name = item.get("source")
        reference = item.get("reference")

        if source_name:
            dua_section.append(f"المصدر: {source_name}")

        if reference:
            dua_section.append(f"المرجع: {reference}")

        sections.append("\n".join(dua_section))

    return "\n\n".join(sections)

