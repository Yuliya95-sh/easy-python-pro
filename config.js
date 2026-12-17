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
  // На время перехода действия учеников копируются ещё и в Google-таблицу (false — отключить копию)
  mirrorToGoogle: true,
  // Google Apps Script — прежний журнал (теперь копия и источник для переноса данных)
  endpoint: "https://script.google.com/macros/s/AKfycbye7bbUHtpVir6g9KpsYdKc1oWIx2m-ABqhM5ShsendlJtuNocI9DgtKNMwhuMVrpgn/exec",
};
