import { connection } from 'next/server';
import { Suspense } from 'react';
import { CatImage } from './cat-image';
import { fetchImage } from './fetch-image';

async function RandomCatImage() {
	// リクエストごとに実行されるようにする
	await connection();
	// APIから画像を取得
	const image = await fetchImage();
	// 画像のURLを渡す
	return <CatImage url={image.url} />;
}

export default function Home() {
	return (
		<Suspense fallback={<p>猫画像を読み込み中...</p>}>
			<RandomCatImage />
		</Suspense>
	);
}
