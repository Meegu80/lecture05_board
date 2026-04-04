import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Heading1, 
  Heading2, 
  Quote, 
  Undo, 
  Redo 
} from 'lucide-react';
import styled from 'styled-components';

const Toolbar = ({ editor }: { editor: any }) => {
  if (!editor) return null;

  return (
    <ToolbarContainer>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        $active={editor.isActive('bold')}
        title="굵게"
      >
        <Bold size={18} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        $active={editor.isActive('italic')}
        title="기울임"
      >
        <Italic size={18} />
      </ToolbarButton>
      <Divider />
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        $active={editor.isActive('heading', { level: 1 })}
        title="제목 1"
      >
        <Heading1 size={18} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        $active={editor.isActive('heading', { level: 2 })}
        title="제목 2"
      >
        <Heading2 size={18} />
      </ToolbarButton>
      <Divider />
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        $active={editor.isActive('bulletList')}
        title="글머리 기호"
      >
        <List size={18} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        $active={editor.isActive('orderedList')}
        title="번호 매기기"
      >
        <ListOrdered size={18} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        $active={editor.isActive('blockquote')}
        title="인용구"
      >
        <Quote size={18} />
      </ToolbarButton>
      <Divider />
      <ToolbarButton
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        title="실행 취소"
      >
        <Undo size={18} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        title="다시 실행"
      >
        <Redo size={18} />
      </ToolbarButton>
    </ToolbarContainer>
  );
};

interface EditorProps {
  content: string;
  onChange: (html: string) => void;
}

const Editor = ({ content, onChange }: EditorProps) => {
  const editor = useEditor({
    extensions: [StarterKit],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  return (
    <EditorWrapper>
      <Toolbar editor={editor} />
      <StyledEditorContent editor={editor} />
    </EditorWrapper>
  );
};

export default Editor;

const EditorWrapper = styled.div`
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: var(--bg-white);
  
  &:focus-within {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.1);
  }
`;

const ToolbarContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 8px;
  background-color: #f9fafb;
  border-bottom: 1px solid var(--border-color);
`;

const ToolbarButton = styled.button<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: ${props => props.$active ? '#e0e7ff' : 'transparent'};
  color: ${props => props.$active ? 'var(--primary-color)' : 'var(--text-sub)'};
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: ${props => props.$active ? '#e0e7ff' : '#f3f4f6'};
    color: ${props => props.$active ? 'var(--primary-color)' : 'var(--text-main)'};
  }

  &:disabled {
    opacity: 0.3;
    cursor: default;
  }
`;

const Divider = styled.div`
  width: 1px;
  height: 20px;
  background-color: var(--border-color);
  margin: 6px 4px;
`;

const StyledEditorContent = styled(EditorContent)`
  .tiptap {
    outline: none;
    padding: 16px;
    min-height: 300px;
    font-size: 16px;
    line-height: 1.6;
    color: var(--text-main);

    p.is-editor-empty:first-child::before {
      color: #adb5bd;
      content: attr(data-placeholder);
      float: left;
      height: 0;
      pointer-events: none;
    }

    h1 { font-size: 1.8em; margin-bottom: 0.5em; }
    h2 { font-size: 1.5em; margin-bottom: 0.5em; }
    ul, ol { padding-left: 1.2em; margin-bottom: 1em; }
    blockquote {
      border-left: 3px solid var(--border-color);
      padding-left: 1em;
      color: var(--text-sub);
      font-style: italic;
      margin-left: 0;
    }
  }
`;
