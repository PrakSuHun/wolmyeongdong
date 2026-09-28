"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useUser } from "@/lib/useUser";
import { idToEmail, localizeAuthError, validateId } from "@/lib/authId";
import { korToEng } from "@/lib/korToEng";
import { AuthShell } from "@/components/AuthShell";
import { Field } from "@/components/ui/Field";
import type { Messages } from "@/lib/i18n/config";
import { useLocale } from "@/lib/i18n/client";

const messages: Messages<{
  testName: string;
  errName: string;
  errPwLength: string;
  errPwMismatch: string;
  errPhone: string;
  errGender: string;
  errAgree: string;
  errGeneric: string;
  doneTitle: string;
  honorific: (name: string) => string;
  showStaff: string;
  couponBefore: string;
  coupon: string;
  couponAfter: string;
  testNote: string;
  home: string;
  title: string;
  subtitle: string;
  already: string;
  login: string;
  idLabel: string;
  idPlaceholder: string;
  pwLabel: string;
  pwPlaceholder: string;
  pw2Label: string;
  pw2Placeholder: string;
  nameLabel: string;
  namePlaceholder: string;
  genderLabel: string;
  male: string;
  female: string;
  phoneLabel: string;
  phoneNote: string;
  required: string;
  agree: string;
  agreeDetail: string;
  submitting: string;
  submit: string;
}> = {
  ko: {
    testName: "테스트",
    errName: "이름을 입력해주세요.",
    errPwLength: "비밀번호는 6자 이상으로 입력해주세요.",
    errPwMismatch: "비밀번호가 일치하지 않습니다.",
    errPhone: "연락처를 입력해주세요.",
    errGender: "성별을 선택해주세요.",
    errAgree: "개인정보 수집·이용에 동의해주세요.",
    errGeneric: "가입 중 오류가 발생했습니다.",
    doneTitle: "구독 완료!",
    honorific: (name) => `${name} 님`,
    showStaff: "이 화면을 직원에게 보여주세요",
    couponBefore: "구독 확인 후 ",
    coupon: "카페 쿠폰",
    couponAfter: "을 드립니다.",
    testNote: "🧪 테스트 화면 · 실제로 저장되지 않았습니다",
    home: "홈으로 가기",
    title: "구독하기",
    subtitle: "네이처 스테이의 회원이 되어 특별한 혜택을 누리세요.",
    already: "이미 회원이신가요?",
    login: "로그인",
    idLabel: "아이디",
    idPlaceholder: "원하는 아이디",
    pwLabel: "비밀번호",
    pwPlaceholder: "6자 이상",
    pw2Label: "비밀번호 확인",
    pw2Placeholder: "비밀번호 재입력",
    nameLabel: "이름",
    namePlaceholder: "홍길동",
    genderLabel: "성별",
    male: "남",
    female: "여",
    phoneLabel: "연락처",
    phoneNote: "행사 홍보 발송 목적 외에 다른 용도로 사용되지 않습니다.",
    required: "[필수]",
    agree: "개인정보 수집·이용에 동의합니다.",
    agreeDetail:
      "수집 항목: 아이디·이름·성별·연락처 / 목적: 회원 관리 및 행사 안내 / 보유: 회원 탈퇴 시까지",
    submitting: "구독 처리 중…",
    submit: "구독하기",
  },
  en: {
    testName: "Test",
    errName: "Please enter your name.",
    errPwLength: "Password must be at least 6 characters.",
    errPwMismatch: "Passwords don't match.",
    errPhone: "Please enter your phone number.",
    errGender: "Please select your gender.",
    errAgree: "Please agree to the collection and use of your personal information.",
    errGeneric: "Something went wrong while signing up. Please try again.",
    doneTitle: "You're subscribed!",
    honorific: (name) => name,
    showStaff: "Please show this screen to our staff",
    couponBefore: "Once we confirm your subscription, you'll receive a ",
    coupon: "café coupon",
    couponAfter: ".",
    testNote: "🧪 Test screen · Nothing was actually saved",
    home: "Back to home",
    title: "Subscribe",
    subtitle: "Become a Nature Stay member and enjoy exclusive benefits.",
    already: "Already a member?",
    login: "Log in",
    idLabel: "ID",
    idPlaceholder: "Choose an ID",
    pwLabel: "Password",
    pwPlaceholder: "At least 6 characters",
    pw2Label: "Confirm password",
    pw2Placeholder: "Re-enter password",
    nameLabel: "Name",
    namePlaceholder: "Jane Doe",
    genderLabel: "Gender",
    male: "Male",
    female: "Female",
    phoneLabel: "Phone",
    phoneNote: "Used only to send you event news, and never for anything else.",
    required: "[Required]",
    agree: "I agree to the collection and use of my personal information.",
    agreeDetail:
      "Collected: ID, name, gender, phone / Purpose: member management and event updates / Kept until you cancel your membership",
    submitting: "Subscribing…",
    submit: "Subscribe",
  },
  zh: {
    testName: "测试",
    errName: "请输入姓名。",
    errPwLength: "密码至少需要 6 位。",
    errPwMismatch: "两次输入的密码不一致。",
    errPhone: "请输入联系电话。",
    errGender: "请选择性别。",
    errAgree: "请同意个人信息的收集与使用。",
    errGeneric: "注册时出错，请稍后重试。",
    doneTitle: "订阅成功！",
    honorific: (name) => name,
    showStaff: "请向工作人员出示此页面",
    couponBefore: "确认订阅后，即可领取",
    coupon: "咖啡优惠券",
    couponAfter: "。",
    testNote: "🧪 测试页面 · 数据未实际保存",
    home: "返回首页",
    title: "立即订阅",
    subtitle: "成为 Nature Stay 会员，尊享专属福利。",
    already: "已经是会员？",
    login: "登录",
    idLabel: "账号",
    idPlaceholder: "设置你的账号",
    pwLabel: "密码",
    pwPlaceholder: "至少 6 位",
    pw2Label: "确认密码",
    pw2Placeholder: "再次输入密码",
    nameLabel: "姓名",
    namePlaceholder: "张三",
    genderLabel: "性别",
    male: "男",
    female: "女",
    phoneLabel: "联系电话",
    phoneNote: "仅用于发送活动信息，不会用于其他用途。",
    required: "[必选]",
    agree: "我同意收集和使用个人信息。",
    agreeDetail: "收集项目：账号、姓名、性别、联系电话 / 目的：会员管理及活动通知 / 保存期限：至注销会员为止",
    submitting: "订阅中…",
    submit: "立即订阅",
  },
};

