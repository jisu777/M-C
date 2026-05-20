# Moment License Admin

Moment Camera용 16자리 초대 코드/라이선스 코드 관리자 사이트입니다.

## 기능

- 앱 첫 실행용 16자리 코드 검증 API
- 관리자 비밀번호 기반 코드 관리 화면
- 코드 100개/1000개 대량 생성
- 사용됨/미사용/중지 상태 확인
- 코드 만료일, 사용 가능 기기 수, 메모
- 최초 사용 기기 ID에 코드 자동 연결
- 다른 기기에서 같은 코드 재사용 차단
- Supabase DB 사용, 로컬 개발 시 JSON fallback

## 환경변수

Vercel Project Settings > Environment Variables에 아래 값을 넣습니다.

```env
ADMIN_PASSWORD=너만아는관리자비밀번호
SUPABASE_URL=https://너의프로젝트.supabase.co
SUPABASE_SERVICE_ROLE_KEY=너의-service-role-key
LICENSE_ISSUER=Moment Camera
```

`SUPABASE_SERVICE_ROLE_KEY`는 절대 GitHub에 올리면 안 됩니다.

## Supabase 설정

1. Supabase 프로젝트 생성
2. SQL Editor 열기
3. `supabase-schema.sql` 전체 실행
4. Vercel 환경변수에 `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` 입력

## 로컬 실행

```powershell
npm install
npm run dev
```

브라우저에서 `http://localhost:3000/admin`을 엽니다.

## 앱 인증 API

앱은 아래 주소로 코드와 기기 ID를 보냅니다.

```http
POST /api/licenses/activate
Content-Type: application/json

{
  "code": "A7K9-D2Q8-M4XZ-91LP",
  "deviceId": "device-or-install-id",
  "platform": "android",
  "appVersion": "1.0"
}
```

성공:

```json
{
  "ok": true,
  "licenseId": "...",
  "activatedAt": "2026-05-21T00:00:00.000Z",
  "issuer": "Moment Camera"
}
```

실패 시 `ok: false`와 이유가 반환됩니다.
