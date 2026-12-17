/* Easy Python — настройки сайта.
   endpoint — адрес веб-приложения Google Apps Script (см. teacher/НАСТРОЙКА.md).
   Пока он пустой, журнал выключен: сайт работает как раньше, без входа по имени. */
window.EP_CONFIG = {
  storagePrefix: "eppro",
  // База данных (Supabase, таблицы pro_*). Ключ publishable — публичный, его можно хранить на сайте.
  supabase: {
    url: "https://kqfjpumsvhyfszxtrltj.supabase.co",
    key: "sb_publishable_ubNxYRPmYShKLxNTyPKo3w_VrHhOYtj",
    post: "pro_post",
    get: "pro_get",
  },
  // Google-таблица больше не используется: всё хранится в базе данных.
  // (Старый адрес скрипта: см. историю git, если понадобится перенос.)
  // ИИ-разбор решений: адрес веб-приложения из teacher/ai_review.gs (см. teacher/ИИ-РАЗБОР.md). Пусто — кнопки ИИ нет.
  ai: "",
};
