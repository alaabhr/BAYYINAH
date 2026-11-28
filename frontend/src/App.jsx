
import { useState, useEffect } from "react";

import {
  BookOpen,
  Search,
  MessageCircle,
  Menu,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Headphones,
  Languages,
  PlayCircle,
  X,
  CalendarDays
} from "lucide-react";
import "./App.css";

const surahs = [
  "الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة",
  "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس",
  "هود", "يوسف", "الرعد", "إبراهيم", "الحجر",
  "النحل", "الإسراء", "الكهف", "مريم", "طه",
  "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان",
  "الشعراء", "النمل", "القصص", "العنكبوت", "الروم",
  "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر",
  "يس", "الصافات", "ص", "الزمر", "غافر",
  "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية",
  "الأحقاف", "محمد", "الفتح", "الحجرات", "ق",
  "الذاريات", "الطور", "النجم", "القمر", "الرحمن",
  "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة",
  "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق",
  "التحريم", "الملك", "القلم", "الحاقة", "المعارج",
  "نوح", "الجن", "المزمل", "المدثر", "القيامة",
  "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس",
  "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج",
  "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد",
  "الشمس", "الليل", "الضحى", "الشرح", "التين",
  "العلق", "القدر", "البينة", "الزلزلة", "العاديات",
  "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل",
  "قريش", "الماعون", "الكوثر", "الكافرون", "النصر",
  "المسد", "الإخلاص", "الفلق", "الناس"
];

function App() {
  const [page, setPage] = useState("home");

  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState(null);
  const [answerSource, setAnswerSource] = useState(null);
  const [error, setError] = useState("");
  const [serverStatus, setServerStatus] = useState("جاري الاتصال...");

  const [selectedSurah, setSelectedSurah] = useState("1");
  const [readingBookmark, setReadingBookmark] = useState(() => {
  try {
    const saved = localStorage.getItem("bayyinah-reading-bookmark");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
});

const [pendingBookmarkNavigation, setPendingBookmarkNavigation] =
  useState(null);
  const [surahData, setSurahData] = useState(null);
  const [isSurahLoading, setIsSurahLoading] = useState(false);
  const [surahError, setSurahError] = useState("");

  const [showTranslation, setShowTranslation] = useState(false);
  const [translationLanguage, setTranslationLanguage] = useState("french");

  const [selectedReciter, setSelectedReciter] = useState("");
  const [showAudio, setShowAudio] = useState(false);
  const [verseSearch, setVerseSearch] = useState("");
  const [surahSearch, setSurahSearch] = useState("");
  const [duaCategories, setDuaCategories] = useState([]);
  const [selectedDuaCategory, setSelectedDuaCategory] = useState(null);
  const [duas, setDuas] = useState([]);
  const [isDuaLoading, setIsDuaLoading] = useState(false);
  const [duasError, setDuasError] = useState("");
  
const [tafsirData, setTafsirData] = useState(null);
const [selectedTafsir, setSelectedTafsir] = useState("muyassar");
const [isTafsirLoading, setIsTafsirLoading] = useState(false);
const [tafsirError, setTafsirError] = useState("");
const [tafsirSearch, setTafsirSearch] = useState("");
const [hijriDate, setHijriDate] = useState(null);
const [hijriLoading, setHijriLoading] = useState(false);
const [hijriError, setHijriError] = useState("");
const [islamicEvents, setIslamicEvents] = useState(null);
const [conversionMode, setConversionMode] = useState("toHijri");
const [conversionDate, setConversionDate] = useState("");
const [conversionResult, setConversionResult] = useState(null);
const [conversionLoading, setConversionLoading] = useState(false);
const [conversionError, setConversionError] = useState("");

const [asmaNames, setAsmaNames] = useState([]);
const [asmaLoading, setAsmaLoading] = useState(false);
const [asmaError, setAsmaError] = useState("");
const [activeAsma, setActiveAsma] = useState(null);


  
const handleAsk = async () => {
  if (!question.trim() || isLoading) return;

  setIsLoading(true);
  setAnswer("");
  setSources(null);
  setAnswerSource(null);
  setError("");

  try {
    const response = await fetch(
      "https://bayyinah-backend-h79a.onrender.com/api/ask",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question: question
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "حدث خطأ أثناء إرسال السؤال");
    }

    setAnswer(data.answer || "");
    setSources(data.source_details || null);
  } catch (err) {
    setError(err.message || "تعذر الاتصال بالخادم");
  } finally {
    setIsLoading(false);
  }
};

const renderSourceDetails = () => {
  if (!sources) return null;

  const sourceGroups = [
  {
    key: "quran",
    title: "القرآن الكريم",
    items: sources.quran || []
  },
  {
    key: "hadith",
    title: "الأحاديث النبوية",
    items: sources.hadith || []
  }
];
  const hasSources = sourceGroups.some(
    (group) => group.items.length > 0
  );

  if (!hasSources) {
    return (
      <p className="no-sources">
        لم يتم العثور على نصوص اجتازت معايير البحث.
      </p>
    );
  }

  return (
    <div className="source-details">

      <h4>المصادر المسترجعة</h4>

      {sourceGroups.map((group) =>
        group.items.length > 0 && (
          <div className="source-group" key={group.key}>

            <h5>{group.title}</h5>

            {group.items.map((item, index) => (
              <div className="source-item" key={item.id || item.verse_key || index}>

                {group.key === "quran" && (
                  <>
                    <p className="source-reference">
                      {item.surah_name || "القرآن الكريم"}
                      {" — "}
                      الآية {item.ayah ?? "غير محددة"}
                    </p>

                    <p className="source-arabic">
                      {item.arabic}
                    </p>

                    {item.translation && (
                      <p>{item.translation}</p>
                    )}
                  </>
                )}

                {group.key === "hadith" && (
                  <>
                    <p className="source-arabic">
                      {item.arabic}
                    </p>

                    {item.english && (
                      <p>{item.english}</p>
                    )}

                    <p className="source-reference">
                      المجموعة: {item.collection_name || "غير محددة"}
                    </p>

                    {item.reference && (
                      <p>المرجع: {item.reference}</p>
                    )}

                    {item.grade && (
                      <p>الدرجة: {item.grade}</p>
                    )}
                  </>
                )}

                {group.key === "duas" && (
                  <>
                    <p className="source-reference">
                      {item.title || "دعاء"}
                    </p>

                    <p className="source-arabic">
                      {item.arabic}
                    </p>

                    {item.translation && (
                      <p>{item.translation}</p>
                    )}

                    {item.source && (
                      <p>المصدر: {item.source}</p>
                    )}

                    {item.reference && (
                      <p>المرجع: {item.reference}</p>
                    )}
                  </>
                )}

              </div>
            ))}

          </div>
        )
      )}

      
    </div>
  );
};


  const fetchDuaCategories = async () => {
  try {
    const response = await fetch(
      "https://bayyinah-backend-h79a.onrender.com/api/duas/categories"
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "تعذر جلب التصنيفات");
    }

    setDuaCategories(
  Array.isArray(data.data)
    ? data.data
    : Array.isArray(data.data?.categories)
      ? data.data.categories
      : []
);

  } catch (err) {
    console.error("Dua categories error:", err);
  }
};
const fetchDuasByCategory = async (category) => {
  setIsDuaLoading(true);
  setDuas([]);

  try {
    const response = await fetch(
      `https://bayyinah-backend-h79a.onrender.com/api/duas/category/${encodeURIComponent(category)}`
    );

    const data = await response.json();
    console.log("Duas API response:", data);

    if (!response.ok) {
      throw new Error(data.detail || "تعذر جلب الأدعية");
    }

    console.log("Duas array:", data.data.duas);
    setDuas(data.data.duas);
    console.log("First dua details:", data.data.duas[0]);

  } catch (err) {
    console.error("Duas error:", err);
  } finally {
    setIsDuaLoading(false);
  }
};
const fetchTafsir = async (surahNumber, tafsirSource = "muyassar") => {
  setIsTafsirLoading(true);
  setTafsirError("");
  setTafsirData(null);

  try {
    const response = await fetch(
      `https://bayyinah-backend-h79a.onrender.com/api/${tafsirSource}/surah/${surahNumber}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "تعذر تحميل التفسير");
    }

    setTafsirData(data.data);

  } catch (error) {
    console.error("Tafsir error:", error);
    setTafsirError(error.message || "حدث خطأ أثناء تحميل التفسير");
  } finally {
    setIsTafsirLoading(false);
  }
};
const openTafsirPage = () => {
  setPage("tafsir");

  fetchTafsir(
    selectedSurah,
    selectedTafsir
  );
};

  const fetchSurah = async (number) => {
    setIsSurahLoading(true);
    setSurahError("");
    setSurahData(null);

    try {
      const response = await fetch(
        `https://bayyinah-backend-h79a.onrender.com/api/quran/surah/${number}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "تعذر جلب السورة");
      }

      setSurahData(data.data);

    } catch (err) {
      setSurahError(err.message || "تعذر الاتصال بالخادم");
    } finally {
      setIsSurahLoading(false);
    }
  };

  useEffect(() => {
    fetch("https://bayyinah-backend-h79a.onrender.com/api/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error");
        }
        return response.json();
      })
      .then((data) => {
        setServerStatus(
          data.status === "healthy"
            ?""
            : "الخادم غير متاح"
        );
      })
      .catch(() => {
        setServerStatus("تعذر الاتصال بالخادم");
      });
  }, []);

