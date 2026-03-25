# Lecture05 Board

React와 TypeScript를 사용하여 구현한 간단한 게시판 애플리케이션입니다.
`react-router`를 사용하여 페이지 이동을 구현하고, `styled-components`로 스타일을 적용했습니다. JSONPlaceholder API를 통해 데이터를 비동기로 가져옵니다.

## 🛠 기술 스택
- **React** (Vite)
- **TypeScript**
- **React Router** (페이지 라우팅)
- **Styled Components** (CSS-in-JS 스타일링)

## 📂 핵심 코드 요약

### 1. 라우팅 설정 (`App.tsx`)
애플리케이션의 전체 경로를 설정합니다.
- `/`: 게시글 목록 (`Home`)
- `/detail/:id`: 게시글 상세 조회 (`Detail`)

```tsx
<BrowserRouter>
    <Routes>
        <Route path={"/detail/:id"} element={<Detail/>} />
        <Route path={"/"} element={<Home/>} />
    </Routes>
</BrowserRouter>
```

### 2. 게시글 목록 (`Home.tsx`)
API로부터 게시글 목록을 가져와 화면에 표시합니다.
- `fetch` API와 `useEffect`를 사용하여 컴포넌트 마운트 시 데이터를 로드합니다.
- 로딩 상태(`loading`)를 관리하여 사용자 경험을 고려했습니다.
- `Link` 컴포넌트를 사용하여 상세 페이지로 이동합니다.

```tsx
useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res) => res.json())
        .then((data) => {
            setPosts(data);
            setLoading(false);
        });
}, []);

// 렌더링 부분
{posts.map((post) => (
    <ListItem key={post.id}>
        <Link to={`/detail/${post.id}`}>{post.title}</Link>
    </ListItem>
))}
```

### 3. 게시글 상세 (`Detail.tsx`)
URL 파라미터(`id`)에 해당하는 게시글의 상세 정보를 가져옵니다.
- `useParams` 훅을 사용하여 URL의 `:id` 값을 획득합니다.
- 획득한 `id`로 API를 호출하여 상세 데이터를 `state`에 저장합니다.

```tsx
const { id } = useParams();

useEffect(() => {
    if (!id) return;
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then((res) => res.json())
        .then((data) => {
            setPost(data);
            setLoading(false);
        });
}, [id]);
```
