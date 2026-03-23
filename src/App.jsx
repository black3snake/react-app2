import './App.css';
import JournalItem from './components/JournalItem/JournalItem';
import CardButton from './components/CardButton/CardButton';
import Body from './layouts/Body/Body';
import LeftPanel from './layouts/LeftPanel/LeftPanel';
import Header from './components/Header/Header';
import JournalList from './components/JournalList/JournalList';
import JournalAddButton from './components/JournalAddButton/JournalAddButton';
import JournalForm from './components/JournalForm/JournalForm';

function App() {
	const data = [
		{
			title: 'Подготовка к обновлению курсов',
			date: new Date(),
			text: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit.'
		},
		{
			title: 'Поход в никуда',
			date: new Date(),
			text: 'Lorem22, ipsum dolor sit amet consectetur adipisicing elit.'
		}
	];

	return (
		<div className="app">
			<LeftPanel>
				<Header />
				<JournalAddButton />
				<JournalList>
					<CardButton>
						<JournalItem data={data[0]} />
					</CardButton>
					<CardButton>
						<JournalItem data={data[1]} />
					</CardButton>
				</JournalList>
			</LeftPanel>
			<Body>
				<h1>Загаловок</h1>
				<p>какой то текст</p>
				<JournalForm />
				
			</Body>
		</div>
	);
}

export default App;