useEffect(() => {
  if (page !== "asma") return;

  const fetchAsmaNames = async () => {
    setAsmaLoading(true);
    setAsmaError("");

    try {
      const response = await fetch(
        "https://bayyinah-backend-h79a.onrender.com/api/asma/"
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("تعذر جلب أسماء الله الحسنى");
      }

      setAsmaNames(result.data.names || []);
    } catch (error) {
      setAsmaError(error.message);
    } finally {
      setAsmaLoading(false);
    }
  };

  fetchAsmaNames();
}, [page]);

  useEffect(() => {
  if (page !== "hijri") return;

  const fetchHijriDate = async () => {
    setHijriLoading(true);
    setHijriError("");

    try {
      const response = await fetch(
        "https://bayyinah-backend-h79a.onrender.com/api/hijri/today"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "تعذر جلب التاريخ الهجري");
      }

      setHijriDate(data);
    } catch (err) {
      setHijriError(err.message || "تعذر الاتصال بالخادم");
    } finally {
      setHijriLoading(false);
    }
  };

  fetchHijriDate();
}, [page]);
useEffect(() => {
  if (page !== "hijri") return;

  const fetchEvents = async () => {
    try {
      const response = await fetch(
        "https://bayyinah-backend-h79a.onrender.com/api/hijri/events"
      );

      const result = await response.json();

      if (response.ok) {
        setIslamicEvents(result.data);
      }
    } catch (error) {
      console.error("Error fetching Islamic events:", error);
    }
  };

  fetchEvents();
}, [page]);
const handleDateConversion = async () => {
  if (!conversionDate) {
    setConversionError("يرجى إدخال التاريخ أولاً");
    return;
  }

  if (conversionMode === "toGregorian") {
    const [year, month, day] = conversionDate.split("-").map(Number);

    if (
      !year || !month || !day ||
      year < 1 || month < 1 || month > 12 ||
      day < 1 || day > 30
    ) {
      setConversionError("يرجى إدخال يوم وشهر وسنة هجرية صحيحة");
      return;
    }
  }

  setConversionLoading(true);
  setConversionError("");
  setConversionResult(null);

  try {
    let url;

    if (conversionMode === "toHijri") {
      url = `https://bayyinah-backend-h79a.onrender.com/api/hijri/convert?date=${conversionDate}`;
    } else {
      const [year, month, day] = conversionDate.split("-");

      url = `https://bayyinah-backend-h79a.onrender.com/api/hijri/convert-to-gregorian?year=${year}&month=${month}&day=${day}`;
    }

    const response = await fetch(url);
    const result = await response.json();

    if (!response.ok || result.success === false) {
      throw new Error(result.detail || "تعذر تحويل التاريخ");
    }

    setConversionResult(result.data || result);
  } catch (error) {
    setConversionError(error.message || "حدث خطأ أثناء التحويل");
  } finally {
    setConversionLoading(false);
  }
};
  useEffect(() => {
  fetchDuaCategories();
}, []);

  useEffect(() => {
    if (page === "reader") {
      fetchSurah(selectedSurah);
    }
  }, [selectedSurah, page]);
  useEffect(() => {
  if (
    page !== "reader" ||
    !surahData ||
    !pendingBookmarkNavigation
  ) {
    return;
  }

  if (
    Number(selectedSurah) !==
    Number(pendingBookmarkNavigation.surahNumber)
  ) {
    return;
  }

  const targetId =
    `ayah-${pendingBookmarkNavigation.surahNumber}-${pendingBookmarkNavigation.ayahNumber}`;

  const targetElement = document.getElementById(targetId);

  if (targetElement) {
    targetElement.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    setPendingBookmarkNavigation(null);
  }
}, [page, surahData, selectedSurah, pendingBookmarkNavigation]);
  const navigateToSection = (sectionId) => {
  if (page !== "home") {
    setPage("home");

    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth"
      });
    }, 100);
  } else {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth"
    });
  }
};
const saveReadingBookmark = (verse) => {
  const ayahNumber = Number(
    verse.ayah ??
    verse.verse_number ??
    verse.verse_key?.split(":").pop()
  );

  const bookmark = {
    surahNumber: Number(selectedSurah),
    surahName: surahData?.surah?.name_arabic || "",
    ayahNumber: ayahNumber
  };

  setReadingBookmark(bookmark);

  localStorage.setItem(
    "bayyinah-reading-bookmark",
    JSON.stringify(bookmark)
  );
};
const goToReadingBookmark = () => {
  if (!readingBookmark) return;

  setVerseSearch("");
  setPendingBookmarkNavigation(readingBookmark);
  setSelectedSurah(String(readingBookmark.surahNumber));
  setPage("reader");
};

  const openSurah = (number) => {
    setSelectedSurah(String(number));
    setSelectedReciter("");
    setShowAudio(false);
    setShowTranslation(false);
    setVerseSearch("");
    setPage("reader");
  };
  const openDuaCategory = (category) => {
  setSelectedDuaCategory(category);
  fetchDuasByCategory(category);
  setPage("duaDetails");
};

  const normalize = (text) =>
    text
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/\u0640/g, "")
      .replace(/[أإآ]/g, "ا")
      .trim();

  const filteredSurahs = surahs
    .map((name, index) => ({
      name,
      number: index + 1
    }))
    .filter((surah) =>
      normalize(surah.name).includes(normalize(surahSearch))
    );

 const suggestions = [
  "الصلاة",
  "الصبر",
  "الزكاة",
  "التوبة",
  "بر الوالدين"
];

  return (
    <div className="app" dir="rtl">

      <header className="navbar">

        <div className="logo">
          <div className="logo-icon">
            <BookOpen size={25} />
          </div>
          <span>BAYYINAH</span>
        </div>

        <nav>
          <button onClick={() => navigateToSection("home")}>
  الرئيسية
</button>

          <button onClick={() => setPage("surahs")}>
            القرآن الكريم
          </button>
          <button onClick={() => setPage("duas")}>
  الأدعية
</button>
<button onClick={() => setPage("hijri")}>
  التقويم الهجري
</button>
<button onClick={() => setPage("asma")}>
  أسماء الله الحسنى
</button>

          <button onClick={() => setPage("assistant")}>
  المساعد الاسلامي
</button>

<button onClick={() => navigateToSection("about")}>
  عن التطبيق
</button>
        </nav>

        <button className="menu-button">
          <Menu />
        </button>

      </header>

      {page === "home" && (
        <main id="home">

          <div className="server-status">
            <span className="status-dot"></span>
            {serverStatus}
          </div>

          <section className="hero">

            <div className="hero-content">

              <div className="welcome-badge">
                
              </div>

              <h1>
                اكتشف، تعلّم،
                <span> وتدبّر</span>
              </h1>

              <p>
                رحلتك لفهم القرآن الكريم والبحث عن المعرفة الإسلامية
                من خلال مصادر موثوقة وأدوات ذكية.
              </p>

             

            </div>

            <div className="hero-decoration">
              <div className="decoration-circle">
                <BookOpen size={100} strokeWidth={1} />
                <span>بَيِّنَة</span>
                <small>للعلم والمعرفة</small>
              </div>
            </div>

          </section>
          {readingBookmark && (
  <section className="reading-bookmark-card">

    <div className="reading-bookmark-info">
      <BookOpen size={28} />

      <div>
        <h3>واصل رحلتك مع القرآن</h3>

        <p>
          آخر موضع قراءة:
          {readingBookmark.surahName}
          {" — "}
          الآية {readingBookmark.ayahNumber}
        </p>
      </div>
    </div>

    <button
      type="button"
      onClick={goToReadingBookmark}
    >
      متابعة القراءة
      <ArrowLeft size={18} />
    </button>

  </section>
)}



          <section className="features">

            <div className="feature-card">
  <BookOpen size={30} />
  <h3>القرآن الكريم</h3>
  <p>تصفّح السور والآيات واستكشف معانيها.</p>
</div>

            <div className="feature-card">
              <MessageCircle size={30} />
              <h3>المساعد الإسلامي</h3>
              <p>ابحث عن مصادر موثوقة.</p>
            </div>

            <div className="feature-card">
              <ShieldCheck size={30} />
              <h3>مصادر موثوقة</h3>
              <p>اطّلع على المراجع والنصوص الأصلية.</p>
            </div>

          </section>

        </main>
      )}

{page === "asma" && (
  <div className="asma-page">

    <button
      className="back-button"
      onClick={() => setPage("home")}
    >
      <ArrowLeft size={18} />
      العودة إلى الرئيسية
    </button>

    <div className="asma-header">
      <span className="asma-subtitle">أسماء الله الحسنى</span>
      <h1>وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَى</h1>
      <p>
        تعرّف على أسماء الله الحسنى ومعانيها
      </p>
      <span className="asma-count">
        {asmaNames.length} اسمًا
      </span>
    </div>

    {asmaLoading && (
      <p className="asma-message">
        جارٍ تحميل أسماء الله الحسنى...
      </p>
    )}

    {asmaError && (
      <p className="asma-error">
        {asmaError}
      </p>
    )}

    {!asmaLoading && !asmaError && (
      <div className="asma-grid">
        {asmaNames.map((item) => (
          <div
  className={`asma-card ${
    activeAsma === item.number ? "active" : ""
  }`}
  key={item.number}
  tabIndex={0}
  onClick={() =>
    setActiveAsma(
      activeAsma === item.number ? null : item.number
    )
  }
>
            <span className="asma-number">
              {item.number}
            </span>

            <h2>{item.arabic}</h2>

            <p className="asma-transliteration">
              {item.transliteration}
            </p>

            <div className="asma-tooltip">
  <strong>{item.arabic}</strong>

  <p className="asma-arabic-meaning">
    {item.arabic_meaning}
  </p>

  <div className="asma-tooltip-divider"></div>

  <span className="asma-english-title">
    {item.english}
  </span>

  <p className="asma-english-meaning">
    {item.meaning}
  </p>
</div>
          </div>
        ))}
      </div>
    )}

  </div>
)}



{page === "hijri" && (
  <main className="hijri-calendar-page">

    <button className="back-button" onClick={() => setPage("home")}>
      <ArrowLeft size={18} />
      العودة إلى الرئيسية
    </button>

    <div className="hijri-calendar-header">
      <div className="hijri-calendar-icon">
        <CalendarDays size={32} />
      </div>
      <span>تقويم وذكر</span>
      <h1>التقويم الهجري</h1>
      <p>تابع التاريخ الهجري والأشهر الإسلامية</p>
    </div>

    {hijriLoading && (
      <div className="quran-loading">
        جاري تحميل التاريخ الهجري...
      </div>
    )}

    {hijriError && (
      <div className="error-box">{hijriError}</div>
    )}

    {!hijriLoading && !hijriError && hijriDate && (() => {
      const data = hijriDate.data?.hijri || hijriDate.data || hijriDate;

      return (
        <div className="hijri-content">
          <div className="hijri-today-card">
            <span className="hijri-today-label">تاريخ اليوم</span>
            <div className="hijri-day-number">
              {data.day ?? "--"}
            </div>
            <h2>{data.month_name_arabic || data.month_name}</h2>
            <p>{data.year} هـ</p>
          </div>
        </div>
      );
    })()}

   
    <div className="hijri-navigation-grid">

      <button
        className="hijri-navigation-card"
        onClick={() => setPage("hijriMonths")}
      >
        <CalendarDays size={30} />
        <h3>الأشهر الهجرية</h3>
        <p>استكشف الأشهر الاثني عشر</p>
        <span>استكشف <ArrowLeft size={16} /></span>
      </button>

      <button
        className="hijri-navigation-card"
        onClick={() => setPage("hijriEvents")}
      >
        <Sparkles size={30} />
        <h3>المناسبات الإسلامية</h3>
        <p>تعرف على المناسبات والتواريخ الإسلامية</p>
        <span>اكتشف <ArrowLeft size={16} /></span>
      </button>

      <button
        className="hijri-navigation-card"
        onClick={() => setPage("hijriConverter")}
      >
        <Languages size={30} />
        <h3>تحويل التاريخ</h3>
        <p>التحويل بين التاريخ الهجري والميلادي</p>
        <span>حوّل التاريخ <ArrowLeft size={16} /></span>
      </button>

    </div>
  </main>
)}


{page === "hijriMonths" && (
  <main className="hijri-calendar-page">

    <button
      className="back-button"
      onClick={() => setPage("hijri")}
    >
      <ArrowLeft size={18} />
      العودة إلى التقويم
    </button>

    <div className="hijri-calendar-header">
      <div className="hijri-calendar-icon">
        <CalendarDays size={32} />
      </div>

      <span>السنة الهجرية</span>
      <h1>الأشهر الهجرية</h1>
      <p>تعرف على أشهر التقويم الهجري الاثني عشر</p>
    </div>

    <div className="hijri-months-card">

      <h2>الأشهر الاثنا عشر</h2>

      <div className="hijri-months-grid">

        {[
          "محرم",
          "صفر",
          "ربيع الأول",
          "ربيع الآخر",
          "جمادى الأولى",
          "جمادى الآخرة",
          "رجب",
          "شعبان",
          "رمضان",
          "شوال",
          "ذو القعدة",
          "ذو الحجة"
        ].map((name, index) => {

          const currentHijriData =
            hijriDate?.data?.hijri || hijriDate?.data || hijriDate;

          const currentMonthNumber =
            Number(currentHijriData?.month);

          return (
            <div
              key={index}
              className={
                currentMonthNumber === index + 1
                  ? "hijri-month-item active"
                  : "hijri-month-item"
              }
            >
              <span className="hijri-month-number">
                {index + 1}
              </span>

              <span>{name}</span>

              {currentMonthNumber === index + 1 && (
                <span className="current-month-label">
                  الشهر الحالي
                </span>
              )}
            </div>
          );
        })}

      </div>
    </div>

  </main>
)}


{page === "hijriEvents" && (
  <main className="hijri-calendar-page">

    <button
      className="back-button"
      onClick={() => setPage("hijri")}
    >
      <ArrowLeft size={18} />
      العودة إلى التقويم
    </button>

    <div className="hijri-calendar-header">
      <div className="hijri-calendar-icon">
        <Sparkles size={32} />
      </div>

      <span>مناسبات وذكريات</span>
      <h1>المناسبات الإسلامية</h1>
      <p>تعرف على أبرز المناسبات في التقويم الهجري</p>
    </div>

    {!islamicEvents ? (
      <div className="quran-loading">
        جاري تحميل المناسبات الإسلامية...
      </div>
    ) : (
      <div className="hijri-events-section">

        {islamicEvents.next_event && (
          <div className="next-islamic-event">
            <span className="event-eyebrow">
              المناسبة القادمة
            </span>

            <h2>{islamicEvents.next_event.name}</h2>

            <p>{islamicEvents.next_event.hijri_date}</p>
          </div>
        )}

        <div className="islamic-events-card">

          <h2>جميع المناسبات الإسلامية</h2>

          <div className="islamic-events-list">

            {islamicEvents.events?.map((event, index) => {
              const months = [
                "محرم",
                "صفر",
                "ربيع الأول",
                "ربيع الآخر",
                "جمادى الأولى",
                "جمادى الآخرة",
                "رجب",
                "شعبان",
                "رمضان",
                "شوال",
                "ذو القعدة",
                "ذو الحجة"
              ];

              return (
                <div
                  className="islamic-event-item"
                  key={index}
                >
                  <div className="event-date">
                    <span>{event.day}</span>
                    <small>{months[event.month - 1]}</small>
                  </div>

                  <div className="event-info">
                    <h3>{event.name}</h3>
                    <p>{event.description}</p>
                  </div>
                </div>
              );
            })}

          </div>

          <p className="events-note">
            قد تختلف تواريخ المناسبات بيوم أو يومين حسب رؤية الهلال.
          </p>

        </div>
      </div>
    )}

  </main>
)}


{page === "hijriConverter" && (
  <main className="hijri-calendar-page">

    <button
      className="back-button"
      onClick={() => setPage("hijri")}
    >
      <ArrowLeft size={18} />
      العودة إلى التقويم
    </button>

    <div className="hijri-calendar-header">
      <div className="hijri-calendar-icon">
        <Languages size={32} />
      </div>

      <span>أداة ذكية</span>
      <h1>تحويل التاريخ</h1>
      <p>التحويل بين التقويمين الهجري والميلادي</p>
    </div>

    <div className="date-converter-section">

      <div className="date-converter-card">

        <div className="conversion-tabs">
          <button
            className={conversionMode === "toHijri" ? "active" : ""}
            onClick={() => {
              setConversionMode("toHijri");
              setConversionResult(null);
              setConversionError("");
              setConversionDate("");
            }}
          >
            ميلادي ← هجري
          </button>

          <button
            className={conversionMode === "toGregorian" ? "active" : ""}
            onClick={() => {
              setConversionMode("toGregorian");
              setConversionResult(null);
              setConversionError("");
              setConversionDate("");
            }}
          >
            هجري ← ميلادي
          </button>
        </div>

        <label>
          {conversionMode === "toHijri"
            ? "اختاري التاريخ الميلادي"
            : "أدخلي التاريخ الهجري"}
        </label>

        {conversionMode === "toHijri" ? (
          <input
            type="date"
            value={conversionDate}
            onChange={(e) => {
              setConversionDate(e.target.value);
              setConversionResult(null);
              setConversionError("");
            }}
            className="conversion-date-input"
          />
        ) : (
          <div className="hijri-date-inputs">

            <input
              type="number"
              placeholder="اليوم"
              min="1"
              max="30"
              value={conversionDate.split("-")[2] || ""}
              onChange={(e) => {
                const [year, month] = conversionDate.split("-");
                setConversionDate(
                  `${year || ""}-${month || ""}-${e.target.value}`
                );
                setConversionResult(null);
                setConversionError("");
              }}
            />

            <input
              type="number"
              placeholder="الشهر"
              min="1"
              max="12"
              value={conversionDate.split("-")[1] || ""}
              onChange={(e) => {
                const [year, , day] = conversionDate.split("-");
                setConversionDate(
                  `${year || ""}-${e.target.value}-${day || ""}`
                );
                setConversionResult(null);
                setConversionError("");
              }}
            />

            <input
              type="number"
              placeholder="السنة الهجرية"
              min="1"
              value={conversionDate.split("-")[0] || ""}
              onChange={(e) => {
                const [, month, day] = conversionDate.split("-");
                setConversionDate(
                  `${e.target.value}-${month || ""}-${day || ""}`
                );
                setConversionResult(null);
                setConversionError("");
              }}
            />

          </div>
        )}

        <button
          className="convert-date-button"
          onClick={handleDateConversion}
          disabled={conversionLoading}
        >
          {conversionLoading
            ? "جارٍ التحويل..."
            : "تحويل التاريخ"}
        </button>

        {conversionError && (
          <div className="error-box">
            {conversionError}
          </div>
        )}

        {conversionResult && (
          <div className="conversion-result">
            <span>نتيجة التحويل</span>

            <h3>
              {conversionMode === "toHijri"
                ? conversionResult.hijri?.formatted
                : conversionResult.gregorian?.formatted}
            </h3>

            <p>
              {conversionMode === "toHijri"
                ? conversionResult.gregorian?.formatted
                : conversionResult.hijri?.formatted}
            </p>

            <p className="arabic-conversion-date">
              {conversionMode === "toHijri"
                ? `${conversionResult.hijri?.day} ${
                    conversionResult.hijri?.month_name_arabic
                  } ${conversionResult.hijri?.year} هـ`
                : new Date(
                    `${conversionResult.gregorian?.date}T12:00:00`
                  ).toLocaleDateString("ar-DZ", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                  })}
            </p>
          </div>
        )}

      </div>
    </div>

  </main>
)}


      {page === "assistant" && (
  <main className="assistant-page">

    <button
      className="back-button"
      onClick={() => setPage("home")}
    >
      <ArrowLeft size={18} />
      العودة إلى الرئيسية
    </button>

              <section className="assistant-section" id="assistant">

            <div className="section-heading">
              <span>المساعد الذكي</span>
              
              <h2>
  ابحث عن موضوع في الإسلام، واكتشف الآيات القرآنية
  والأحاديث النبوية المرتبطة به.
</h2>
            </div>

            <div className="question-box">

              <textarea
                placeholder="اكتب موضوع البحث، مثل الصلاة أو الصبر أو الزكاة..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />

              <div className="question-footer">
                <span>اسأل BAYYINAH</span>

                <button
                  className="send-button"
                  onClick={handleAsk}
                  disabled={!question.trim() || isLoading}
                >
                  <Search size={19} />
                  {isLoading ? "جاري الإرسال..." : "ابحث"}
                </button>
              </div>

            </div>

            

{sources && (
  <div className="answer-box">

    <h3>نتائج البحث</h3>

    {renderSourceDetails()}

  </div>
)}


            {error && (
              <div className="error-box">
                {error}
              </div>
            )}

            <div className="suggestions">
              <span>أسئلة مقترحة:</span>

              {suggestions.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setQuestion(item)}
                >
                  {item}
                </button>
              ))}
            </div>

          </section>

  </main>
)}
{page === "surahs" && (
  <main className="surahs-page">

    <div className="surahs-top">
      <button
        className="back-button"
        onClick={() => setPage("home")}
      >
        <ArrowLeft size={18} />
        العودة إلى الرئيسية
      </button>
    </div>

    <div className="surahs-heading">

  <div className="quran-heading-decoration">
    <BookOpen size={32} />
  </div>

  <span className="quran-heading-label">
    نورٌ وهداية
  </span>

  <h1>القرآن الكريم</h1>

  <div className="heading-divider">
    <span></span>
    <span className="divider-star">✦</span>
    <span></span>
  </div>

  <p>
    كلام الله، نورٌ للقلوب ودليلٌ للحياة.
    <br />
    اختر سورة وابدأ رحلة القراءة والتدبّر.
  </p>

</div>

    <div className="surah-search">
      <Search size={20} />

      <input
        type="text"
        placeholder="ابحث عن سورة..."
        value={surahSearch}
        onChange={(e) => setSurahSearch(e.target.value)}
      />

      {surahSearch && (
        <button
          className="clear-search"
          onClick={() => setSurahSearch("")}
          aria-label="مسح البحث"
        >
          <X size={18} />
        </button>
      )}
    </div>

    <div className="surahs-grid">

      {filteredSurahs.map((surah) => (
        <button
          className="surah-card"
          key={surah.number}
          onClick={() => openSurah(surah.number)}
        >

          <div className="surah-card-top">

            <div className="surah-number">
              {surah.number}
            </div>

            <BookOpen
              className="surah-card-icon"
              size={22}
            />

          </div>

          <h3>{surah.name}</h3>

          <p>سورة رقم {surah.number}</p>

          <div className="surah-card-footer">
            <span>القرآن الكريم</span>
            <span>اقرأ السورة ←</span>
          </div>

        </button>
      ))}

    </div>

    {filteredSurahs.length === 0 && (
      <div className="empty-search">
        لم يتم العثور على سورة بهذا الاسم.
      </div>
    )}

  </main>
)}
{page === "duas" && (
  <main className="surahs-page">

    <div className="surahs-top">
      <button
        className="back-button"
        onClick={() => setPage("home")}
      >
        <ArrowLeft size={18} />
        العودة إلى الرئيسية
      </button>
    </div>

    <div className="surahs-heading">

      <div className="quran-heading-decoration">
        <Sparkles size={32} />
      </div>

      <span className="quran-heading-label">
        ذكرٌ ودعاء
      </span>

      <h1>الأدعية والأذكار</h1>

      <div className="heading-divider">
        <span></span>
        <span className="divider-star">✦</span>
        <span></span>
      </div>

      <p>
        أدعية من مختلف المناسبات والأحوال.
        <br />
        اختر التصنيف لتصفح الأدعية.
      </p>

    </div>

    {isDuaLoading && (
      <div className="quran-loading">
        جاري تحميل الأدعية...
      </div>
    )}

    <div className="surahs-grid">

      {duaCategories.map((item, index) => {
        const category =
  typeof item === "string"
    ? item
    : item.id || item.category || item.name;

        const categoryNames = {
          morning: "أذكار الصباح",
          evening: "أذكار المساء",
          wudu: "أدعية الوضوء",
          prayer: "أدعية الصلاة",
          after_prayer: "أذكار بعد الصلاة",
          sleep: "أذكار النوم",
          food: "أدعية الطعام",
          travel: "أدعية السفر",
          home: "أدعية المنزل",
          masjid: "أدعية المسجد",
          distress: "أدعية الكرب",
          forgiveness: "أدعية الاستغفار",
          illness: "أدعية المرض",
          weather: "أدعية الطقس",
          knowledge: "أدعية العلم",
          parents: "أدعية الوالدين",guidance: "أدعية الهداية",
gratitude: "أدعية الشكر",
protection: "أدعية الحفظ",
dhikr: "الأذكار",
marriage: "أدعية الزواج والأسرة",
hajj: "أدعية الحج والعمرة",
grief: "أدعية الحزن والفقد",
children: "أدعية الأبناء",
business: "أدعية الرزق",
night_prayer: "أدعية قيام الليل",
quran_recitation: "أدعية تلاوة القرآن"
          
         

        };

        return (
          <button
            className="surah-card"
            key={index}
            onClick={() => openDuaCategory(category)}
          >

            <div className="surah-card-top">
              <div className="surah-number">
                {index + 1}
              </div>

              <Sparkles
                className="surah-card-icon"
                size={22}
              />
            </div>

            <h3>
              {categoryNames[category] || category}
            </h3>

            <p>مجموعة من الأدعية والأذكار</p>

            <div className="surah-card-footer">
              <span>ذكر ودعاء</span>
              <span>تصفح ←</span>
            </div>

          </button>
        );
      })}

    </div>
  

  </main>
)}

      {page === "duaDetails" && (
  <main className="surahs-page dua-details-page">

    <div className="surahs-top">
      <button
        className="back-button"
        onClick={() => setPage("duas")}
      >
        <ArrowLeft size={18} />
        العودة إلى التصنيفات
      </button>
    </div>

    <div className="surahs-heading">

      <div className="quran-heading-decoration">
        <Sparkles size={32} />
      </div>

      <span className="quran-heading-label">
        ذكرٌ ودعاء
      </span>

      <h1>
        {{
          morning: "أذكار الصباح",
          evening: "أذكار المساء",
          wudu: "أدعية الوضوء والطهارة",
          prayer: "أدعية الصلاة",
          after_prayer: "أذكار بعد الصلاة",
          sleep: "أذكار النوم",
          food: "أدعية الطعام والشراب",
          travel: "أدعية السفر",
          home: "أدعية المنزل",
          masjid: "أدعية المسجد",
          distress: "أدعية الكرب",
          forgiveness: "أدعية الاستغفار",
          illness: "أدعية المرض والشفاء",
          weather: "أدعية الطقس",
          knowledge: "أدعية طلب العلم",
          parents: "أدعية الوالدين",
          guidance: "أدعية الهداية",
          gratitude: "أدعية الشكر",
          protection: "أدعية الحفظ",
          dhikr: "الأذكار",
          marriage: "أدعية الزواج والأسرة",
          hajj: "أدعية الحج والعمرة",
          grief: "أدعية الحزن والفقد",
          children: "أدعية الأبناء",
          business: "أدعية الرزق",
          night_prayer: "أدعية قيام الليل",
          quran_recitation: "أدعية تلاوة القرآن"
        }[selectedDuaCategory] || selectedDuaCategory}
      </h1>

      <div className="heading-divider">
        <span></span>
        <span className="divider-star">✦</span>
        <span></span>
      </div>

    </div>

    {isDuaLoading ? (
      <div className="quran-loading">
        جاري تحميل الأدعية...
      </div>
    ) : (

      <div className="duas-list">

        {duas.length === 0 ? (
          <p>لا توجد أدعية في هذا التصنيف.</p>
        ) : (

          duas.map((dua, index) => (
            <div className="dua-card" key={dua.id || index}>

              <h3>الدعاء {index + 1}</h3>

              <p className="dua-arabic">
                {dua.arabic}
              </p>

              {dua.transliteration && (
                <p>
                  {dua.transliteration}
                </p>
              )}

              {dua.translation && (
                <p>
                  {dua.translation}
                </p>
              )}

              {dua.repeat && (
                <p>
                  عدد التكرار: {dua.repeat}
                </p>
              )}

              {dua.reference && (
                <p>
                  المرجع: {dua.reference}
                </p>
              )}

              {dua.source && (
                <p>
                  المصدر: {dua.source}
                </p>
              )}

            </div>
          ))

        )}

      </div>
    )}

  </main>
)}
      
