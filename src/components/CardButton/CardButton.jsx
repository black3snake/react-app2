import './CardButton.css';
function CardButton({ children, className }) {
	const cl = 'card__button' + ( className ? ' '+ className : '');
	return <button className={cl}>{children}</button>;
}

export default CardButton;
