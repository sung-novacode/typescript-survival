import './like-button.css';
import { useState } from 'react';

export function LikeButton() {
	const [count, setCount] = useState(999);
	const handleClick = () => {
		setCount(count + 1);
	};

	return (
		<button className="like" type="button" onClick={handleClick}>
			{count}
		</button>
	);
}
