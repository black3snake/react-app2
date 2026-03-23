import CardButton from '../CardButton/CardButton';
import './JournalAddButton.css';
function JournalAddButton() {
	return (
		<CardButton className="journal__add">
			<svg
				width="8"
				height="8"
				viewBox="0 0 8 8"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M3 8.00781V5.03125H0V2.97656H3V0H5V2.97656H8.00781V5.03125H5V8.00781H3Z"
					fill="azure"
				/>
			</svg>
			Новое воспоминание
		</CardButton>
	);
}

export default JournalAddButton;
