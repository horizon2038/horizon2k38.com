"use client";

import {createElement, useState} from "react";
import Script from "next/script";

export function AutoMosaic() {
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

    return (
        <>
            <Script
                src="/auto-mosaic/auto-mosaic.js"
                type="module"
                strategy="afterInteractive"
                onReady={() => setStatus("ready")}
                onError={() => setStatus("error")}
            />
            {status === "loading" && (
                <p role="status" className="text-center text-sm text-text-secondary">
                    ツールを読み込んでいます…
                </p>
            )}
            {status === "error" && (
                <p role="alert" className="text-center text-sm text-text-secondary">
                    ツールを読み込めませんでした．ページを再読み込みしてください．
                </p>
            )}
            {createElement("auto-mosaic")}
        </>
    );
}
