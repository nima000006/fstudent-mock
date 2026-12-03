"use client";

import { FormEvent, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import { Link, useRouter } from "@/i18n/routing";
import AuthLogo from "@/app/_components/pageComponents/_shared/AuthLogo/AuthLogo";
import { registerDemoUser, signInDemoUser } from "@/actions/auth/demoAuthActions";
import { MOCK_AUTH_CREDENTIALS } from "@/lib/mock/mockAuth";

type Mode = "login" | "signup" | "recovery";
const copy = {
  en: {
    login: "Sign in to the demo",
    signup: "Create a demo account",
    seeded: "Try the sample account",
    notice:
      "This is an isolated demo, not university admissions. Use fictional information and a password you do not use elsewhere. No email will be sent.",
    emailHint: "Use an address ending in example.com, example.org, example.net or .test.",
    displayName: "Display name",
    recovery: "Demo account recovery",
    recoveryHint:
      "Password recovery is not available in the demo. Try the sample account or create a new fictional account.",
    invalid: "That email or password did not match.",
    signupInvalid:
      "Use a fictional email, a display name of 2–70 characters, and a password of at least 10 characters.",
    duplicate: "There is already a demo account with that email. Try signing in.",
    unavailable:
      "Demo account storage is temporarily unavailable. You can still try the sample account.",
    try_later: "There were too many attempts. Please wait a few minutes and try again.",
    pending: "Please wait…",
    created: "Your demo account was created. Sign in to continue.",
  },
  fa: {
    login: "ورود به نسخهٔ آزمایشی",
    signup: "ساخت حساب آزمایشی",
    seeded: "ورود با حساب نمونه",
    notice:
      "این نسخهٔ آزمایشی مستقل است و برای پذیرش دانشگاهی نیست. از اطلاعات ساختگی و گذرواژه‌ای که جای دیگری استفاده نمی‌کنید استفاده کنید. ایمیلی ارسال نمی‌شود.",
    emailHint:
      "از نشانی‌ای با دامنهٔ example.com، example.org، example.net یا ‎.test استفاده کنید.",
    displayName: "نام نمایشی",
    recovery: "بازیابی حساب آزمایشی",
    recoveryHint:
      "بازیابی گذرواژه برای نسخهٔ آزمایشی فعال نیست. با حساب نمونه وارد شوید یا یک حساب ساختگی جدید بسازید.",
    invalid: "ایمیل یا گذرواژه درست نیست.",
    signupInvalid:
      "ایمیل ساختگی، نام ۲ تا ۷۰ نویسه‌ای و گذرواژهٔ حداقل ۱۰ نویسه‌ای وارد کنید.",
    duplicate: "با این ایمیل حساب آزمایشی وجود دارد. وارد شوید.",
    unavailable:
      "ساخت یا ورود به حساب آزمایشی موقتاً در دسترس نیست. همچنان می‌توانید از حساب نمونه استفاده کنید.",
    try_later: "تعداد تلاش‌ها زیاد است. چند دقیقه صبر کنید و دوباره تلاش کنید.",
    pending: "لطفاً صبر کنید…",
    created: "حساب آزمایشی ساخته شد. برای ادامه وارد شوید.",
  },
  tr: {
    login: "Demoya giriş yap",
    signup: "Demo hesabı oluştur",
    seeded: "Örnek hesabı dene",
    notice:
      "Bu bağımsız demo bir üniversite başvurusu değildir. Kurgusal bilgiler ve başka yerde kullanmadığınız bir parola kullanın. E-posta gönderilmez.",
    emailHint:
      "example.com, example.org, example.net veya .test ile biten bir adres kullanın.",
    displayName: "Görünen ad",
    recovery: "Demo hesabı kurtarma",
    recoveryHint:
      "Demoda parola kurtarma yoktur. Örnek hesabı deneyin veya yeni bir kurgusal hesap oluşturun.",
    invalid: "E-posta veya parola eşleşmedi.",
    signupInvalid:
      "Kurgusal bir e-posta, 2–70 karakterlik bir ad ve en az 10 karakterlik bir parola girin.",
    duplicate: "Bu e-posta ile zaten bir demo hesabı var. Giriş yapmayı deneyin.",
    unavailable:
      "Demo hesapları geçici olarak kullanılamıyor. Örnek hesabı hâlâ deneyebilirsiniz.",
    try_later: "Çok fazla deneme yapıldı. Birkaç dakika bekleyip yeniden deneyin.",
    pending: "Lütfen bekleyin…",
    created: "Demo hesabınız oluşturuldu. Devam etmek için giriş yapın.",
  },
  kr: {
    login: "데모 로그인",
    signup: "데모 계정 만들기",
    seeded: "예시 계정 사용하기",
    notice:
      "이 데모는 실제 대학 입학 시스템과 분리되어 있습니다. 가상의 정보와 다른 곳에서 사용하지 않는 비밀번호를 입력하세요. 이메일은 전송되지 않습니다.",
    emailHint:
      "example.com, example.org, example.net 또는 .test로 끝나는 주소를 사용하세요.",
    displayName: "표시 이름",
    recovery: "데모 계정 복구",
    recoveryHint:
      "데모에서는 비밀번호 복구를 지원하지 않습니다. 예시 계정을 사용하거나 새 가상 계정을 만드세요.",
    invalid: "이메일 또는 비밀번호가 올바르지 않습니다.",
    signupInvalid: "가상의 이메일, 2~70자의 이름, 10자 이상의 비밀번호를 입력하세요.",
    duplicate: "이 이메일의 데모 계정이 이미 있습니다. 로그인해 보세요.",
    unavailable:
      "데모 계정 기능을 잠시 사용할 수 없습니다. 예시 계정은 사용하실 수 있습니다.",
    try_later: "시도 횟수가 너무 많습니다. 잠시 후 다시 시도하세요.",
    pending: "잠시만 기다려 주세요…",
    created: "데모 계정이 생성되었습니다. 계속하려면 로그인하세요.",
  },
  ar: {
    login: "تسجيل الدخول إلى النسخة التجريبية",
    signup: "إنشاء حساب تجريبي",
    seeded: "جرّب الحساب النموذجي",
    notice:
      "هذه نسخة تجريبية منفصلة وليست نظام قبول جامعي. استخدم معلومات وهمية وكلمة مرور لا تستعملها في أي مكان آخر. لن نرسل أي بريد إلكتروني.",
    emailHint:
      "استخدم عنوانًا ينتهي بـ example.com أو example.org أو example.net أو ‎.test.",
    displayName: "الاسم المعروض",
    recovery: "استعادة الحساب التجريبي",
    recoveryHint:
      "استعادة كلمة المرور غير متاحة في النسخة التجريبية. استخدم الحساب النموذجي أو أنشئ حسابًا وهميًا جديدًا.",
    invalid: "البريد الإلكتروني أو كلمة المرور غير صحيحين.",
    signupInvalid:
      "أدخل بريدًا وهميًا واسمًا من 2 إلى 70 حرفًا وكلمة مرور من 10 أحرف على الأقل.",
    duplicate: "يوجد حساب تجريبي بهذا البريد. حاول تسجيل الدخول.",
    unavailable: "حسابات النسخة التجريبية غير متاحة مؤقتًا. يمكنك تجربة الحساب النموذجي.",
    try_later: "تم إجراء محاولات كثيرة. انتظر بضع دقائق ثم حاول مرة أخرى.",
    pending: "يرجى الانتظار…",
    created: "تم إنشاء حسابك التجريبي. سجّل الدخول للمتابعة.",
  },
};

export default function DemoAuthForm({
  mode,
  accountCreated = false,
}: {
  mode: Mode;
  accountCreated?: boolean;
}) {
  const locale = useLocale();
  const t = useTranslations();
  const labels = copy[locale as keyof typeof copy] ?? copy.en;
  const router = useRouter();
  const { update } = useSession();
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const inputStyle =
    "mt-1 w-full rounded-md border border-gray-400 bg-transparent p-3 focus:outline-2 focus:outline-offset-2 focus:outline-blue-600";
  const signup = mode === "signup";

  async function completeSignIn(email: string, password: string) {
    const result = await signInDemoUser(email, password);
    if (!result.ok) {
      setFeedback(labels[result.code]);
      return;
    }
    await update().catch(() => undefined);
    router.replace("/profile");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setFeedback("");
    try {
      if (signup) {
        const result = await registerDemoUser(data);
        if (!result.ok) {
          setFeedback(
            result.code === "invalid" ? labels.signupInvalid : labels[result.code]
          );
          return;
        }
        // Keep account creation and login distinct: no session or email is issued by signup.
        router.replace("/login?created=1");
        return;
      }
      await completeSignIn(
        String(data.get("email") ?? ""),
        String(data.get("password") ?? "")
      );
    } catch {
      setFeedback(labels.unavailable);
    } finally {
      setBusy(false);
    }
  }

  async function useSample() {
    if (busy) return;
    setBusy(true);
    setFeedback("");
    try {
      await completeSignIn(MOCK_AUTH_CREDENTIALS.email, MOCK_AUTH_CREDENTIALS.password);
    } catch {
      setFeedback(labels.unavailable);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto mt-10 w-[93%] max-w-lg rounded-3xl bg-bg-1 p-4 md:p-6">
      <section className="flex flex-col gap-5 rounded-3xl bg-bg-0 p-4 md:p-6">
        <AuthLogo />
        <h1 className="text-xl font-semibold">{labels[mode]}</h1>
        <p className="rounded-lg border border-gray-400 p-3 text-sm">{labels.notice}</p>
        {mode === "recovery" ? (
          <p>{labels.recoveryHint}</p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-4">
            {signup && (
              <label>
                {labels.displayName}
                <input
                  autoComplete="nickname"
                  className={inputStyle}
                  name="name"
                  minLength={2}
                  maxLength={70}
                  required
                />
              </label>
            )}
            <label>
              {t("email")}
              <input
                autoComplete="off"
                className={inputStyle}
                dir="ltr"
                name="email"
                placeholder="applicant@example.com"
                type="email"
                maxLength={254}
                required
                {...(signup ? { "aria-describedby": "demo-email-hint" } : {})}
              />
            </label>
            {signup && (
              <p id="demo-email-hint" className="text-sm">
                {labels.emailHint}
              </p>
            )}
            <label>
              {t("password")}
              <input
                autoComplete={signup ? "new-password" : "current-password"}
                className={inputStyle}
                dir="ltr"
                name="password"
                type="password"
                minLength={signup ? 10 : 1}
                maxLength={128}
                required
              />
            </label>
            <button
              type="submit"
              className="rounded-md bg-blue-700 px-4 py-3 font-semibold text-white disabled:opacity-70"
              disabled={busy}
            >
              {busy ? labels.pending : labels[mode]}
            </button>
          </form>
        )}
        {accountCreated && !feedback && (
          <p role="status" className="rounded-md border border-green-600 p-3">
            {labels.created}
          </p>
        )}
        {feedback && (
          <p role="alert" className="rounded-md border border-red-500 p-3">
            {feedback}
          </p>
        )}
        <button
          type="button"
          className="rounded-md border border-gray-400 px-4 py-3 font-semibold disabled:opacity-70"
          onClick={useSample}
          disabled={busy}
        >
          {labels.seeded}
        </button>
        <div className="flex flex-wrap gap-4">
          {mode !== "login" && (
            <Link className="underline underline-offset-4" href="/login">
              {labels.login}
            </Link>
          )}
          {!signup && (
            <Link className="underline underline-offset-4" href="/register">
              {labels.signup}
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
