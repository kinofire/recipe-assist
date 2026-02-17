import React, { useEffect } from 'react';

const AdBanner = ({ slotId, format = 'auto', responsive = 'true' }) => {
    useEffect(() => {
        try {
            // 広告スクリプトの再読み込みを防ぐためのチェック
            const adsbygoogle = window.adsbygoogle || [];
            // 開発環境ではエラーになることがあるため、try-catchで囲む
            adsbygoogle.push({});
        } catch (e) {
            console.error('AdSense error:', e);
        }
    }, []);

    // 開発環境用のプレースホルダー
    // 本番環境（Google AdSense審査通過後）では、これが実際の広告に置き換わります
    const isDev = import.meta.env.DEV;

    if (isDev) {
        return (
            <div className="w-full h-24 bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-sm my-4 rounded-lg">
                広告スペース (Google AdSense)
                <br />
                本番公開後にここに広告が表示されます
            </div>
        );
    }

    return (
        <div className="w-full my-4 overflow-hidden text-center">
            <ins
                className="adsbygoogle"
                style={{ display: 'block' }}
                data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" // ★ここにあなたのパブリッシャーIDを入れてください
                data-ad-slot={slotId}
                data-ad-format={format}
                data-full-width-responsive={responsive}
            ></ins>
        </div>
    );
};

export default AdBanner;
