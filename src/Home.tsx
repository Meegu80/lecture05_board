import {Link} from "react-router";
import {useEffect, useState} from "react";
import styled from "styled-components";

export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

function Home() {

    const [ posts, setPosts ] = useState<Post[]>([]);
    const [ loading, setLoading ] = useState<boolean>(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res) => res.json())
            .then((data) => {
                setPosts(data);
                setLoading(false);
            });
        // fetch는 번역하면, "서버에 데이터를 요청하다" 라는 뜻
        //.then(  <- 그러고나서
        // (res) => res.json() : 서버에서 요청해서 받은 데이터 res 객체에 대해, res 객체안의 (바디부)json문자열을
        // 자바스크립트에서 사용할 수 있는 값으로 변환한다는 뜻이다.
        // => 결과적으로 json으로 파싱(json.parse())한다.이해를 위해 json화 한다고 생각하면 쉽다(정확한 표현은 아님)
        // 네트워크를 거칠때는 서버가 원데이터를 json화 시키고 통신을 위해 따옴표를 붙여서
        // 문자열로 만들어 송/수신하게 된다. 지금 res객체의 body는 " " 또는 ' '가 붙은 문자열 형태이다
        // 따옴표를 제거하고 자바스크립트객체로 파싱(분석변환)한다는 뜻이 res.json()이다.
        // 원래데로 되돌리는 것처럼 볼 수 있으나, 원데이터가 자바스크립트가 아닌 걸 자바스크립트화 한다고 생각하는 게 정확하다.
        // JSON = JavaScript Object(객체) Notation(형식)
    }, []);

    if (loading){
        return <Wrapper>Loading...</Wrapper>
    }

// 렌더링 파트(JSX & TSX = 태그를 사용할 수 있게해주는 구간)===================================================================
    return (
        <div>
            <Wrapper>
                <Title>게시판</Title>
                    <List>
                        {posts.map((post)=>(
                        <ListItem key={post.id}>
                            <Link to={`/detail/${post.id}`}>{post.title}</Link>

                        </ListItem>
                        ))}
                    </List>
            </Wrapper>
        </div>
    )
}

export default Home;

const Wrapper = styled.div`
    padding: 24px;
`;

const Title = styled.h1`
    margin-bottom: 20px;
`;
const List = styled.ul`
    list-style: none;
    padding: 0;
`
const ListItem = styled.li`
    padding: 16px;
    border-bottom: 1px solid #ddd;

    a {
        text-decoration: none;
        color: #333;
        font-size: 18px;
        font-weight: bold;
    }

    &:hover {
        color: #0077ff;
    }
`;

 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 