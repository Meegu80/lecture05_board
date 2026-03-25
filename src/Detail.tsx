import {Link, useParams} from "react-router";
import {useEffect, useState} from "react";
import type {Post} from "./Home.tsx";
import styled from "styled-components";


const Wrapper = styled.div`
    padding: 24px;
`;

const Back = styled(Link)`
    display: inline-block;
`;
const Title = styled.h2`
    margin-bottom: 16px;
`;
const Body = styled.p`
    line-height: 1.5;
    color: #555;

`;



const Detail = () => {

    const {id} = useParams();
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

    if (loading) return <Wrapper>Loading...</Wrapper>
    if (!post) return <Wrapper>Post not found</Wrapper>

// 렌더링 파트(JSX & TSX = 태그를 사용할 수 있게해주는 구간)=================================================================== 
    return (
        <Wrapper>
            <Back to={"/"}>← 목록으로</Back>
            <Title>{post.title}</Title>
            <Body>{post.body}</Body>
        </Wrapper>
    )
}

export default Detail;




















