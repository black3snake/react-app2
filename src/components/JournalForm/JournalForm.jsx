import './JournalForm.css';
import Button from '../../components/Button/Button';
import { useState } from 'react';

function JournalForm() {
	const [inputData, setInputData] = useState('');
	// useEffect(() => {
	// 	console.log(`inputData обновилось: ${inputData}`);
	// }, [inputData]);
	const inputChange = (event) => {
		setInputData(event.target.value);
		console.log(
			`inputData: ${inputData} - eventTargVal: ${event.target.value}`
		);
	};
	return (
		<form className='journal__form'>
			<input type="date" />
			<input type="text" value={inputData} onChange={inputChange} />
			<textarea name="" id=""></textarea>
			<Button />
		</form>
	);
}

export default JournalForm;
