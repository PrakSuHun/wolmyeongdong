import { defaultLocale, type Locale, type Messages } from "@/lib/i18n/config";

/** 아이디 기반 로그인.
 *  Supabase 인증은 내부적으로 이메일을 요구하므로, 아이디를 "아이디@도메인" 형태의
 *  내부 이메일로 변환해 사용한다. 사용자는 이메일을 입력·확인하지 않으며, 인증 메일도 없다.
 *  (입력 시 한글은 영문으로 자동 변환되므로 아이디는 영문·숫자 형태가 된다.) */
export const ID_EMAIL_DOMAIN = "wolmyeongdong.com";

/** 이메일 local part에 안전한 문자만 남긴다(소문자화). */
function safeLocalPart(id: string): string {
  return id.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
}

/** 아이디 → 내부 이메일 */
export function idToEmail(id: string): string {
  return `${safeLocalPart(id)}@${ID_EMAIL_DOMAIN}`;
}

const idMessages: Messages<{ empty: string; tooLong: string }> = {
  ko: {
    empty: "아이디를 입력해주세요.",
    tooLong: "아이디가 너무 길어요. 조금 더 짧게 입력해주세요.",
  },
  en: {
    empty: "Please enter an ID.",
    tooLong: "That ID is a little too long. Please try a shorter one.",
  },
  zh: {
    empty: "请输入账号。",
    tooLong: "账号有点长，请换一个短一些的。",
  },
};

/** 아이디 형식 검증. 통과하면 null, 아니면 에러 메시지. (글자 제한 없음, 길이만 가드) */
export function validateId(id: string, locale: Locale = defaultLocale): string | null {
  const safe = safeLocalPart(id);
  if (safe.length === 0) {
    return idMessages[locale].empty;
  }
  if (safe.length > 60) {
    return idMessages[locale].tooLong;
  }
  return null;
}

/** Supabase 인증 오류(영문 원문)를 현재 언어의 안내 문구로 바꾼다.
 *  알려진 패턴이 아니면 원문을 그대로 돌려준다. */
const authErrorPatterns: { re: RegExp; msg: Messages<string> }[] = [
  {
    re: /invalid login credentials/i,
    msg: {
      ko: "아이디 또는 비밀번호가 올바르지 않습니다.",
      en: "Incorrect ID or password.",
      zh: "账号或密码不正确。",
    },
  },
  {
    re: /already registered|already exists/i,
    msg: {
      ko: "이미 가입된 아이디입니다.",
      en: "This ID is already registered.",
      zh: "该账号已被注册。",
    },
  },
  {
    re: /password should be at least/i,
    msg: {
      ko: "비밀번호는 6자 이상으로 입력해주세요.",
      en: "Password must be at least 6 characters.",
      zh: "密码至少需要 6 位。",
    },
  },
  {
    re: /should be different from the old password/i,
    msg: {
      ko: "새 비밀번호는 이전 비밀번호와 달라야 합니다.",
      en: "Your new password must be different from the old one.",
      zh: "新密码不能与旧密码相同。",
    },
  },
  {
    re: /unable to validate email|invalid format|email address .* is invalid/i,
    msg: {
      ko: "이메일 형식이 올바르지 않습니다.",
      en: "Please enter a valid email address.",
      zh: "邮箱格式不正确。",
    },
  },
  {
    re: /rate limit|for security purposes|too many requests/i,
    msg: {
      ko: "요청이 너무 많습니다. 잠시 후 다시 시도해주세요.",
      en: "Too many requests. Please wait a moment and try again.",
      zh: "请求过于频繁，请稍后再试。",
    },
  },
  {
    re: /auth session missing|session.*expired|invalid.*(token|jwt)/i,
    msg: {
      ko: "인증 세션이 만료되었습니다. 링크를 다시 요청해주세요.",
      en: "Your session has expired. Please request a new link.",
      zh: "验证会话已过期，请重新获取链接。",
    },
  },
  {
    re: /failed to fetch|network/i,
    msg: {
      ko: "네트워크 연결을 확인해주세요.",
      en: "Please check your network connection.",
      zh: "请检查网络连接。",
    },
  },
];

export function localizeAuthError(message: string, locale: Locale = defaultLocale): string {
  const hit = authErrorPatterns.find((p) => p.re.test(message));
  return hit ? hit.msg[locale] : message;
}
