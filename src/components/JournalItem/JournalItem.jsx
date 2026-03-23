import './JournalItem.css';
function JournalItem({data: {title, date, text}}) {
	const formatedDate = new Intl.DateTimeFormat('ru-RU').format(date);
	return (
		<>
			<h2 className='journal__item_header'>{title}</h2>
			<div className='journal__item_body'>
				<div className="journal__item_body_data">{formatedDate}</div>
				<div className="journal__item_body_text">{text}</div>
			</div>
		</>
	);
}

export default JournalItem;

