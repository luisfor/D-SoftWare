'use client';

import { useEffect, useRef } from 'react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';
import api from '@/lib/api';

interface RichTextEditorProps {
    value: string;
    onChange: (value: string) => void;
}

export default function RichTextEditor({ value, onChange }: RichTextEditorProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const quillRef = useRef<Quill | null>(null);
    const onTextChangeRef = useRef(onChange);

    // Update the ref to always have the latest onChange function
    useEffect(() => {
        onTextChangeRef.current = onChange;
    }, [onChange]);

    useEffect(() => {
        if (!containerRef.current || quillRef.current) return;

        const container = containerRef.current;
        const editorContainer = container.appendChild(
            container.ownerDocument.createElement('div')
        );

        const quill = new Quill(editorContainer, {
            theme: 'snow',
            modules: {
                toolbar: {
                    container: [
                        [{ 'header': [1, 2, 3, false] }],
                        ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                        [{ 'list': 'ordered' }, { 'list': 'bullet' }],
                        ['link', 'image', 'video'],
                        ['clean']
                    ],
                    handlers: {
                        image: () => {
                            const input = document.createElement('input');
                            input.setAttribute('type', 'file');
                            input.setAttribute('accept', 'image/*');
                            input.click();

                            input.onchange = async () => {
                                if (input.files && input.files[0]) {
                                    const file = input.files[0];
                                    const formData = new FormData();
                                    formData.append('image', file);

                                    try {
                                        const res = await api.post('/upload/image', formData, {
                                            headers: { 'Content-Type': 'multipart/form-data' },
                                        });
                                        const url = res.data.url;
                                        const range = quill.getSelection();
                                        const index = range ? range.index : quill.getLength();
                                        quill.insertEmbed(index, 'image', url);
                                    } catch (err) {
                                        console.error('Image upload failed', err);
                                        // toast.error would be better if available generally, using alert fallback or console
                                        console.warn('Upload error:', err);
                                    }
                                }
                            };
                        }
                    }
                }
            },
        });

        quillRef.current = quill;

        // Set initial value
        if (value) {
            quill.clipboard.dangerouslyPasteHTML(value);
        }

        quill.on('text-change', () => {
            const html = quill.root.innerHTML;
            onTextChangeRef.current(html === '<p><br></p>' ? '' : html);
        });

        return () => {
            quillRef.current = null;
            container.innerHTML = '';
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Run only once on mount

    // Update content if value changes externally (and differs significantly)
    useEffect(() => {
        if (quillRef.current && value !== quillRef.current.root.innerHTML) {
            // Only update if proper 'external' change to avoid cursor jumps loop
            // For simple use cases, this detailed check might be needed:
            // But usually DangerouslyPasteHTML moves cursor to end.
            // For now, let's assume one-way binding priority or careful updates
            // If we really need to update from outside:
            if (value === '' && quillRef.current.root.innerHTML !== '<p><br></p>') {
                quillRef.current.setText('');
            }
        }
    }, [value]);

    return (
        <div className="bg-white text-black rounded-lg">
            <div ref={containerRef} className="h-64 mb-12" />
        </div>
    );
}