{page === "tafsir" && (

  <main className="tafsir-page">

    <button
      className="back-button"
      onClick={() => setPage("reader")}
    >
      <ArrowLeft size={18} />
      العودة إلى السورة
    </button>

    <div className="tafsir-header">

      <BookOpen size={32} />

      <span>تدبّر وفهم</span>

      <h1>
        تفسير سورة {surahData?.surah?.name_arabic || ""}
      </h1>

      <p>التفسير الميسر</p>

    </div>

    {isTafsirLoading && (
      <div className="quran-loading">
        جاري تحميل التفسير...
      </div>
    )}

    {tafsirError && (
      <div className="error-box">
        {tafsirError}
      </div>
    )}

    {tafsirData && ( 
      <>
      <div className="tafsir-search">

      <Search size={20} />

      <input
    type="text"
    placeholder="ابحث عن رقم الآية..."
    value={tafsirSearch}
    onChange={(e) => setTafsirSearch(e.target.value)}
  />

  {tafsirSearch && (
    <button
      onClick={() => setTafsirSearch("")}
      className="clear-search"
      title="مسح البحث"
    >
      ×
    </button>
  )}

</div>
      <div className="tafsir-list">

        
{tafsirData.verses
  .filter((verse) => {
    const search = normalize(tafsirSearch);

    if (!search) return true;

    const quranVerse = surahData?.verses?.find(
      (item) => item.verse_key === verse.verse_key
    );

    const arabicText = normalize(quranVerse?.arabic || "");

    const isNumber = /^\d+$/.test(search);

    return isNumber
      ? String(verse.ayah) === search
      : arabicText.includes(search);
  })
  .map((verse) => (

    <div
      className="tafsir-card"
      key={verse.verse_key}
    >

      <div className="tafsir-verse-number">
        الآية {verse.ayah}
      </div>

      <p className="tafsir-quran-verse">
        {surahData?.verses?.find(
          (quranVerse) => quranVerse.verse_key === verse.verse_key
        )?.arabic || "نص الآية غير متاح"}
      </p>

      <div className="tafsir-explanation-label">
        التفسير
      </div>

      <p className="tafsir-text">
        {verse.text}
      </p>

    </div>

  ))}


      </div>
      </>
    )}

  </main>

)}

      {page === "reader" && (
        
        <main className="reader-page">

          <button
            className="back-button"
            onClick={() => setPage("surahs")}
          >
            <ArrowLeft size={18} />
            العودة إلى السور
          </button>

          {isSurahLoading && (
            <div className="quran-loading">
              جاري تحميل السورة...
            </div>
          )}

          {surahError && (
            <div className="error-box">
              {surahError}
            </div>
          )}

          {surahData && surahData.surah && (
            <div className="surah-reader">

              
              <div className="reader-tools">

                <div className="reader-tool translation-tool">

  <button
    className="reader-tool-button"
    onClick={() => setShowTranslation(!showTranslation)}
  >
    <Languages size={20} />
    {showTranslation ? "إخفاء الترجمة" : "الترجمة"}
  </button>

  {showTranslation && (
    <div className="translation-options">

      <button
        className={`language-option ${
          translationLanguage === "french" ? "active" : ""
        }`}
        onClick={() => setTranslationLanguage("french")}
      >
        Français
      </button>

      <button
        className={`language-option ${
          translationLanguage === "sahih_international" ? "active" : ""
        }`}
        onClick={() => setTranslationLanguage("sahih_international")}
      >
        English
      </button>

    </div>
  )}

</div>

                <div className="reader-tool reciter-tool">

  <button
    className="reader-tool-button"
    onClick={() => {
      setSelectedReciter(
        selectedReciter === "choose" ? "" : "choose"
      );
      setShowAudio(false);
    }}
  >
    <Headphones size={20} />
    {selectedReciter && selectedReciter !== "choose"
      ? "تغيير القارئ"
      : "اختيار القارئ"}
  </button>

  {selectedReciter === "choose" && (
    <div className="reciter-options">

      {surahData.audio?.map((reciter) => (
        <button
          className="reciter-option"
          key={reciter.reciter_id}
          onClick={() => {
            setSelectedReciter(reciter.surah_audio);
            setShowAudio(false);
          }}
        >
          <div className="reciter-option-icon">
            <Headphones size={18} />
          </div>

          <div className="reciter-option-info">
            <span>{reciter.reciter}</span>
            <small>{reciter.style}</small>
          </div>

          <PlayCircle size={18} className="reciter-option-play" />
        </button>
      ))}

    </div>
  )}

  {selectedReciter && selectedReciter !== "choose" && (
    <button
      className="reader-tool-button"
      onClick={() => setShowAudio(!showAudio)}
    >
      <PlayCircle size={20} />
      {showAudio ? "إخفاء الصوت" : "استماع"}
    </button>
  )}

</div>

                <button
                  className="reader-tool-button"
                  onClick={() => {
                    document.getElementById("verse-search-input")?.focus();
                  }}
                >
                  <Search size={20} />
                  البحث في السورة
                </button>
                <button
  className="reader-tool-button"
  onClick={openTafsirPage}
>
  <BookOpen size={20} />
  التفسير
</button>

              </div>

              {showAudio && selectedReciter && selectedReciter !== "choose" && (
                <div className="audio-controls">
                  <audio
                    controls
                    autoPlay
                    src={selectedReciter}
                    className="quran-audio"
                  >
                    متصفحك لا يدعم تشغيل الصوت.
                  </audio>
                </div>
              )}
              {readingBookmark && (
  <button
    className="return-bookmark-button"
    onClick={goToReadingBookmark}
    type="button"
  >
    <BookOpen size={18} />
    الرجوع إلى العلامة
    <span>
      {readingBookmark.surahName} — الآية {readingBookmark.ayahNumber}
    </span>
  </button>
)}

              <div className="verse-search">
                <Search size={18} />

                <input
                  id="verse-search-input"
                  type="text"
                  placeholder="ابحث في آيات السورة..."
                  value={verseSearch}
                  onChange={(e) => setVerseSearch(e.target.value)}
                />

                {verseSearch && (
                  <button
                    className="clear-search"
                    onClick={() => setVerseSearch("")}
                    title="مسح البحث"
                  >
                    ×
                  </button>
                )}
              </div>
              <div className="surah-header">

  <div className="surah-header-decoration">
    <BookOpen size={26} />
  </div>

  <span className="surah-header-label">
    تلاوة وتدبّر
  </span>

  <h3>{surahData.surah.name_arabic}</h3>

  <div className="surah-header-divider">
    <span></span>
    <span>✦</span>
    <span></span>
  </div>

  <div className="surah-header-info">
    <span>
      {surahData.surah.verses_count} آية
    </span>

    <span>
      {surahData.surah.revelation_place === "makkah"
        ? "مكية"
        : "مدنية"}
    </span>
  </div>

</div>


              {Number(selectedSurah) !== 1 &&
                Number(selectedSurah) !== 9 && (
                  <div className="bismillah">
                    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                  </div>
                )}

              <div className={`verses-container ${showTranslation ? "with-translation" : "continuous-quran"}`}>
                {surahData.verses
                 
.filter((verse) => {
  const search = normalize(verseSearch);

  const arabic = normalize(verse.arabic || "");

  const translation = normalize(
    verse.translations?.[translationLanguage] || ""
  );

  const verseNumber = String(
    verse.ayah ??
    verse.verse_number ??
    verse.verse_key?.split(":").pop() ??
    ""
  );

 
  if (/^\d+$/.test(search)) {
    return verseNumber === search;
  }


  return (
    !search ||
    arabic.includes(search) ||
    translation.includes(search)
  );
})

                  .map((verse) =>
                    showTranslation ? (
                     <div className="verse-wrapper" key={verse.verse_key}>
  <div className="verse-arabic-line" dir="rtl">
    <span className="verse">{verse.arabic}</span>

   <button
  type="button"
  id={`ayah-${selectedSurah}-${verse.ayah ?? verse.verse_number ?? verse.verse_key?.split(":").pop()}`}
  className={`verse-number bookmark-verse-number ${
    readingBookmark?.surahNumber === Number(selectedSurah) &&
    readingBookmark?.ayahNumber === Number(
      verse.ayah ?? verse.verse_number ?? verse.verse_key?.split(":").pop()
    )
      ? "bookmarked"
      : ""
  }`}
  onClick={() => saveReadingBookmark(verse)}
  title="تحديد موضع التوقف"
>
  {verse.ayah ?? verse.verse_number ?? verse.verse_key?.split(":").pop()}
</button>
  </div>

  <p className="verse-translation">
    {verse.translations?.[translationLanguage] ||
      "Traduction indisponible"}
  </p>
</div>
                    ) : (
                      <span className="verse-wrapper" key={verse.verse_key}>
    <span className="verse">{verse.arabic}</span>

   <button
  type="button"
  id={`ayah-${selectedSurah}-${verse.ayah ?? verse.verse_number ?? verse.verse_key?.split(":").pop()}`}
  className={`verse-number bookmark-verse-number ${
    readingBookmark?.surahNumber === Number(selectedSurah) &&
    readingBookmark?.ayahNumber === Number(
      verse.ayah ?? verse.verse_number ?? verse.verse_key?.split(":").pop()
    )
      ? "bookmarked"
      : ""
  }`}
  onClick={() => saveReadingBookmark(verse)}
  title="تحديد موضع التوقف"
>
  {verse.ayah ?? verse.verse_number ?? verse.verse_key?.split(":").pop()}
</button>{" "}
  </span>
                    )
                  )}
              </div>

            </div>
          )}

        </main>
      )}

      <footer id="about">
        <div className="footer-logo">BAYYINAH</div>
        <p>العلم يبدأ بالسؤال، والفهم يبدأ بالدليل.</p>
        <small>© 2026 BAYYINAH — جميع الحقوق محفوظة</small>
      </footer>

    </div>
  );
}

export default App;
