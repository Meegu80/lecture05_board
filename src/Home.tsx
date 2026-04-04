import { Link } from "react-router";
import { useEffect, useState } from "react";
import styled from "styled-components";

export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

function Home() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res) => res.json())
            .then((data) => {
                setPosts(data);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <Wrapper>Loading...</Wrapper>;
    }

    return (
        <Wrapper>
            <Header>
                <Title>커뮤니티 게시판</Title>
                <NewPostButton to="/write">글쓰기</NewPostButton>
            </Header>
            <PostList>
                <ListHeader>
                    <HeaderCol style={{ width: "10%" }}>번호</HeaderCol>
                    <HeaderCol style={{ width: "70%" }}>제목</HeaderCol>
                    <HeaderCol style={{ width: "20%" }}>작성자</HeaderCol>
                </ListHeader>
                {posts.map((post) => (
                    <PostItem key={post.id}>
                        <Link to={`/detail/${post.id}`}>
                            <PostCol style={{ width: "10%" }}>{post.id}</PostCol>
                            <PostTitleCol style={{ width: "70%" }}>{post.title}</PostTitleCol>
                            <PostCol style={{ width: "20%" }}>User {post.userId}</PostCol>
                        </Link>
                    </PostItem>
                ))}
            </PostList>
        </Wrapper>
    );
}

export default Home;

const Wrapper = styled.div`
    max-width: 900px;
    margin: 40px auto;
    padding: 32px;
    background-color: var(--bg-white);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
`;

const Header = styled.header`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    padding-bottom: 24px;
    border-bottom: 1px solid var(--border-color);
`;

const Title = styled.h1`
    font-size: 24px;
    font-weight: 700;
    color: var(--text-main);
    margin: 0;
`;

const NewPostButton = styled(Link)`
    padding: 10px 20px;
    font-size: 16px;
    font-weight: 600;
    color: var(--bg-white);
    background-color: var(--primary-color);
    border: none;
    border-radius: var(--radius-md);
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
        background-color: var(--primary-hover);
    }
`;

const PostList = styled.ul`
    list-style: none;
    padding: 0;
    margin: 0;
`;

const ListHeader = styled.div`
    display: flex;
    padding: 12px 16px;
    background-color: var(--bg-body);
    border-bottom: 1px solid var(--border-color);
    border-radius: var(--radius-md) var(--radius-md) 0 0;
`;

const HeaderCol = styled.div`
    font-size: 14px;
    font-weight: 600;
    color: var(--text-sub);
    text-align: center;
`;

const PostItem = styled.li`
    a {
        display: flex;
        align-items: center;
        padding: 16px;
        border-bottom: 1px solid var(--border-color);
        transition: background-color 0.2s;
        text-align: center;
    }

    &:last-child a {
        border-bottom: none;
    }

    &:hover a {
        background-color: var(--bg-body);
    }
`;

const PostCol = styled.div`
    font-size: 15px;
    color: var(--text-sub);
`;

const PostTitleCol = styled(PostCol)`
    color: var(--text-main);
    font-weight: 500;
    text-align: left;
    padding: 0 16px;
    
    /* Truncate long titles */
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`;
