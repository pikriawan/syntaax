"use client";

import { css as cssLang } from "@codemirror/lang-css";
import { html as htmlLang } from "@codemirror/lang-html";
import { javascript as jsLang } from "@codemirror/lang-javascript";
import { EditorView } from "@codemirror/view";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Editor } from "./editor";
import SpinnerIcon from "./icons/spinner-icon";
import { Tab, TabContent, TabPanel } from "./ui/tab";

function HTMLEditor({ className }) {
    const { html, setHtml } = usePlaygroundEditor();
    const defaultValueRef = useRef(html);

    const onChange = useCallback((value) => {
        setHtml(value);
    }, [setHtml]);

    return (
        <Editor
            className={className}
            extensions={[
                EditorView.theme({
                    "&": {
                        height: "100%"
                    },
                    ".cm-scroller": {
                        overflow: "auto"
                    }
                }),
                htmlLang()
            ]}
            defaultValue={defaultValueRef.current}
            onChange={onChange}
        />
    );
}

function CSSEditor({ className }) {
    const { css, setCss } = usePlaygroundEditor();
    const defaultValueRef = useRef(css);

    const onChange = useCallback((value) => {
        setCss(value);
    }, [setCss]);

    return (
        <Editor
            className={className}
            extensions={[
                EditorView.theme({
                    "&": {
                        height: "100%"
                    },
                    ".cm-scroller": {
                        overflow: "auto"
                    }
                }),
                cssLang()
            ]}
            defaultValue={defaultValueRef.current}
            onChange={onChange}
        />
    );
}

function JSEditor({ className }) {
    const { js, setJs } = usePlaygroundEditor();
    const defaultValueRef = useRef(js);

    const onChange = useCallback((value) => {
        setJs(value);
    }, [setJs]);

    return (
        <Editor
            className={className}
            extensions={[
                EditorView.theme({
                    "&": {
                        height: "100%"
                    },
                    ".cm-scroller": {
                        overflow: "auto"
                    }
                }),
                jsLang()
            ]}
            defaultValue={defaultValueRef.current}
            onChange={onChange}
        />
    );
}

const PlaygroundEditorContext = createContext(null);

export function PlaygroundEditor({ playground, children }) {
    const [fetching, setFetching] = useState(true);
    const [pushing, setPushing] = useState(false);
    const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);
    const [html, setHtml] = useState("");
    const [css, setCss] = useState("");
    const [js, setJs] = useState("");
    const previewIFrameRef = useRef(null);

    function reloadPreviewIFrame() {
        previewIFrameRef.current.contentWindow.location.reload();
    }

    useEffect(() => {
        async function fetchFiles() {
            const responses = await Promise.all([
                fetch(`/playground/${playground.id}/files/index.html`),
                fetch(`/playground/${playground.id}/files/style.css`),
                fetch(`/playground/${playground.id}/files/script.js`)
            ]);

            const datas = await Promise.all(responses.map((response) => response.text()));

            setHtml(datas[0]);
            setCss(datas[1]);
            setJs(datas[2]);

            setFetching(false);
        }

        fetchFiles();
    }, [playground.id]);

    return (
        <PlaygroundEditorContext.Provider value={{
            playground,
            fetching,
            pushing,
            setPushing,
            mobilePreviewOpen,
            setMobilePreviewOpen,
            html,
            setHtml,
            css,
            setCss,
            js,
            setJs,
            previewIFrameRef,
            reloadPreviewIFrame
        }}>
            {children}
        </PlaygroundEditorContext.Provider>
    );
}

export function PlaygroundEditorContent() {
    const { fetching } = usePlaygroundEditor();

    return (
        <div className="grid grid-rows-[auto_1fr] grid-cols-1 h-full">
            <Tab>
                <div className="p-4 shadow-[0_-0.0625rem_#27272A_inset] w-full flex gap-4">
                    <TabContent className="w-full" index={0}>
                        HTML
                    </TabContent>
                    <TabContent className="w-full" index={1}>
                        CSS
                    </TabContent>
                    <TabContent className="w-full" index={2}>
                        JS
                    </TabContent>
                </div>
                <div className="w-full overflow-y-auto">
                    {fetching ? (
                        <div className="w-full h-full bg-zinc-950 flex justify-center items-center">
                            <SpinnerIcon className="animate-spin" />
                        </div>
                    ) : (
                        <>
                            <TabPanel className="w-full h-full" index={0}>
                                <HTMLEditor className="w-full h-full" />
                            </TabPanel>
                            <TabPanel className="w-full h-full" index={1}>
                                <CSSEditor className="w-full h-full" />
                            </TabPanel>
                            <TabPanel className="w-full h-full" index={2}>
                                <JSEditor className="w-full h-full" />
                            </TabPanel>
                        </>
                    )}
                </div>
            </Tab>
        </div>
    );
}

export function usePlaygroundEditor() {
    return useContext(PlaygroundEditorContext);
}
