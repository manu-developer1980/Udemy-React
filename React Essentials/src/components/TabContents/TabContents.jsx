import TabButton from "./TabButton";
import TabContent from "./TabContent";
import { EXAMPLES } from "../../data";
import { useState } from "react";

export default function TabContents(props) {
	const [selected, setSelected] = useState(null);

	function handleSelect(selectedButton) {
		setSelected(selectedButton);
	}
	return (
		<section id='examples'>
			<h2>Examples</h2>
			<menu>
				{Object.keys(EXAMPLES).map((key) => (
					<TabButton
						key={key}
						onSelect={() => handleSelect(key)}
						isSelected={selected === key}>
						{key}
					</TabButton>
				))}
			</menu>
			<section id='tab-content'>
				{!selected ?
					<p>Please select a topic</p>
				:	<TabContent {...EXAMPLES[selected]} />}
			</section>
		</section>
	);
}
