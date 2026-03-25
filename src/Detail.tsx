import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Post } from "./Home.tsx";
import styled from "styled-components";

const Detail = () => {
    const { id } = useParams();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (!id) return;
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setPost(data);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <Wrapper>Loading...</Wrapper>;
    if (!post) return <Wrapper>Post not found</Wrapper>;

    return (
        <Wrapper>
            <PostHeader>
                <Title>{post.title}</Title>
                <PostInfo>
                    <span>작성자: User {post.userId}</span>
                    <span>작성일: 2023-10-27</span>
                </PostInfo>
            </PostHeader>
            <PostBody>{post.body}</PostBody>
            <ActionBar>
                <ListButton to={"/"}>목록으로</ListButton>
            </ActionBar>
        </Wrapper>
    );
};

export default Detail;

const Wrapper = styled.div`
    max-width: 900px;
    margin: 40px auto;
    padding: 32px;
    background-color: var(--bg-white);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
`;

const PostHeader = styled.header`
    padding-bottom: 24px;
    border-bottom: 1px solid var(--border-color);
`;

const Title = styled.h1`
    font-size: 28px;
    font-weight: 700;
    color: var(--text-main);
    margin: 0 0 16px;
    line-height: 1.4;
`;

const PostInfo = styled.div`
    display: flex;
    gap: 16px;
    font-size: 14px;
    color: var(--text-sub);
`;

const PostBody = styled.div`
    padding: 32px 0;
    font-size: 16px;
    line-height: 1.7;
    color: var(--text-main);
    min-height: 200px;
`;

const ActionBar = styled.div`
    display: flex;
    justify-content: center;
    padding-top: 24px;
    border-top: 1px solid var(--border-color);
`;

const ListButton = styled(Link)`
    padding: 10px 24px;
    font-size: 16px;
    font-weight: 600;
    color: var(--text-main);
    background-color: #f3f4f6; /* Gray 100 */
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
        background-color: #e5e7eb; /* Gray 200 */
    }
`;
