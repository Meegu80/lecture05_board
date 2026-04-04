import { useState } from "react";
import { Link, useNavigate } from "react-router";
import styled from "styled-components";
import Editor from "./Editor.tsx";

const Write = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const navigate = useNavigate();

    const handleSubmit = () => {
        if (!title.trim()) {
            alert("제목을 입력해 주세요.");
            return;
        }
        if (!content.trim() || content === "<p></p>") {
            alert("내용을 입력해 주세요.");
            return;
        }

        // 실제로는 여기서 API 요청을 보낼 것입니다.
        console.log("포스트 등록:", { title, content });
        alert("게시글이 성공적으로 등록되었습니다! (데모)");
        navigate("/");
    };

    return (
        <Wrapper>
            <Header>
                <Title>새 게시글 작성</Title>
            </Header>
            <FormGroup>
                <Label htmlFor="title">제목</Label>
                <Input 
                    id="title"
                    type="text" 
                    placeholder="제목을 입력해 주세요" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </FormGroup>
            <FormGroup>
                <Label>내용</Label>
                <Editor content={content} onChange={setContent} />
            </FormGroup>
            <ActionBar>
                <CancelButton to="/">취소</CancelButton>
                <SubmitButton onClick={handleSubmit}>등록하기</SubmitButton>
            </ActionBar>
        </Wrapper>
    );
};

export default Write;

const Wrapper = styled.div`
    max-width: 900px;
    margin: 40px auto;
    padding: 32px;
    background-color: var(--bg-white);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
`;

const Header = styled.header`
    margin-bottom: 32px;
    padding-bottom: 24px;
    border-bottom: 1px solid var(--border-color);
`;

const Title = styled.h1`
    font-size: 24px;
    font-weight: 700;
    color: var(--text-main);
    margin: 0;
`;

const FormGroup = styled.div`
    margin-bottom: 24px;
`;

const Label = styled.label`
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: var(--text-sub);
    margin-bottom: 8px;
`;

const Input = styled.input`
    width: 100%;
    padding: 12px 16px;
    font-size: 16px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    outline: none;
    transition: border-color 0.2s;

    &:focus {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.1);
    }
`;

const ActionBar = styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 40px;
    padding-top: 24px;
    border-top: 1px solid var(--border-color);
`;

const Button = styled.button`
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 600;
    border-radius: var(--radius-md);
    cursor: pointer;
    transition: all 0.2s;
    border: none;
`;

const SubmitButton = styled(Button)`
    background-color: var(--primary-color);
    color: white;

    &:hover {
        background-color: var(--primary-hover);
    }
`;

const CancelButton = styled(Link)`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 600;
    color: var(--text-sub);
    background-color: #f3f4f6;
    border-radius: var(--radius-md);

    &:hover {
        background-color: #e5e7eb;
        color: var(--text-main);
    }
`;
