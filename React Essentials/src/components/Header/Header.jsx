import reactImg from "../../assets/react-core-concepts.png";
import { reactDescriptions, getRandomItem } from "../../utils/utils.js";
import "./Header.css";

export default function Header() {
	const description = reactDescriptions[getRandomItem(2)];
	return (
		<header>
			<img
				src={reactImg}
				alt='Stylized atom'
			/>
			<h1>React Essentials</h1>
			<p>
				{description} React concepts you will need for almost any app
				you are going to build!
			</p>
		</header>
	);
}
