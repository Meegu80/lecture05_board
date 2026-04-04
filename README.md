# Lecture05 Board

React와 TypeScript를 사용하여 구현한 프리미엄 커뮤니티 게시판 애플리케이션입니다.
현대적인 UI/UX 디자인을 적용하였으며, 상세 게시글 조회 및 풍부한 텍스트 에디터를 통한 글쓰기 기능을 제공합니다.

## 🛠 기술 스택

- **Core**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Routing**: [React Router v7](https://reactrouter.com/) (Unified Package)
- **Styling**: [Styled Components](https://styled-components.com/) (CSS-in-JS)
- **Editor**: [Tiptap](https://tiptap.dev/) (Headless Rich Text Editor)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **API**: [JSONPlaceholder](https://jsonplaceholder.typicode.com/) (Demo Data)

## ✨ 주요 기능

1. **게시판 목록 (`Home`)**: JSONPlaceholder API를 통해 실시간으로 데이터를 가져와 정렬된 목록으로 표시합니다.
2. **게시글 상세 조회 (`Detail`)**: 각 게시글의 상세 내용을 확인하고 목록으로 돌아올 수 있습니다.
3. **새 게시글 작성 (`Write`)**: Tiptap 에디터를 활용하여 굵게, 기울임, 제목, 리스트 등 다양한 스타일이 적용된 글을 작성할 수 있습니다.
4. **반응형 디자인**: 다양한 화면 크기에 대응하며, 그림자 및 둥근 모서리 등 현대적인 미감을 적용했습니다.

## 📂 핵심 코드 및 라이브러리 활용

### 1. 라우팅 설정 (`App.tsx`)
React Router v7의 통합 패키지를 사용하여 깔끔한 경로 관리를 구현했습니다.
```tsx
<BrowserRouter>
    <Routes>
        <Route path={"/detail/:id"} element={<Detail/>} />
        <Route path={"/write"} element={<Write/>} />
        <Route path={"/"} element={<Home/>} />
    </Routes>
</BrowserRouter>
```

### 2. Tiptap 에디터 (`Editor.tsx`)
Tiptap의 Headless 구조를 활용하여 서비스 맞춤형 툴바와 에디터 영역을 직접 구현했습니다.
```tsx
const editor = useEditor({
  extensions: [StarterKit], // 기본 포매팅 기능 포함
  content: content,
  onUpdate: ({ editor }) => onChange(editor.getHTML()),
});
```

### 3. 스타일 시스템 (`index.css`)
CSS 변수(Variable)를 활용하여 프로젝트 전체의 테마(색상, 간격, 그림자 등)를 일관되게 관리합니다.
```css
:root {
  --primary-color: #4f46e5;
  --text-main: #111827;
  --bg-body: #f9fafb;
  /* ...기타 테마 변수 */
}
```

## 🚀 실행 방법

패키지 매니저로 `pnpm`을 사용하는 것을 권장합니다.

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행
pnpm dev
```
