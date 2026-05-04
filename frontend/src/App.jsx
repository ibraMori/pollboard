import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import LoginForm from './components/LoginForm.jsx';
import PollForm from './components/PollForm.jsx';
import PollCard from './components/PollCard.jsx';
const socket = io('http://localhost:3002');
function App() {
    const [pseudo, setPseudo] = useState('');
    const [polls, setPolls] = useState([]);
    const [voted, setVoted] = useState({}); // { pollId: true }
    useEffect(() => {
        socket.on('polls:update', (updatedPolls) => {
            setPolls(updatedPolls);
        });
        return () => socket.off('polls:update'); // nettoyage
    }, []);
    if (!pseudo) return <LoginForm socket={socket} onJoin={setPseudo} />;
    return (
        <div>
            <PollForm socket={socket} />
            {polls.map(poll => (
                <PollCard
                    key={poll.id}
                    poll={poll}
                    socket={socket}
                    hasVoted={!!voted[poll.id]}
                    onVote={(idx) => setVoted(v => ({...v, [poll.id]: true}))}
                />
            ))}
        </div>
    );
}
export default App;