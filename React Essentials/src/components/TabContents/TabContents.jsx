import TabButton from "./TabButton";
import TabContent from "./TabContent";
import { EXAMPLES } from "../../data";
import { useState } from "react";
import Section from "../Section";
import Tabs from "../Tabs/Tabs";

export default function TabContents(props) {
	const [selected, setSelected] = useState(null);

	function handleSelect(selectedButton) {
		setSelected(selectedButton);
	}
	return (
		<Section
			title='Examples'
			id='examples'>
			<menu>
				<Tabs
					buttons={Object.keys(EXAMPLES).map((key) => (
						<TabButton
							key={key}
							onClick={() => handleSelect(key)}
							isSelected={selected === key}>
							{key}
						</TabButton>
					))}></Tabs>
			</menu>
			<section id='tab-content'>
				{!selected ?
					<p>Please select a topic</p>
				:	<TabContent {...EXAMPLES[selected]} />}
			</section>
		</Section>
	);
}
