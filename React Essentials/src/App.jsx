import Header from "./components/Header/Header.jsx";
import CoreConcepts from "./components/CoreConcepts/CoreConcepts.jsx";
import TabContents from "./components/TabContents/TabContents.jsx";

function App() {
	return (
		<>
			<Header />
			<main>
				<CoreConcepts />
				<TabContents />
			</main>
		</>
	);
}

export default App;