/** 숫자만 남겨 010-1234-5678 형태로 하이픈을 자동으로 붙인다. */
function formatPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
}

/** 구독 완료 화면의 색종이(컨페티) 조각 — 체크 아이콘 주변에 흩뿌린다. */
const CONFETTI = [
  { c: "bg-emerald-400", s: "left-[18%] top-1 h-2.5 w-2.5 rotate-12" },
  { c: "bg-amber-300", s: "left-[10%] top-10 h-2 w-3 -rotate-12" },
  { c: "bg-rose-400", s: "left-[6%] top-20 h-2.5 w-2.5 rotate-45" },
  { c: "bg-emerald-300", s: "left-[27%] top-6 h-2 w-2 rotate-45" },
  { c: "bg-pink-400", s: "left-[15%] top-16 h-2 w-2 rounded-full" },
  { c: "bg-amber-300", s: "right-[18%] top-1 h-2.5 w-2.5 -rotate-12" },
  { c: "bg-emerald-400", s: "right-[10%] top-10 h-2 w-3 rotate-12" },
  { c: "bg-rose-300", s: "right-[6%] top-20 h-2.5 w-2.5 rotate-45" },
  { c: "bg-amber-200", s: "right-[27%] top-6 h-2 w-2 rotate-45" },
  { c: "bg-emerald-300", s: "right-[15%] top-16 h-2 w-2 rounded-full" },
];

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
      <path d="M9.5 21v-6h5v6" />
    </svg>
  );
}

