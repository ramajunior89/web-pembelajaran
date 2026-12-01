(() => {
  "use strict";

  const SRC = window.MATA4101_DATA;
  if (!SRC) return;

  window.UT_SUBJECT_CONFIG = {
    id: "mata4101",
    code: "MATA4101",
    shortCode: "MTK",
    title: SRC.course.title,
    subtitle: "BMP UT • Modul 1–9 (72 Bank Soal)",
    description:
      "Latihan Tes Formatif & UAS Pengantar Matematika (MATA4101) mencakup himpunan, sistem bilangan, logika, bilangan real, relasi, fungsi, kardinalitas, dan metode pembuktian.",
    theme: "navy",
    packages: [10, 20, 40, "all"],
    defaultCount: 20,
    modules: SRC.modules.map((m) => ({ id: m.id, title: m.title })),
    questions: SRC.questions.map((q, idx) => {
      const mod = SRC.modules.find((m) => m.id === q.moduleId);
      return {
        id: q.id,
        modul: q.moduleId,
        modulTitle: mod ? mod.title : `Modul ${q.moduleId}`,
        label: `KB ${q.kb} • ${q.difficulty}`,
        noAsli: idx + 1,
        q: q.question,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
        note: q.concept ? `Konsep Kunci: ${q.concept}` : ""
      };
    })
  };
})();
