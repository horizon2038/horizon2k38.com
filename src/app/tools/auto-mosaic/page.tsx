import type {Metadata} from "next";
import {AutoMosaic} from "./AutoMosaic";

export const metadata: Metadata = {
    title: "Auto Mosaic | kernel of horizon2k38",
    description: "顔を自動検出してモザイクをかける画像編集ツール．画像はブラウザ内で処理されます．",
};

export default function AutoMosaicPage() {
    return (
        <div className="container mx-auto max-w-6xl px-4 py-4 text-text-default">
            <h1 className="text-center">Auto Mosaic</h1>
            <p className="mb-6 text-center text-sm text-text-secondary">
                顔を自動検出してモザイクをかけます．画像はブラウザ内で処理されます．
            </p>
            <AutoMosaic />
            <noscript>
                <p>このツールを使うにはJavaScriptを有効にしてください．</p>
            </noscript>
        </div>
    );
}