/** CAFE / COUPON 문구가 든 빨간 티켓 아이콘 */
function CouponTicket() {
  return (
    <div className="relative mx-auto inline-flex h-11 w-16 items-center justify-center rounded-md bg-gradient-to-b from-rose-400 to-rose-500 shadow-sm shadow-rose-500/30">
      <span className="absolute -left-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-emerald-50" />
      <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-emerald-50" />
      <div className="text-center leading-none text-white">
        <p className="text-[0.5rem] font-extrabold tracking-wider">CAFE</p>
        <p className="mt-0.5 text-[0.5rem] font-extrabold tracking-wider">COUPON</p>
      </div>
    </div>
  );
}

export default function SignupPage() {
  const router = useRouter();
  const { user, ready } = useUser();
  const locale = useLocale();
  const t = messages[locale];
  // 외국인용 영어 병기(작게)는 한국어 화면에서만 노출한다.
  const echo = locale === "ko";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [gender, setGender] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [phone, setPhone] = useState("");
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [memberName, setMemberName] = useState("");
  const [testMode, setTestMode] = useState(false);
  // 가입 처리 중에는 홈 리다이렉트를 막는 잠금장치.
  // (가입 성공 → 세션 생성으로 user가 채워지는 순간과, 완료 화면(done) 표시 사이에
  //  아래 useEffect가 끼어들어 홈으로 튕겨 쿠폰 화면을 못 보던 경쟁 조건을 차단한다.)
  const [submitting, setSubmitting] = useState(false);

  // 이미 로그인한 회원은 회원가입 페이지에 머물 필요가 없다.
  // 단, 지금 막 가입을 진행 중(submitting)이거나 완료 화면(done)일 때는 절대 보내지 않는다.
  useEffect(() => {
    if (ready && user && !done && !submitting) router.replace("/");
  }, [ready, user, done, submitting, router]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const loginId = String(form.get("login_id") || "").trim();
    const name = String(form.get("name") || "").trim();
    const phoneVal = String(form.get("phone") || "").trim();
    const password = String(form.get("password") || "");
    const password2 = String(form.get("password2") || "");

    // 🧪 테스트 모드: 아이디에 'test' 입력 시 DB 저장 없이 완료 화면만 표시
    if (loginId.toLowerCase() === "test") {
      setError(null);
      setTestMode(true);
      setMemberName(name || t.testName);
      setDone(true);
      return;
    }

    const idErr = validateId(loginId, locale);
    if (idErr) return setError(idErr);
    if (!name) return setError(t.errName);
    if (password.length < 6) return setError(t.errPwLength);
    if (password !== password2) return setError(t.errPwMismatch);
    if (!phoneVal) return setError(t.errPhone);
    if (!gender) return setError(t.errGender);
    if (!agreed) return setError(t.errAgree);

    setLoading(true);
    // 여기부터 가입 성공 시 세션이 생겨 user가 채워진다.
    // 완료 화면(done)을 켜기 전까지 홈 리다이렉트를 막아 쿠폰 화면을 반드시 보이게 한다.
    setSubmitting(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email: idToEmail(loginId),
        password,
        options: {
          data: {
            username: loginId.toLowerCase(),
            full_name: name,
            gender,
            phone: phoneVal,
            source: "wolmyeongdong",
          },
        },
      });
      if (error) {
        // 이미 가입된 아이디 = 같은 회원의 재신청(매 행사 신청 분위기용).
        // 계정을 새로 만들 수 없고 명단 중복도 원치 않으므로, DB 저장은 건너뛰고
        // 쿠폰 화면만 그대로 띄워준다. (신청 폼처럼 매번 쿠폰이 나오게)
        if (/already registered|already exists|registered/i.test(error.message)) {
          setMemberName(name);
          setDone(true);
          return;
        }
        throw error;
      }
      const newId = data.user?.id ?? null;
      // 가입 즉시 CNUcare 원회원(=일반회원) 테이블에 등록.
      // 완료 화면(=쿠폰)으로 넘어가기 전에 await 해서 등록 누락을 막는다.
      // (예전엔 백그라운드 void 호출이라, 사용자가 바로 이탈하면 명단에 안 들어가는 일이 있었음)
      if (newId) {
        const { error: regErr } = await supabase.rpc("register_general_member", {
          p_user_id: newId,
        });
        // 등록 실패해도 쿠폰(완료 화면)은 막지 않되, 원인 파악용으로 남긴다.
        if (regErr) console.error("원회원 등록 실패:", regErr.message);
      }
      setMemberName(name);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? localizeAuthError(err.message, locale) : t.errGeneric);
    } finally {
      setLoading(false);
      // 완료(done)면 done이 리다이렉트를 막으므로 잠금을 풀어도 안전하고,
      // 실패면 어차피 세션이 없어 리다이렉트가 일어나지 않는다.
      setSubmitting(false);
    }
  }

  // 구독 완료 — 현장 직원에게 보여주고 카페 쿠폰을 받는 인증 화면 (레퍼런스 디자인)
  // 헤더·푸터 위를 완전히 덮는 전용 전체화면(fixed inset-0)으로 렌더한다.
  if (done) {
    // 다크모드와 무관하게 항상 밝은 레퍼런스 톤으로 렌더 (직원 제시용 인증 화면)
    return (
      <div className="fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden bg-gradient-to-b from-emerald-50 via-white to-white">
        {/* 부드러운 초록 배경 블롭 (컨테이너 안에 가둬 가로 넘침 방지) */}
        <div aria-hidden className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl" />

        <div className="flex min-h-full items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
          <div className="relative w-full max-w-lg fade-up rounded-3xl border border-emerald-100 bg-white/90 p-6 shadow-xl shadow-emerald-900/5 backdrop-blur sm:p-12">
            {/* 체크 아이콘 + 컨페티 */}
            <div className="relative mx-auto flex flex-col items-center">
              {CONFETTI.map((p, i) => (
                <span key={i} aria-hidden className={`absolute rounded-[2px] ${p.c} ${p.s}`} />
              ))}
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/30 sm:h-24 sm:w-24">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 sm:h-12 sm:w-12">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="mt-5 text-3xl font-extrabold text-neutral-900 sm:mt-6 sm:text-5xl">{t.doneTitle}</h1>
              {echo && <p className="mt-1 text-sm font-medium text-neutral-400">Subscription complete!</p>}
              {memberName && (
                <p className="mt-2 text-lg font-bold text-emerald-600 sm:text-xl">
                  {t.honorific(memberName)}
                </p>
              )}
            </div>

            {/* 카페 쿠폰 인증 카드 */}
            <div className="mt-7 rounded-2xl border border-emerald-200 bg-emerald-50/60 px-5 py-6 text-center sm:mt-8 sm:px-6 sm:py-7">
              <div>
                <CouponTicket />
                <p className="mt-3 text-base font-extrabold text-neutral-900 sm:text-lg">{t.showStaff}</p>
                {echo && <p className="text-xs font-medium text-neutral-400">Please show this screen to our staff</p>}
                <p className="mt-1.5 text-sm text-neutral-500">
                  {t.couponBefore}<b className="text-emerald-600">{t.coupon}</b>{t.couponAfter}
                </p>
                {echo && <p className="mt-0.5 text-xs text-neutral-400">Get a <b className="text-emerald-500">cafe coupon</b> after verification.</p>}
              </div>
            </div>

            {testMode && (
              <p className="mt-4 text-center text-xs font-bold text-emerald-600">
                {t.testNote}
              </p>
            )}

            <button
              onClick={() => {
                router.push("/");
                router.refresh();
              }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white py-3.5 text-base font-bold text-neutral-900 transition-colors hover:border-emerald-400 hover:text-emerald-600 sm:mt-7 sm:py-4"
            >
              <HomeIcon className="h-5 w-5 text-emerald-600" />
              {t.home}
              {echo && <span className="text-xs font-normal text-neutral-400">Home</span>}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AuthShell
      title={t.title}
      subtitle={t.subtitle}
      footer={
        <>
          {t.already}{" "}
          <Link href="/login" className="font-bold text-accent hover:text-accent-strong">
            {t.login}
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
          <Field
            label={t.idLabel}
            en={echo ? "ID" : undefined}
            name="login_id"
            type="text"
            placeholder={t.idPlaceholder}
            required
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            value={loginId}
            onChange={(e) => setLoginId(korToEng(e.target.value))}
          />
          <Field
            label={t.pwLabel}
            en={echo ? "Password" : undefined}
            name="password"
            type="password"
            placeholder={t.pwPlaceholder}
            required
            minLength={6}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(korToEng(e.target.value))}
          />
          <Field
            label={t.pw2Label}
            en={echo ? "Confirm password" : undefined}
            name="password2"
            type="password"
            placeholder={t.pw2Placeholder}
            required
            minLength={6}
            autoComplete="new-password"
            value={password2}
            onChange={(e) => setPassword2(korToEng(e.target.value))}
          />
          <Field
            label={t.nameLabel}
            en={echo ? "Name" : undefined}
            name="name"
            type="text"
            placeholder={t.namePlaceholder}
            required
            autoComplete="name"
          />

          <div>
            <span className="mb-2 flex items-baseline gap-1.5 text-sm font-medium text-foreground/90">
              {t.genderLabel}
              {echo && <span className="text-xs font-normal text-muted/70">Gender</span>}
            </span>
            <div className="flex gap-2">
              {/* k = DB에 저장되는 값(남/여) — 언어와 무관하게 유지 */}
              {[
                { k: "남", label: t.male, en: "Male" },
                { k: "여", label: t.female, en: "Female" },
              ].map((g) => (
                <button
                  type="button"
                  key={g.k}
                  onClick={() => setGender(g.k)}
                  className={`flex-1 rounded-xl border py-3 text-sm font-semibold transition-colors ${
                    gender === g.k
                      ? "border-accent bg-accent text-on-dark"
                      : "border-border bg-surface text-muted hover:text-foreground"
                  }`}
                >
                  {g.label}
                  {echo && <> <span className="text-xs font-normal opacity-70">{g.en}</span></>}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Field
              label={t.phoneLabel}
              en={echo ? "Phone" : undefined}
              name="phone"
              type="tel"
              inputMode="numeric"
              placeholder="010-1234-5678"
              required
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(formatPhone(e.target.value))}
            />
            <p className="mt-1.5 text-xs text-muted/80">
              {t.phoneNote}
            </p>
          </div>

          {/* 개인정보 수집·이용 동의 (필수) */}
          <label className="flex items-start gap-3 rounded-xl border border-border bg-surface px-4 py-3.5 text-sm">
            <input
              type="checkbox"
              name="privacy_agree"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-accent"
            />
            <span className="text-muted">
              <span className="font-semibold text-foreground">{t.required}</span> {t.agree}
              {echo && (
                <span className="text-xs font-normal text-muted/70"> (I agree to the collection and use of my personal information.)</span>
              )}
              <span className="mt-0.5 block text-xs text-muted/80">{t.agreeDetail}</span>
            </span>
          </label>

          {error && (
            <p className="rounded-lg bg-red-500/15 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !agreed}
            className="w-full rounded-full bg-accent py-3.5 font-bold text-on-dark transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? t.submitting : t.submit}
            {!loading && echo && <span className="ml-1.5 text-xs font-normal opacity-70">Subscribe</span>}
          </button>
        </form>
    </AuthShell>
  );
}
