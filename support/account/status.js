// The app holds the device-specific PKCE verifier. Only a single, short-lived
// code can be handed back to Melota. Never forward a session or a destination.
(() => {
  if (!location.search && !location.hash) {
    location.replace("https://getmelota.app/support/account/")
    return
  }
  const fragment = new URLSearchParams(location.hash.slice(1))
  const query = new URLSearchParams(location.search)
  const code = query.get("code")
  const canOpen = !location.hash && query.size === 1 &&
    /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(code || "")
  const failed = [fragment, query].some(p => p.has("error") || p.has("error_code"))
  const recovery = fragment.get("type") === "recovery" || query.has("code")
  const signup = fragment.get("type") === "signup" && fragment.has("access_token")
  history.replaceState(null, "", location.pathname)

  const ru = navigator.language.startsWith("ru")
  document.documentElement.lang = ru ? "ru" : "en"
  document.addEventListener("DOMContentLoaded", () => {
    const heading = document.querySelector("h1")
    const help = document.getElementById("help")
    const reset = document.getElementById("reset")
    const support = document.getElementById("support")
    if (canOpen) {
      heading.textContent = ru ? "Продолжить в Melota" : "Continue in Melota"
      help.textContent = ru
        ? "На устройстве, с которого вы запросили ссылку, нажмите кнопку ниже и задайте пароль в приложении. Если приложение не откроется, нажмите и удерживайте кнопку, затем выберите Melota. Не открывайте письмо повторно."
        : "Tap below on the device where you requested this link. If Melota doesn’t open, press and hold the button and choose Melota. Use this button again if needed. The email link only works once."
      reset.href = "com.melota.app://auth/reset-password?code=" + code
      reset.textContent = ru ? "Открыть в Melota" : "Open in Melota"
    } else if (failed) {
      heading.textContent = ru ? "Ссылка больше не действует" : "This link is no longer valid"
      help.textContent = ru
        ? "Для подтверждения адреса нажмите «Отправить письмо повторно» на экране входа. Для сброса пароля запросите новую ссылку и откройте последнее письмо на том же устройстве."
        : "For email confirmation, return to Melota and tap “Resend confirmation email” on the login screen. For a password reset, request a new link and open the latest email on the same device."
    } else if (recovery) {
      heading.textContent = ru ? "Сбросьте пароль в Melota" : "Reset your password in Melota"
      help.textContent = ru
        ? "Ваш пароль не изменился. Обновите Melota, нажмите «Забыли пароль?» на экране входа и откройте новое письмо на том же устройстве."
        : "Your password hasn’t changed. In the latest version of Melota, tap “Forgot password?” on the login screen. Open the new email on that same device."
    } else if (signup) {
      heading.textContent = ru ? "Адрес подтверждён" : "Email confirmed"
      help.textContent = ru ? "Вернитесь в Melota и войдите с паролем, который вы создали." : "Return to Melota and log in with the password you chose."
    } else if (ru) {
      heading.textContent = "Вернитесь в Melota"
      help.textContent = "Чтобы войти, откройте Melota. Для сброса пароля нажмите «Забыли пароль?» и откройте последнее письмо на том же устройстве."
    }
    reset.hidden = !recovery && !failed
    if (ru) {
      if (!canOpen) reset.textContent = "Запросить новую ссылку в Melota"
      support.href = "https://getmelota.app/ru/support/"
      support.textContent = "Поддержка Melota"
    }
    document.title = heading.textContent + " · Melota"
  })
})()
